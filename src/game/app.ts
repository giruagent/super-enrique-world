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
  type Level,
} from "./model.ts";
import {
  LEVELS,
  getNextLevel,
  getUnlockPrerequisite,
  isLevelUnlocked,
} from "./levels/index.ts";
import { InputController } from "./input.ts";
import {
  exitElementFullscreen,
  getFullscreenElement,
  requestElementFullscreen,
  supportsElementFullscreen,
} from "./fullscreen.ts";
import { preventWebKitPinchZoom } from "./gesture-zoom.ts";
import { readProgress, recordClear } from "./progress.ts";
import { getViewport } from "./viewport.ts";
import {
  checkpointAnnouncement,
  relayHudLabel,
  routeClearSummary,
  setTextIfChanged,
  stageClearAnnouncement,
  stampHudLabel,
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
  const gameColumn = $(".game-column");
  preventWebKitPinchZoom(gameColumn);
  const fullscreenButton = $("#fullscreen-button") as HTMLButtonElement;
  const fullscreenLabel = $("#fullscreen-label");
  const fullscreenIcon = $(".fullscreen-icon");
  const startButton = $("#start-button") as HTMLButtonElement;
  const routeSelect = $("#route-select") as HTMLSelectElement;
  let level: Level = DYE_STEPS;
  let progress = (() => {
    try {
      return readProgress(localStorage).progress;
    } catch {
      return { version: 1 as const, cleared: [], bankedStamps: [] };
    }
  })();
  const status = $("#hud-status");
  const stampStatus = $("#stamp-status");
  let mode: Mode = "menu";
  let run: RunState = makeRun(level);
  let player: MotionState = {
    x: level.spawn.x,
    y: level.spawn.y,
    vx: 0,
    vy: 0,
    grounded: false,
    jumpHeld: false,
  };
  let cameraX = 0;
  let viewport = getViewport(480, 270, false);
  let fullscreenMode = false;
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
  const updateRouteMenu = () => {
    routeSelect.replaceChildren();
    for (const route of LEVELS) {
      const unlocked = isLevelUnlocked(route.id, progress.cleared);
      const prerequisite = getUnlockPrerequisite(route.id);
      const option = document.createElement("option");
      option.value = route.id;
      option.textContent = unlocked
        ? route.title
        : `${route.title} · Locked — clear ${prerequisite?.title ?? "the previous route"} first`;
      option.disabled = !unlocked;
      routeSelect.append(option);
    }
    routeSelect.value = level.id;
  };
  const selectRoute = (levelId: string) => {
    const selected = LEVELS.find((item) => item.id === levelId);
    if (!selected || !isLevelUnlocked(levelId, progress.cleared)) return;
    level = selected;
    $("#district-title").textContent = level.title;
    document.title = `Super Enrique World — ${level.title}`;
    $("#route-intro").textContent = level.intro;
    $("#district-eyebrow").textContent =
      `DISTRICT ${String(LEVELS.indexOf(level) + 1).padStart(2, "0")} · NIGHT ROUTE`;
    $("#game-layout").setAttribute(
      "aria-label",
      `${level.title} platform game`,
    );
    $("#menu-title").textContent = level.title;
    $("#menu-intro").textContent = level.intro;
    $("#clear-eyebrow").textContent =
      `${level.title.toUpperCase()} · ROUTE RESTORED`;
    $("#pause-summary").textContent = `${level.title} is holding the line.`;
    run = makeRun(level);
    player = {
      x: level.spawn.x,
      y: level.spawn.y,
      vx: 0,
      vy: 0,
      grounded: false,
      jumpHeld: false,
    };
    updateRouteMenu();
    const errors = validateLevel(level);
    startButton.disabled = errors.length > 0;
    if (errors.length > 0)
      live.textContent = `This route cannot start: ${errors.join(" ")}`;
  };
  updateRouteMenu();
  selectRoute(level.id);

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
    run = makeRun(level);
    player = {
      x: level.spawn.x,
      y: level.spawn.y,
      vx: 0,
      vy: 0,
      grounded: false,
      jumpHeld: false,
    };
    cameraX = 0;
    setMode("playing");
    live.textContent = `${level.title} started. Painted bars mark safe landings.`;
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
    const nativeFullscreen = getFullscreenElement(document) === gameColumn;
    const active = nativeFullscreen || expandedView;
    const label = "Full screen";
    fullscreenButton.setAttribute("aria-pressed", String(active));
    fullscreenButton.setAttribute("aria-label", label);
    fullscreenLabel.textContent = label;
    fullscreenIcon.textContent = active ? "×" : "⛶";
  };
  const setExpandedView = (expanded: boolean) => {
    expandedView = expanded;
    const nativeFullscreen = getFullscreenElement(document) === gameColumn;
    gameColumn.classList.toggle(
      "fullscreen-mode",
      expanded || nativeFullscreen,
    );
    document.body.classList.toggle(
      "fullscreen-active",
      expanded || nativeFullscreen,
    );
    resize();
    updateFullscreenButton();
  };
  const toggleFullscreen = async () => {
    if (getFullscreenElement(document) === gameColumn) {
      try {
        await exitElementFullscreen(document);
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
        await requestElementFullscreen(gameColumn, document);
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
  const onFullscreenChange = () => {
    const nativeFullscreen = getFullscreenElement(document) === gameColumn;
    gameColumn.classList.toggle(
      "fullscreen-mode",
      nativeFullscreen || expandedView,
    );
    document.body.classList.toggle(
      "fullscreen-active",
      nativeFullscreen || expandedView,
    );
    resize();
    if (nativeFullscreen !== wasNativeFullscreen) {
      live.textContent = nativeFullscreen
        ? "Game entered full screen."
        : "Exited full screen.";
    }
    wasNativeFullscreen = nativeFullscreen;
    updateFullscreenButton();
  };
  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);
  const onFullscreenError = () => {
    if (getFullscreenElement(document) === gameColumn || expandedView) return;
    nativeFullscreenAvailable = false;
    setExpandedView(true);
    resize();
    live.textContent =
      "Expanded game view. Browser controls remain visible; add this game to the Home Screen for app-style full-screen play.";
  };
  document.addEventListener("fullscreenerror", onFullscreenError);
  document.addEventListener("webkitfullscreenerror", onFullscreenError);
  updateFullscreenButton();

  $("#version").textContent = `VERSION ${version}`;
  startButton.addEventListener("click", resetRoute);
  routeSelect.addEventListener("change", () => selectRoute(routeSelect.value));
  $("#resume-button").addEventListener("click", () => setMode("playing"));
  $("#restart-button").addEventListener("click", resetRoute);
  $("#again-button").addEventListener("click", resetRoute);
  $("#choose-route-button").addEventListener("click", () => {
    setMode("menu");
    routeSelect.focus();
  });
  $("#next-button").addEventListener("click", () => {
    const next = getNextLevel(level.id);
    if (next && isLevelUnlocked(next.id, progress.cleared)) {
      selectRoute(next.id);
      resetRoute();
    }
  });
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
    if (key === "escape" && getFullscreenElement(document) === gameColumn)
      return;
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
    if (
      !Number.isFinite(rect.width) ||
      rect.width <= 0 ||
      !Number.isFinite(rect.height) ||
      rect.height <= 0
    ) {
      return;
    }
    const nextFullscreenMode =
      gameColumn.classList.contains("fullscreen-mode") ||
      getFullscreenElement(document) === gameColumn;
    const nextViewport = getViewport(
      rect.width,
      rect.height,
      nextFullscreenMode,
    );
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    fullscreenMode = nextFullscreenMode;
    viewport = nextViewport;
    cameraX = Math.max(0, Math.min(level.width - viewport.width, cameraX));
  }
  const gameFrame = canvas.parentElement;
  if (gameFrame && typeof ResizeObserver !== "undefined") {
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(gameFrame);
  }
  resize();

  function update(dt: number) {
    elapsed += dt;
    if (mode !== "playing") return;
    const actions = input();
    const next = stepPlayer(player, actions, dt, level);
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
    for (const checkpoint of level.checkpoints) {
      if (
        player.x + PLAYER.width / 2 >= checkpoint.x &&
        run.checkpoint !== checkpoint.id
      ) {
        run = activateCheckpoint(run, checkpoint);
        showBanner(
          checkpointAnnouncement(
            level.checkpoints.indexOf(checkpoint) + 1,
            level.checkpoints.length,
          ),
        );
      }
    }
    for (const stamp of level.stamps) {
      if (
        !run.collected.has(stamp.id) &&
        Math.hypot(player.x + 7 - stamp.x, player.y + 11 - stamp.y) < 19
      ) {
        run = collectStamp(run, stamp);
        showBanner(
          `Copper stamp collected. ${run.collected.size} of ${level.stamps.length} stamps collected.`,
        );
      }
    }
    if (playerTouchesExit(player, level)) {
      const collected = [...run.collected];
      run = clearRun(run);
      let saved: ReturnType<typeof recordClear>;
      try {
        saved = recordClear(localStorage, level.id, collected);
      } catch {
        saved = {
          progress: { version: 1, cleared: [], bankedStamps: [] },
          available: false,
        };
      }
      if (saved.available) progress = saved.progress;
      updateRouteMenu();
      const nextLevel = getNextLevel(level.id);
      const routeBankedCount = saved.progress.bankedStamps.filter((id) =>
        level.stamps.some((stamp) => stamp.id === id),
      ).length;
      $("#clear-summary").textContent =
        `${routeClearSummary(level.title, saved.available ? (nextLevel?.title ?? null) : null, routeBankedCount, level.stamps.length, saved.available)} ${run.deaths} ${run.deaths === 1 ? "retry" : "retries"}.`;
      $("#next-button").hidden = !nextLevel || !saved.available;
      $("#next-button").textContent = nextLevel
        ? `Next: ${nextLevel.title}`
        : "Next route";
      live.textContent = stageClearAnnouncement(
        collected.length,
        level.stamps.length,
        saved.available ? routeBankedCount : null,
        level.title,
      );
      setMode("clear");
    }
    const latest = level.checkpoints.filter(
      (item) => item.x <= player.x,
    ).length;
    setTextIfChanged(status, relayHudLabel(latest, level.checkpoints.length));
    setTextIfChanged(
      stampStatus,
      stampHudLabel(run.collected.size, level.stamps.length),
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
    const rect = canvas.getBoundingClientRect();
    if (
      !Number.isFinite(rect.width) ||
      rect.width <= 0 ||
      !Number.isFinite(rect.height) ||
      rect.height <= 0 ||
      !Number.isFinite(w) ||
      w <= 0 ||
      !Number.isFinite(h) ||
      h <= 0
    ) {
      return;
    }
    const scaleX = w / rect.width;
    const scaleY = h / rect.height;
    if (fullscreenMode) {
      context.setTransform(
        scaleX * viewport.scale,
        0,
        0,
        scaleY * viewport.scale,
        0,
        0,
      );
    } else {
      context.setTransform(w / 480, 0, 0, h / 270, 0, 0);
    }
    const viewWidth = viewport.width;
    const viewHeight = viewport.height;
    const sky = context.createLinearGradient(0, 0, 0, viewHeight);
    sky.addColorStop(0, level.palette.skyTop);
    sky.addColorStop(0.62, level.palette.skyMiddle);
    sky.addColorStop(1, level.palette.skyBottom);
    context.fillStyle = sky;
    context.fillRect(0, 0, viewWidth, viewHeight);
    for (let layer = 0; layer < 3; layer++) {
      const offset = (cameraX * (0.1 + layer * 0.13)) % 170;
      context.fillStyle = level.palette.ridges[layer]!;
      const ridgeY = viewHeight * (0.55 + layer * 0.1);
      for (let x = -180 - offset; x < viewWidth + 180; x += 170) {
        context.beginPath();
        context.moveTo(x, ridgeY);
        context.lineTo(x + 75, ridgeY - 67);
        context.lineTo(x + 160, ridgeY);
        context.closePath();
        context.fill();
      }
    }
    for (const shape of level.scenery) {
      const x = shape.x - cameraX * shape.parallax;
      const y = shape.y - viewport.cameraY;
      context.fillStyle = shape.color;
      if (shape.kind === "circle") {
        context.beginPath();
        context.ellipse(
          x + shape.w / 2,
          y + shape.h / 2,
          shape.w / 2,
          shape.h / 2,
          0,
          0,
          Math.PI * 2,
        );
        context.fill();
      } else if (shape.kind === "line") {
        context.fillRect(x, y, shape.w, shape.h);
      } else {
        context.fillRect(x, y, shape.w, shape.h);
      }
    }
    context.save();
    context.translate(-cameraX, -viewport.cameraY);
    context.fillStyle = level.palette.hazard;
    for (const gap of level.hazards) {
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
    for (const platform of level.platforms) {
      context.fillStyle = level.palette.platform;
      roundedRect(context, platform.x, platform.y, platform.w, platform.h, 3);
      context.fillStyle = level.palette.platformTop;
      context.fillRect(platform.x, platform.y, platform.w, 5);
      context.fillStyle = level.palette.platformMark;
      context.fillRect(platform.x + 8, platform.y + 9, 14, 2);
      for (let x = platform.x + 34; x < platform.x + platform.w - 6; x += 42) {
        context.fillStyle = level.palette.platformSeam;
        context.fillRect(x, platform.y + 11, 1, platform.h - 14);
      }
      context.fillStyle = level.palette.hazard;
      context.fillRect(platform.x + 7, platform.y + 7, 12, 2);
      if (platform.h >= 38 && platform.w > 100) {
        const panelX = platform.x + Math.round(platform.w * 0.38);
        const panelH = Math.min(25, platform.h - 14);
        context.fillStyle = level.palette.cloth;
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
        context.fillStyle = level.palette.clothShadow;
        context.fillRect(panelX + 5, platform.y + 14, 2, panelH - 7);
      }
    }
    for (const checkpoint of level.checkpoints) {
      const active = run.checkpoint === checkpoint.id;
      context.fillStyle = active
        ? level.palette.checkpoint
        : level.palette.platformTop;
      context.fillRect(checkpoint.x, checkpoint.y - 54, 4, 54);
      context.fillStyle = active
        ? level.palette.checkpoint
        : level.palette.platformSeam;
      context.beginPath();
      context.moveTo(checkpoint.x + 4, checkpoint.y - 53);
      context.lineTo(checkpoint.x + 24, checkpoint.y - 46);
      context.lineTo(checkpoint.x + 4, checkpoint.y - 39);
      context.closePath();
      context.fill();
      context.fillStyle = active
        ? level.palette.checkpoint
        : level.palette.platformMark;
      context.beginPath();
      context.arc(checkpoint.x + 2, checkpoint.y - 3, 4, 0, Math.PI * 2);
      context.fill();
    }
    for (const stamp of level.stamps)
      if (!run.collected.has(stamp.id)) {
        context.save();
        context.translate(stamp.x, stamp.y);
        context.rotate(Math.PI / 4);
        context.fillStyle = level.palette.stamp;
        context.fillRect(-6, -6, 12, 12);
        context.fillStyle = "#70472f";
        context.fillRect(-2, -2, 4, 4);
        context.restore();
      }
    context.fillStyle = level.palette.exit;
    context.fillRect(level.exit.x, level.exit.y, level.exit.w, level.exit.h);
    context.fillStyle = level.palette.exitWindow;
    context.fillRect(
      level.exit.x + 7,
      level.exit.y + 8,
      level.exit.w - 14,
      level.exit.h - 8,
    );
    context.fillStyle = level.palette.sun;
    context.fillRect(level.exit.x + 14, level.exit.y + 4, 6, 6);
    drawPlayer();
    context.restore();
    if (banner && elapsed < bannerUntil && mode === "playing") {
      const bannerWidth = Math.min(240, viewWidth - 16);
      const bannerX = (viewWidth - bannerWidth) / 2;
      context.fillStyle = "#182027dd";
      roundedRect(context, bannerX, 18, bannerWidth, 29, 8);
      context.fillStyle = "#f6e5c6";
      context.font = "11px system-ui";
      context.textAlign = "center";
      context.fillText(banner, viewWidth / 2, 36, bannerWidth - 20);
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
    const target = Math.max(
      0,
      Math.min(
        Math.max(0, level.width - viewport.width),
        player.x - viewport.width * 0.3854,
      ),
    );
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
