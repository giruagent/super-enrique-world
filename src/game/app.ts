import { GameAudio } from "./audio.ts";
import {
  enemyContact,
  powerTouches,
  SPRING_SECONDS,
  stompBounce,
} from "./encounters.ts";
import {
  drawDeckDetail,
  drawEnemy,
  drawExchange,
  drawPowerUp,
  drawWorkshopSkyline,
} from "./workshop-art.ts";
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
  touchedCheckpoint,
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
  const gameMessage = $("#game-message");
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
  const powerStatus = $("#power-status");
  const touchControls = $(".touch-controls");
  const audio = new GameAudio();
  const soundButton = $("#sound-button");
  const soundState = $("#sound-state");
  const syncSoundButton = () => {
    soundButton.setAttribute("aria-pressed", String(!audio.muted));
    soundState.textContent = audio.muted ? "off" : "on";
  };
  syncSoundButton();
  soundButton.addEventListener("click", () => {
    audio.toggle();
    audio.unlock();
    syncSoundButton();
  });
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
  let elapsed = 0;
  let facingLeft = false;
  let encounterTime = 0;
  let guard = false;
  let springUntil = 0;
  let hitGraceUntil = 0;
  const defeated = new Set<Level["enemies"][number]>();
  const taken = new Set<Level["powerUps"][number]>();
  const resetEncounters = () => {
    encounterTime = 0;
    guard = false;
    springUntil = 0;
    hitGraceUntil = 0;
    defeated.clear();
    taken.clear();
    powerStatus.hidden = true;
  };
  let lastFrame = 0;
  let accumulator = 0;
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
    resetEncounters();
    cameraX = 0;
    facingLeft = false;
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
  touchControls.inert = true;
  gameColumn.dataset.mode = "menu";

  const clearInputs = () => {
    controls.clear();
    player = { ...player, jumpBuffer: 0, jumpHeld: false };
  };
  const setMode = (next: Mode) => {
    const previous = mode;
    mode = next;
    screens.menu.hidden = next !== "menu";
    screens.pause.hidden = next !== "paused";
    screens.clear.hidden = next !== "clear";
    hud.hidden = next !== "playing";
    touchControls.inert = next !== "playing";
    gameColumn.dataset.mode = next;
    audio.setPlaying(next === "playing");
    if (next === "playing") audio.unlock();
    if (next !== "playing") clearInputs();
    if (next === "playing") $("#pause-button").focus({ preventScroll: true });
    if (next === "paused") $("#resume-button").focus({ preventScroll: true });
    if (next === "menu") $("#start-button").focus({ preventScroll: true });
    if (next === "clear") $("#again-button").focus({ preventScroll: true });
    if (next === "paused" && previous === "playing") {
      live.textContent = "Game paused.";
    } else if (next === "playing" && previous === "paused") {
      live.textContent = "Game resumed.";
    }
  };
  const resetRoute = () => {
    clearInputs();
    resetEncounters();
    audio.selectTrack(LEVELS.indexOf(level));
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
    facingLeft = false;
    stampStatus.textContent = stampHudLabel(0, level.stamps.length);
    status.textContent = relayHudLabel(0, level.checkpoints.length);
    bannerUntil = 0;
    setMode("playing");
    live.textContent = `${level.title} started. Painted bars mark safe landings.`;
  };
  const showBanner = (message: string) => {
    gameMessage.textContent = message;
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
    live.textContent = "Expanded game view.";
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
    live.textContent = "Expanded game view.";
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
  const leaveRoute = () => {
    selectRoute(level.id);
    setMode("menu");
    routeSelect.focus({ preventScroll: true });
  };
  $("#choose-route-button").addEventListener("click", leaveRoute);
  $("#leave-route-button").addEventListener("click", leaveRoute);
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
        if (mode !== "playing" || event.button !== 0) return;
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
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const focusedButton = event.target instanceof HTMLButtonElement;
    if (key === " " && focusedButton && event.target !== $("#pause-button"))
      return;
    if (
      (key === "escape" || key === "p") &&
      !event.repeat &&
      (mode === "playing" || mode === "paused")
    ) {
      event.preventDefault();
      setMode(mode === "playing" ? "paused" : "playing");
      return;
    }
    if (mode !== "playing") return;
    if (
      ["arrowleft", "arrowright", " ", "z", "a", "d", "escape", "p"].includes(
        key,
      )
    )
      event.preventDefault();
    if (key === "arrowleft" || key === "a")
      controls.setKeyboard("left", true, key);
    if (key === "arrowright" || key === "d")
      controls.setKeyboard("right", true, key);
    if (key === " " || key === "z") controls.setKeyboard("jump", true, key);
  });
  window.addEventListener("keyup", (event) => {
    const key = event.key.toLowerCase();
    if (key === "arrowleft" || key === "a")
      controls.setKeyboard("left", false, key);
    if (key === "arrowright" || key === "d")
      controls.setKeyboard("right", false, key);
    if (key === " " || key === "z") controls.setKeyboard("jump", false, key);
  });
  window.addEventListener("blur", clearInputs);
  window.addEventListener("pagehide", () => {
    if (mode === "playing") setMode("paused");
  });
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
    viewport = nextViewport;
    cameraX = cameraTarget();
  }
  const gameFrame = canvas.parentElement;
  if (gameFrame && typeof ResizeObserver !== "undefined") {
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(gameFrame);
  }
  resize();

  function retryRoute() {
    audio.play("hit");
    run = respawn(run);
    clearInputs();
    resetEncounters();
    player = {
      x: run.checkpointX,
      y: run.checkpointY - PLAYER.height,
      vx: 0,
      vy: 0,
      grounded: run.checkpoint !== "entrance",
      jumpHeld: false,
    };
    cameraX = cameraTarget();
    stampStatus.textContent = stampHudLabel(0, level.stamps.length);
    showBanner(
      `Back at ${run.checkpoint === "entrance" ? "the route entrance" : "your relay"}. Loose stamps reset.`,
    );
  }

  function update(dt: number) {
    if (mode === "paused" || mode === "clear") return;
    elapsed += dt;
    if (mode !== "playing") return;
    const previous = player;
    const previousTime = encounterTime;
    encounterTime += dt;
    player = stepPlayer(
      player,
      controls.consume(),
      dt,
      level,
      springUntil > encounterTime,
    );
    if (player.vx !== 0) facingLeft = player.vx < 0;
    if (player.vy < previous.vy - 150) audio.play("jump");
    if (player.y > 300) {
      retryRoute();
      return;
    }
    for (const power of level.powerUps) {
      if (taken.has(power) || !powerTouches(player, power)) continue;
      taken.add(power);
      audio.play("power");
      if (power.kind === "guard") {
        guard = true;
        showBanner("Relay shield ready");
      } else {
        springUntil = encounterTime + SPRING_SECONDS;
        showBanner("Spring coil · Higher jumps");
      }
    }
    for (const enemy of level.enemies) {
      if (defeated.has(enemy)) continue;
      const contact = enemyContact(
        previous,
        player,
        enemy,
        previousTime,
        encounterTime,
      );
      if (contact === "stomp") {
        defeated.add(enemy);
        player = stompBounce(player, enemy, encounterTime);
        audio.play("stomp");
        break;
      }
      if (contact !== "hit" || hitGraceUntil > encounterTime) continue;
      if (!guard) {
        retryRoute();
        return;
      }
      guard = false;
      hitGraceUntil = encounterTime + 1.2;
      audio.play("hit");
      showBanner("Relay shield absorbed the hit");
      break;
    }
    const springSeconds = Math.ceil(springUntil - encounterTime);
    powerStatus.hidden = !guard && springSeconds <= 0;
    setTextIfChanged(
      powerStatus,
      [guard ? "Shield" : "", springSeconds > 0 ? `Coil ${springSeconds}s` : ""]
        .filter(Boolean)
        .join(" · "),
    );
    const checkpoint = touchedCheckpoint(level, run, player);
    if (checkpoint) {
      run = activateCheckpoint(run, checkpoint);
      audio.play("relay");
      showBanner(
        checkpointAnnouncement(
          level.checkpoints.indexOf(checkpoint) + 1,
          level.checkpoints.length,
        ),
      );
    }
    for (const stamp of level.stamps) {
      if (
        !run.collected.has(stamp.id) &&
        Math.hypot(player.x + 7 - stamp.x, player.y + 11 - stamp.y) < 19
      ) {
        run = collectStamp(run, stamp);
        audio.play("stamp");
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
      audio.play("clear");
      setMode("clear");
    }
    const latest =
      level.checkpoints.findIndex(
        (checkpoint) => checkpoint.id === run.checkpoint,
      ) + 1;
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
    context.setTransform(w / viewport.width, 0, 0, h / viewport.height, 0, 0);
    const viewWidth = viewport.width;
    const viewHeight = viewport.height;
    const sky = context.createLinearGradient(0, 0, 0, viewHeight);
    sky.addColorStop(0, level.palette.skyTop);
    sky.addColorStop(0.62, level.palette.skyMiddle);
    sky.addColorStop(1, level.palette.skyBottom);
    context.fillStyle = sky;
    context.fillRect(0, 0, viewWidth, viewHeight);
    const decorCamera = prefersReducedMotion.matches ? 0 : cameraX;
    for (let layer = 0; layer < 3; layer++) {
      const offset = (decorCamera * (0.1 + layer * 0.13)) % 170;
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
    drawWorkshopSkyline(context, level, decorCamera, viewWidth, viewHeight);
    for (const shape of level.scenery) {
      if (shape.kind === "circle") continue;
      context.fillStyle = shape.color;
      context.fillRect(
        shape.x - decorCamera * shape.parallax,
        shape.y - viewport.cameraY,
        shape.w,
        shape.h,
      );
    }
    context.save();
    context.translate(-cameraX, -viewport.cameraY);
    context.fillStyle = level.palette.hazard;
    for (const gap of level.hazards) {
      if (gap.x + gap.w < cameraX || gap.x > cameraX + viewWidth) continue;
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
      if (platform.x + platform.w < cameraX || platform.x > cameraX + viewWidth)
        continue;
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
      drawDeckDetail(context, platform, level);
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
    if (
      level.exit.x + level.exit.w > cameraX &&
      level.exit.x < cameraX + viewWidth
    ) {
      drawExchange(context, level, mode === "clear");
    }
    for (const enemy of level.enemies) {
      if (
        !defeated.has(enemy) &&
        enemy.x + enemy.range + 10 > cameraX &&
        enemy.x - enemy.range - 10 < cameraX + viewWidth
      )
        drawEnemy(context, enemy, encounterTime);
    }
    for (const power of level.powerUps) {
      if (!taken.has(power))
        drawPowerUp(
          context,
          power,
          prefersReducedMotion.matches ? 0 : encounterTime,
        );
    }
    drawPlayer();
    if (guard || encounterTime < hitGraceUntil || encounterTime < springUntil) {
      context.strokeStyle =
        guard || encounterTime < hitGraceUntil ? "#95fff3b0" : "#ffe49bb0";
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(player.x + 7, player.y + 8, 15, 20, 0, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
    gameMessage.hidden = elapsed >= bannerUntil || mode !== "playing";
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
      if (facingLeft) {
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
  function cameraTarget() {
    return Math.max(
      0,
      Math.min(
        Math.max(0, level.width - viewport.width),
        player.x - viewport.width * 0.3854,
      ),
    );
  }
  function frame(now: number) {
    const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.25) : 1 / 60;
    lastFrame = now;
    accumulator += dt;
    while (accumulator >= 1 / 60) {
      update(1 / 60);
      accumulator -= 1 / 60;
    }
    const target = cameraTarget();
    cameraX = prefersReducedMotion.matches
      ? target
      : cameraX + (target - cameraX) * Math.min(1, dt * 5);
    draw();
    audio.tick();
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
