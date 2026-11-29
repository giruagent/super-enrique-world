import {
  getAnimation,
  getFrame,
  type FrameRect,
  ATLAS_FILE,
  SPRITE_MAP_FILE,
} from "./assets/enrique.ts";
import {
  DYE_STEPS,
  PLAYER,
  activateCheckpoint,
  clearRun,
  collectStamp,
  makeRun,
  playerTouchesExit,
  respawn,
  stepPlayer,
  validateLevel,
  type MotionState,
  type RunState,
} from "./model.ts";
import { InputController } from "./input.ts";
import { supportsElementFullscreen } from "./fullscreen.ts";
import { recordClear } from "./progress.ts";
import {
  checkpointAnnouncement,
  setTextIfChanged,
  stageClearAnnouncement,
} from "./status.ts";

const BASE = import.meta.env.BASE_URL;
const $ = <T extends HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
type Mode = "menu" | "playing" | "paused" | "clear";

export function startGame(version: string) {
  const canvas = $("#game-canvas") as HTMLCanvasElement;
  const context = canvas.getContext("2d")!;
  const screens = {
    menu: $("#screen-menu"),
    pause: $("#screen-pause"),
    clear: $("#screen-clear"),
  };
  const hud = $("#hud");
  const live = $("#live-status");
  const appShell = $(".app-shell");
  const gameColumn = $(".game-column");
  const fullscreenButton = $("#fullscreen-button") as HTMLButtonElement;
  const fullscreenLabel = $("#fullscreen-label");
  const startButton = $("#start-button") as HTMLButtonElement;
  const status = $("#hud-status");
  const stampStatus = $("#stamp-status");
  let mode: Mode = "menu";
  let run: RunState = makeRun(DYE_STEPS);
  let player: MotionState = {
    x: DYE_STEPS.spawn.x,
    y: DYE_STEPS.spawn.y,
    vx: 0,
    vy: 0,
    grounded: false,
    jumpHeld: false,
  };
  let cameraX = 0;
  let elapsed = 0;
  let lastFrame = 0;
  let accumulator = 0;
  let banner = "";
  let bannerUntil = 0;
  let atlas: HTMLImageElement | undefined;
  let spriteMap: string | undefined;
  let spriteSize = { width: 1280, height: 1280 };
  const spriteAnimations = new Map<string, FrameRect[]>();
  const controls = new InputController();
  const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const levelErrors = validateLevel(DYE_STEPS);
  if (levelErrors.length > 0) {
    startButton.disabled = true;
    live.textContent = `This route cannot start: ${levelErrors.join(" ")}`;
  }

  const input = () => controls.read();
  const clearInputs = () => controls.clear();
  const setMode = (next: Mode) => {
    const previous = mode;
    mode = next;
    screens.menu.hidden = next !== "menu";
    screens.pause.hidden = next !== "paused";
    screens.clear.hidden = next !== "clear";
    hud.hidden = next !== "playing";
    if (next !== "playing") clearInputs();
    if (next === "playing") $("#pause-button").focus();
    if (next === "paused") $("#resume-button").focus();
    if (next === "menu") $("#start-button").focus();
    if (next === "clear") $("#again-button").focus();
    if (next === "paused" && previous === "playing") {
      live.textContent = "Game paused.";
    } else if (next === "playing" && previous === "paused") {
      live.textContent = "Game resumed.";
    }
  };
  const resetRoute = () => {
    clearInputs();
    run = makeRun(DYE_STEPS);
    player = {
      x: DYE_STEPS.spawn.x,
      y: DYE_STEPS.spawn.y,
      vx: 0,
      vy: 0,
      grounded: false,
      jumpHeld: false,
    };
    cameraX = 0;
    setMode("playing");
    live.textContent = "Route started. Painted bars mark safe landings.";
  };
  const showBanner = (message: string) => {
    banner = message;
    bannerUntil = elapsed + 2.3;
    live.textContent = message;
  };

  let nativeFullscreenAvailable = supportsElementFullscreen(
    document,
    gameColumn,
  );
  let expandedView = false;
  let wasNativeFullscreen = false;
  const updateFullscreenButton = () => {
    const nativeFullscreen = document.fullscreenElement === gameColumn;
    const label = nativeFullscreenAvailable ? "Full screen" : "Expand game";
    fullscreenButton.setAttribute(
      "aria-pressed",
      String(nativeFullscreen || expandedView),
    );
    fullscreenButton.setAttribute("aria-label", label);
    fullscreenLabel.textContent = label;
  };
  const setExpandedView = (expanded: boolean) => {
    expandedView = expanded;
    appShell.classList.toggle("game-immersive", expanded);
    document.body.classList.toggle("game-immersive", expanded);
    updateFullscreenButton();
  };
  const toggleFullscreen = async () => {
    if (document.fullscreenElement === gameColumn) {
      try {
        await document.exitFullscreen();
      } catch {
        live.textContent = "Use the browser control to exit full screen.";
      }
      return;
    }
    if (expandedView) {
      setExpandedView(false);
      live.textContent = "Returned to the full page.";
      return;
    }
    if (nativeFullscreenAvailable) {
      try {
        await gameColumn.requestFullscreen();
        return;
      } catch {
        nativeFullscreenAvailable = false;
        // Fall back to an expanded in-page view if native fullscreen is denied.
      }
    }
    setExpandedView(true);
    const standalone =
      matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    live.textContent = standalone
      ? "Expanded game view."
      : "Expanded game view. Browser controls remain visible; add this game to the Home Screen for app-style full-screen play.";
  };
  fullscreenButton.addEventListener("click", () => {
    void toggleFullscreen();
  });
  document.addEventListener("fullscreenchange", () => {
    const nativeFullscreen = document.fullscreenElement === gameColumn;
    if (nativeFullscreen !== wasNativeFullscreen) {
      live.textContent = nativeFullscreen
        ? "Game entered full screen."
        : "Exited full screen.";
    }
    wasNativeFullscreen = nativeFullscreen;
    updateFullscreenButton();
  });
  updateFullscreenButton();

  $("#version").textContent = `VERSION ${version}`;
  startButton.addEventListener("click", resetRoute);
  $("#resume-button").addEventListener("click", () => setMode("playing"));
  $("#restart-button").addEventListener("click", resetRoute);
  $("#again-button").addEventListener("click", resetRoute);
  $("#pause-button").addEventListener("click", () => {
    if (mode === "playing") setMode("paused");
  });
  document
    .querySelectorAll<HTMLButtonElement>("[data-action]")
    .forEach((button) => {
      const action = button.dataset.action!;
      button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        controls.pressPointer(
          action as "left" | "right" | "jump",
          event.pointerId,
        );
      });
      const release = (event: PointerEvent) => {
        controls.releasePointer(
          action as "left" | "right" | "jump",
          event.pointerId,
        );
      };
      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", release);
    });
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === "escape" && document.fullscreenElement === gameColumn) return;
    if (key === "escape" && expandedView && !event.repeat) {
      event.preventDefault();
      setExpandedView(false);
      live.textContent = "Returned to the full page.";
      return;
    }
    if (
      ["arrowleft", "arrowright", " ", "z", "a", "d", "escape", "p"].includes(
        key,
      )
    )
      event.preventDefault();
    if ((key === "escape" || key === "p") && !event.repeat) {
      if (mode === "playing") setMode("paused");
      else if (mode === "paused") setMode("playing");
      return;
    }
    if (mode !== "playing") return;
    if (key === "arrowleft" || key === "a") controls.setKeyboard("left", true);
    if (key === "arrowright" || key === "d")
      controls.setKeyboard("right", true);
    if (key === " " || key === "z") controls.setKeyboard("jump", true);
  });
  window.addEventListener("keyup", (event) => {
    const key = event.key.toLowerCase();
    if (key === "arrowleft" || key === "a") controls.setKeyboard("left", false);
    if (key === "arrowright" || key === "d")
      controls.setKeyboard("right", false);
    if (key === " " || key === "z") controls.setKeyboard("jump", false);
  });
  window.addEventListener("blur", clearInputs);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && mode === "playing") setMode("paused");
  });
  window.addEventListener("resize", resize);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  }
  resize();

  function update(dt: number) {
    elapsed += dt;
    if (mode !== "playing") return;
    const actions = input();
    const next = stepPlayer(player, actions, dt, DYE_STEPS);
    if (next.y > 300) {
      run = respawn(run);
      player = {
        x: run.checkpointX,
        y: run.checkpointY - PLAYER.height,
        vx: 0,
        vy: 0,
        grounded: true,
        jumpHeld: false,
      };
      showBanner(
        `Back at ${run.checkpoint === "entrance" ? "the route entrance" : "your relay"}. Loose stamps reset.`,
      );
      return;
    }
    player = next;
    for (const checkpoint of DYE_STEPS.checkpoints) {
      if (
        player.x + PLAYER.width / 2 >= checkpoint.x &&
        run.checkpoint !== checkpoint.id
      ) {
        run = activateCheckpoint(run, checkpoint);
        showBanner(
          checkpointAnnouncement(
            DYE_STEPS.checkpoints.indexOf(checkpoint) + 1,
            DYE_STEPS.checkpoints.length,
          ),
        );
      }
    }
    for (const stamp of DYE_STEPS.stamps) {
      if (
        !run.collected.has(stamp.id) &&
        Math.hypot(player.x + 7 - stamp.x, player.y + 11 - stamp.y) < 19
      ) {
        run = collectStamp(run, stamp);
        showBanner(
          `Copper stamp collected. ${run.collected.size} of ${DYE_STEPS.stamps.length} stamps collected.`,
        );
      }
    }
    if (playerTouchesExit(player, DYE_STEPS)) {
      const collected = [...run.collected];
      run = clearRun(run);
      let saved: ReturnType<typeof recordClear>;
      try {
        saved = recordClear(localStorage, collected);
      } catch {
        saved = {
          progress: { version: 1, cleared: [], bankedStamps: [] },
          available: false,
        };
      }
      $("#clear-summary").textContent = saved.available
        ? `Route restored. ${saved.progress.bankedStamps.length} of ${DYE_STEPS.stamps.length} copper stamps banked · ${run.deaths} ${run.deaths === 1 ? "retry" : "retries"}.`
        : `Route restored. ${run.deaths} ${run.deaths === 1 ? "retry" : "retries"}. Progress storage is unavailable in this browser.`;
      live.textContent = stageClearAnnouncement(
        collected.length,
        DYE_STEPS.stamps.length,
        saved.available ? saved.progress.bankedStamps.length : null,
      );
      setMode("clear");
    }
    const latest = DYE_STEPS.checkpoints.filter(
      (item) => item.x <= player.x,
    ).length;
    setTextIfChanged(
      status,
      `Relay line: ${latest} / ${DYE_STEPS.checkpoints.length}`,
    );
    setTextIfChanged(
      stampStatus,
      `Stamps ${run.collected.size} / ${DYE_STEPS.stamps.length}`,
    );
  }

  function roundedRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function draw() {
    const w = canvas.width,
      h = canvas.height;
    context.setTransform(w / 480, 0, 0, h / 270, 0, 0);
    const sky = context.createLinearGradient(0, 0, 0, 270);
    sky.addColorStop(0, "#202d3b");
    sky.addColorStop(0.62, "#46505a");
    sky.addColorStop(1, "#c17c4b");
    context.fillStyle = sky;
    context.fillRect(0, 0, 480, 270);
    context.fillStyle = "#f1c884";
    context.beginPath();
    context.arc(376 - cameraX * 0.08, 48, 18, 0, Math.PI * 2);
    context.fill();
    for (let layer = 0; layer < 3; layer++) {
      const offset = (cameraX * (0.1 + layer * 0.13)) % 170;
      context.fillStyle = ["#36414b", "#303940", "#292f34"][layer]!;
      for (let x = -180 - offset; x < 620; x += 170) {
        context.beginPath();
        context.moveTo(x, 150 + layer * 27);
        context.lineTo(x + 75, 83 + layer * 30);
        context.lineTo(x + 160, 150 + layer * 22);
        context.closePath();
        context.fill();
      }
    }
    context.save();
    context.translate(-cameraX, 0);
    context.fillStyle = "#d4834a";
    for (const gap of DYE_STEPS.hazards) {
      context.beginPath();
      context.moveTo(gap.x, 244);
      context.lineTo(gap.x + 7, 235);
      context.lineTo(gap.x + 14, 244);
      context.lineTo(gap.x + 21, 235);
      context.lineTo(gap.x + 28, 244);
      context.lineTo(gap.x + 35, 235);
      context.lineTo(gap.x + 42, 244);
      context.lineTo(gap.x + gap.w, 244);
      context.lineTo(gap.x + gap.w, 270);
      context.lineTo(gap.x, 270);
      context.closePath();
      context.fill();
    }
    for (const platform of DYE_STEPS.platforms) {
      context.fillStyle = "#383a3b";
      roundedRect(context, platform.x, platform.y, platform.w, platform.h, 3);
      context.fillStyle = "#72705e";
      context.fillRect(platform.x, platform.y, platform.w, 5);
      context.fillStyle = "#b1a17c";
      context.fillRect(platform.x + 8, platform.y + 9, 14, 2);
      for (let x = platform.x + 34; x < platform.x + platform.w - 6; x += 42) {
        context.fillStyle = "#474748";
        context.fillRect(x, platform.y + 11, 1, platform.h - 14);
      }
      context.fillStyle = "#b76041";
      context.fillRect(platform.x + 7, platform.y + 7, 12, 2);
      if (platform.h >= 38 && platform.w > 100) {
        const panelX = platform.x + Math.round(platform.w * 0.38);
        const panelH = Math.min(25, platform.h - 14);
        context.fillStyle = "#41415d";
        context.beginPath();
        context.moveTo(panelX, platform.y + 9);
        context.lineTo(panelX + 31, platform.y + 9);
        context.lineTo(panelX + 29, platform.y + 9 + panelH);
        context.lineTo(panelX + 22, platform.y + 6 + panelH);
        context.lineTo(panelX + 15, platform.y + 9 + panelH);
        context.lineTo(panelX + 8, platform.y + 6 + panelH);
        context.lineTo(panelX, platform.y + 9 + panelH);
        context.closePath();
        context.fill();
        context.fillStyle = "#77718a";
        context.fillRect(panelX + 5, platform.y + 14, 2, panelH - 7);
      }
    }
    for (const checkpoint of DYE_STEPS.checkpoints) {
      const active = run.checkpoint === checkpoint.id;
      context.fillStyle = active ? "#efc776" : "#869087";
      context.fillRect(checkpoint.x, checkpoint.y - 54, 4, 54);
      context.fillStyle = active ? "#e7ae60" : "#67736d";
      context.beginPath();
      context.moveTo(checkpoint.x + 4, checkpoint.y - 53);
      context.lineTo(checkpoint.x + 24, checkpoint.y - 46);
      context.lineTo(checkpoint.x + 4, checkpoint.y - 39);
      context.closePath();
      context.fill();
      context.fillStyle = active ? "#f3d48b" : "#9b9a7d";
      context.beginPath();
      context.arc(checkpoint.x + 2, checkpoint.y - 3, 4, 0, Math.PI * 2);
      context.fill();
    }
    for (const stamp of DYE_STEPS.stamps)
      if (!run.collected.has(stamp.id)) {
        context.save();
        context.translate(stamp.x, stamp.y);
        context.rotate(Math.PI / 4);
        context.fillStyle = "#e5a85d";
        context.fillRect(-6, -6, 12, 12);
        context.fillStyle = "#70472f";
        context.fillRect(-2, -2, 4, 4);
        context.restore();
      }
    context.fillStyle = "#e7c77b";
    context.fillRect(
      DYE_STEPS.exit.x,
      DYE_STEPS.exit.y,
      DYE_STEPS.exit.w,
      DYE_STEPS.exit.h,
    );
    context.fillStyle = "#507569";
    context.fillRect(
      DYE_STEPS.exit.x + 7,
      DYE_STEPS.exit.y + 8,
      DYE_STEPS.exit.w - 14,
      DYE_STEPS.exit.h - 8,
    );
    context.fillStyle = "#f5d38b";
    context.fillRect(DYE_STEPS.exit.x + 14, DYE_STEPS.exit.y + 4, 6, 6);
    drawPlayer();
    context.restore();
    if (banner && elapsed < bannerUntil && mode === "playing") {
      context.fillStyle = "#182027dd";
      roundedRect(context, 120, 18, 240, 29, 8);
      context.fillStyle = "#f6e5c6";
      context.font = "11px system-ui";
      context.textAlign = "center";
      context.fillText(banner, 240, 36, 220);
    }
  }
  function drawPlayer() {
    const x = player.x,
      y = player.y;
    let name = "idle",
      index: number;
    if (player.vy < -28) {
      name = "jump_rise";
      index = Math.floor(elapsed * 10) % 2;
    } else if (player.vy > 35) {
      name = "fall";
      index = Math.floor(elapsed * 8) % 2;
    } else if (Math.abs(player.vx) > 1) {
      name = "run";
      index = Math.floor(elapsed * 12) % 8;
    } else index = Math.floor(elapsed * 5) % 4;
    const rect =
      spriteAnimations.get(name)?.[index] ??
      getFrame(spriteMap, spriteSize, "idle_00");
    if (atlas && rect) {
      context.save();
      if (player.vx < 0) {
        context.translate(x + PLAYER.width, 0);
        context.scale(-1, 1);
      }
      context.drawImage(
        atlas,
        rect.x,
        rect.y,
        rect.w,
        rect.h,
        x - 6,
        y - 11,
        26,
        32,
      );
      context.restore();
    } else {
      context.fillStyle = "#e5b679";
      roundedRect(context, x - 4, y - 5, 22, 26, 5);
      context.fillStyle = "#2d3a39";
      context.fillRect(x + 8, y + 4, 3, 3);
    }
  }
  function frame(now: number) {
    const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.25) : 1 / 60;
    lastFrame = now;
    accumulator += dt;
    while (accumulator >= 1 / 60) {
      update(1 / 60);
      accumulator -= 1 / 60;
    }
    const target = Math.max(0, Math.min(DYE_STEPS.width - 480, player.x - 185));
    cameraX = prefersReducedMotion.matches
      ? target
      : cameraX + (target - cameraX) * Math.min(1, dt * 5);
    draw();
    requestAnimationFrame(frame);
  }

  void Promise.all([
    fetch(`${BASE}character/${SPRITE_MAP_FILE}`).then((response) =>
      response.text(),
    ),
    new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = `${BASE}character/${ATLAS_FILE}`;
    }),
  ])
    .then(([map, image]) => {
      spriteMap = map;
      atlas = image;
      spriteSize = { width: image.naturalWidth, height: image.naturalHeight };
      for (const name of ["idle", "run", "jump_rise", "fall"]) {
        const animation = getAnimation(spriteMap, spriteSize, name);
        if (animation) spriteAnimations.set(name, animation.frames);
      }
    })
    .catch(() => {
      live.textContent =
        "Character art did not load. The route can still be played.";
    });
  requestAnimationFrame(frame);
}
