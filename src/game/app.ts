import {
  defeatPose,
  PLAYER_DEFEAT_SECONDS,
  BOSS_DEFEAT_SECONDS,
} from "./defeat.ts";
import { enemyBounds, bossHealth, bossName, bossPhase } from "./encounters.ts";
import { DYE_STEPS } from "./levels/dye-steps.ts";
import { GameAudio } from "./audio.ts";
import { drawDyeDeck, drawDyeLoom } from "./dye-art.ts";
import { makeAttempt, stepRun } from "./run.ts";
import {
  drawDeckDetail,
  drawEnemy,
  drawRelayLantern,
  drawExchange,
  drawPowerUp,
  drawWorkshopSkyline,
} from "./workshop-art.ts";
import {
  getAnimation,
  getSpriteDestination,
  ATLAS_FILE,
  SPRITE_MAP_FILE,
} from "./assets/enrique.ts";
import { PLAYER, validateLevel, type Level } from "./model.ts";
import {
  LEVELS,
  getNextLevel,
  getUnlockPrerequisite,
  isLevelUnlocked,
} from "./levels/index.ts";
import { InputController, type GameAction } from "./input.ts";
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

export function startGame() {
  const canvas = $("#game-canvas") as HTMLCanvasElement;
  const playfield = $("#playfield");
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
  const routeMap = $("#route-map");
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
  const actionButtons =
    touchControls.querySelectorAll<HTMLButtonElement>("[data-action]");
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
  let attempt = makeAttempt(level);
  let cameraX = 0;
  let viewport = getViewport(480, 270, false);
  let elapsed = 0;
  let clearAt = 0;
  let death: { started: number; retry: typeof attempt } | undefined;
  let pendingClear = false;
  const bossDefeats: {
    enemy: Level["enemies"][number];
    started: number;
    time: number;
  }[] = [];
  const resetDefeats = () => {
    death = undefined;
    pendingClear = false;
    bossDefeats.length = 0;
  };
  let facingLeft = false;
  let lastFrame = 0;
  let accumulator = 0;
  let bannerUntil = 0;
  let atlas: HTMLImageElement | undefined;
  const spriteAnimations = new Map<
    string,
    NonNullable<ReturnType<typeof getAnimation>>
  >();
  const controls = new InputController();
  const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const updateRouteMenu = () => {
    for (const button of routeMap.querySelectorAll<HTMLButtonElement>(
      "button",
    )) {
      const id = button.value;
      const cleared = progress.cleared.includes(id);
      const unlocked = isLevelUnlocked(id, progress.cleared);
      const prerequisite = getUnlockPrerequisite(id);
      button.disabled = !unlocked;
      button.setAttribute("aria-pressed", String(id === level.id));
      button.dataset.state = cleared ? "cleared" : unlocked ? "open" : "locked";
      button.querySelector(".map-state")!.textContent = cleared
        ? "Cleared"
        : unlocked
          ? "Open"
          : "Locked";
      button.title = unlocked
        ? ""
        : `Clear ${prerequisite?.title ?? "the previous route"} first`;
    }
  };
  const selectRoute = (levelId: string) => {
    const selected = LEVELS.find((item) => item.id === levelId);
    if (!selected || !isLevelUnlocked(levelId, progress.cleared)) return;
    resetDefeats();
    level = selected;
    powerStatus.hidden = true;
    cameraX = 0;
    facingLeft = false;
    $("#district-title").textContent = level.title;
    document.title = `Super Enrique World — ${level.title}`;
    $("#game-layout").setAttribute(
      "aria-label",
      `${level.title} platform game`,
    );
    $("#menu-intro").textContent = level.intro;
    startButton.lastChild!.textContent = progress.cleared.includes(level.id)
      ? " Replay route"
      : " Start route";

    $("#clear-eyebrow").textContent = level.title;
    $("#pause-summary").textContent = `${level.title} is holding the line.`;
    attempt = makeAttempt(level);
    updateRouteMenu();
    const errors = validateLevel(level);
    startButton.disabled = errors.length > 0;
    if (errors.length > 0)
      live.textContent = `This route cannot start: ${errors.join(" ")}`;
  };
  for (const [index, route] of LEVELS.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.value = route.id;
    button.className = "map-node";
    const marker = document.createElement("span");
    marker.className = "map-marker";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = String(index + 1);
    const name = document.createElement("span");
    name.className = "map-name";
    name.textContent = route.title;
    const state = document.createElement("span");
    state.className = "map-state";
    button.append(marker, name, state);
    button.addEventListener("click", () => selectRoute(route.id));
    routeMap.append(button);
  }
  selectRoute(level.id);
  touchControls.inert = true;
  gameColumn.dataset.mode = "menu";

  const clearInputs = () => {
    controls.clear();
    for (const button of actionButtons) button.classList.remove("held");
    attempt.player = { ...attempt.player, jumpBuffer: 0 };
  };
  const setMode = (next: Mode) => {
    const previous = mode;
    mode = next;
    if (next === "clear") clearAt = elapsed;
    screens.menu.hidden = next !== "menu";
    screens.pause.hidden = next !== "paused";
    screens.clear.hidden = next !== "clear";
    hud.hidden = next !== "playing";
    touchControls.inert = next !== "playing";
    gameColumn.dataset.mode = next;
    audio.setPlaying(next === "playing");
    if (next === "playing") audio.unlock();
    if (next !== "playing") clearInputs();
    if (next === "playing") playfield.focus({ preventScroll: true });
    if (next === "paused") $("#resume-button").focus({ preventScroll: true });
    if (next === "menu") $("#start-button").focus({ preventScroll: true });
    if (next === "clear") {
      const nextRoute = $("#next-button");
      (nextRoute.hidden ? $("#again-button") : nextRoute).focus({
        preventScroll: true,
      });
    }
    if (next === "paused" && previous === "playing") {
      live.textContent = "Game paused.";
    } else if (next === "playing" && previous === "paused") {
      live.textContent = "Game resumed.";
    }
  };
  const resetRoute = () => {
    resetDefeats();
    clearInputs();
    powerStatus.hidden = true;
    audio.selectTrack(LEVELS.indexOf(level));
    attempt = makeAttempt(level);
    cameraX = 0;
    facingLeft = false;
    stampStatus.textContent = stampHudLabel(0, level.stamps.length);
    status.textContent = relayHudLabel(0, level.checkpoints.length);
    bannerUntil = 0;
    setMode("playing");
    if (level.id === DYE_STEPS.id)
      showBanner("Land on winders from above to bounce.");
    else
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

  startButton.addEventListener("click", resetRoute);
  $("#resume-button").addEventListener("click", () => setMode("playing"));
  $("#restart-button").addEventListener("click", resetRoute);
  $("#again-button").addEventListener("click", resetRoute);
  const leaveRoute = () => {
    selectRoute(level.id);
    setMode("menu");
    routeMap.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
  };
  $("#choose-route-button").addEventListener("click", leaveRoute);
  $("#leave-route-button").addEventListener("click", leaveRoute);
  $("#next-button").addEventListener("click", () => {
    const next = getNextLevel(level.id);
    if (next && isLevelUnlocked(next.id, progress.cleared)) {
      selectRoute(next.id);
      setMode("menu");
      routeMap
        .querySelector<HTMLButtonElement>('[aria-pressed="true"]')
        ?.focus();
    }
  });
  $("#pause-button").addEventListener("click", () => {
    if (mode === "playing") setMode("paused");
  });
  actionButtons.forEach((button) => {
    const action = button.dataset.action as GameAction;
    button.addEventListener("pointerdown", (event) => {
      if (mode !== "playing" || event.button !== 0) return;
      event.preventDefault();
      controls.pressPointer(action, event.pointerId);
      try {
        button.setPointerCapture(event.pointerId);
      } catch {
        // Global release listeners also handle an uncaptured pointer.
      }
    });
    button.addEventListener("lostpointercapture", (event) =>
      controls.releasePointer(event.pointerId, true),
    );
  });
  window.addEventListener("pointermove", (event) => {
    if (mode !== "playing" || event.pointerType !== "touch") return;
    const target = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLButtonElement>("[data-action]");
    const action = target?.dataset.action;
    controls.moveDirectionPointer(
      event.pointerId,
      action === "left" || action === "right" ? action : null,
    );
  });
  window.addEventListener("pointerup", (event) =>
    controls.releasePointer(event.pointerId),
  );
  window.addEventListener("pointercancel", (event) =>
    controls.releasePointer(event.pointerId, true),
  );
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
    if (key === " " && focusedButton) return;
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
    if (event.repeat) return;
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
    const nextViewport = getViewport(rect.width, rect.height, true);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    viewport = nextViewport;
    cameraX = cameraTarget();
  }
  if (typeof ResizeObserver !== "undefined") {
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
  }
  resize();

  function update(dt: number) {
    if (mode === "paused") return;
    elapsed += dt;
    if (mode !== "playing") return;
    if (death) {
      clearInputs();
      if (elapsed - death.started >= PLAYER_DEFEAT_SECONDS) {
        attempt = death.retry;
        death = undefined;
        cameraX = cameraTarget();
        showBanner("Back at your lantern. Loose stamps reset.");
      }
      return;
    }
    if (pendingClear) {
      clearInputs();
      if (
        bossDefeats.every(
          (effect) => elapsed - effect.started >= BOSS_DEFEAT_SECONDS,
        )
      ) {
        pendingClear = false;
        finishRoute();
      }
      return;
    }
    const input = controls.consume();
    for (const button of actionButtons) {
      button.classList.toggle(
        "held",
        input[button.dataset.action as GameAction],
      );
    }
    const previous = attempt;
    const result = stepRun(attempt, level, input, dt);
    if (result.events.some((event) => event.kind === "retry")) {
      death = { started: elapsed, retry: result.attempt };
      clearInputs();
      audio.play("hit");
      showBanner("Signal interrupted. Returning to your lantern.");
      return;
    }
    for (const enemy of result.attempt.defeated) {
      if (bossName(enemy) && !previous.defeated.has(enemy)) {
        bossDefeats.push({
          enemy,
          started: elapsed,
          time: result.attempt.time,
        });
      }
    }
    attempt = result.attempt;
    if (attempt.player.vx !== 0) facingLeft = attempt.player.vx < 0;

    for (const event of result.events) {
      switch (event.kind) {
        case "jump":
        case "stomp":
          audio.play(event.kind);
          break;
        case "retry":
          audio.play("hit");
          clearInputs();
          cameraX = cameraTarget();
          showBanner(
            `Back at ${attempt.run.checkpoint === "entrance" ? "the route entrance" : "your relay"}. Loose stamps reset.`,
          );
          break;
        case "power":
          audio.play("power");
          showBanner(
            {
              guard: "Relay shield ready",
              spring: "Spring coil · Higher jumps",
              sail: "Silk sail · Hold jump to glide",
              overdrive: "Overdrive · Enemy hits blocked",
            }[event.power],
          );
          break;
        case "boss":
          audio.play(event.remaining ? "stomp" : "relay");
          showBanner(
            event.remaining
              ? `${event.name} · ${event.remaining} hits left`
              : `${event.name} defeated`,
          );
          break;
        case "exit-locked":
          showBanner(
            level.enemies
              .filter(
                (enemy) => bossName(enemy) && !attempt.defeated.has(enemy),
              )
              .map(
                (enemy) =>
                  `${bossName(enemy)}: ${bossHealth(enemy) - (attempt.bossHits.get(enemy) ?? 0)} stomps left`,
              )
              .join(" · "),
          );
          break;
        case "shield-hit":
          audio.play("hit");
          showBanner("Relay shield absorbed the hit");
          break;
        case "relay":
          audio.play("relay");
          showBanner(
            checkpointAnnouncement(
              level.checkpoints.indexOf(event.checkpoint) + 1,
              level.checkpoints.length,
            ),
          );
          break;
        case "stamp":
          audio.play("stamp");
          showBanner(
            `Copper stamp collected. ${attempt.run.collected.size} of ${level.stamps.length} stamps collected.`,
          );
          break;
        case "clear":
          if (
            bossDefeats.some(
              (effect) => elapsed - effect.started < BOSS_DEFEAT_SECONDS,
            )
          ) {
            pendingClear = true;
            clearInputs();
          } else finishRoute();
          break;
      }
    }

    const { run, guard, springUntil, sailUntil, overdriveUntil, time } =
      attempt;
    const springSeconds = Math.ceil(springUntil - time);
    const powerLabels = [
      guard ? "Shield" : "",
      springSeconds > 0 ? `Coil ${springSeconds}s` : "",
      sailUntil > time ? `Sail ${Math.ceil(sailUntil - time)}s` : "",
      overdriveUntil > time
        ? `Overdrive ${Math.ceil(overdriveUntil - time)}s`
        : "",
    ].filter(Boolean);
    const guardian = level.enemies.find(
      (enemy) =>
        bossName(enemy) &&
        !attempt.defeated.has(enemy) &&
        (Math.abs(enemy.x - attempt.player.x) < 270 ||
          attempt.player.x > level.exit.x - 100),
    );
    if (guardian) {
      const remaining =
        bossHealth(guardian) - (attempt.bossHits.get(guardian) ?? 0);
      const phase = bossPhase(guardian, time);
      powerLabels.push(
        `${bossName(guardian)} · ${remaining}/${bossHealth(guardian)} · ${phase === "open" ? "Stomp the crown" : phase === "warning" ? "Prepare" : phase === "recover" ? "Armor closing" : "Charge — jump clear"}`,
      );
    }
    powerStatus.hidden = powerLabels.length === 0;
    setTextIfChanged(powerStatus, powerLabels.join(" · "));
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

  function finishRoute() {
    const run = attempt.run;
    const collected = [...run.collected];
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
    const {
      player,
      run,
      time: encounterTime,
      guard,
      springUntil,
      hitGraceUntil,
      defeated,
      taken,
    } = attempt;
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
      const x =
        shape.x -
        (shape.parallax === 1 ? cameraX : decorCamera * shape.parallax);
      const y = shape.y - viewport.cameraY;
      if (x + shape.w < 0 || x > viewWidth) continue;
      if (shape.kind === "loom") drawDyeLoom(context, shape, x, y);
      else {
        context.fillStyle = shape.color;
        context.fillRect(x, y, shape.w, shape.h);
      }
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
      if (level.id === DYE_STEPS.id) drawDyeDeck(context, platform);
      else drawDeckDetail(context, platform, level);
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
      if (
        checkpoint.x + 16 < cameraX ||
        checkpoint.x - 16 > cameraX + viewWidth
      )
        continue;
      drawRelayLantern(
        context,
        checkpoint,
        run.checkpoint === checkpoint.id,
        prefersReducedMotion.matches ? 0 : encounterTime,
      );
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
      drawExchange(
        context,
        level,
        mode === "clear",
        prefersReducedMotion.matches ? 1 : elapsed - clearAt,
      );
    }
    for (const enemy of level.enemies) {
      if (
        !defeated.has(enemy) &&
        enemy.x + enemy.range + 18 > cameraX &&
        enemy.x - enemy.range - 18 < cameraX + viewWidth
      )
        drawEnemy(
          context,
          enemy,
          encounterTime,
          attempt.bossHits.get(enemy) ?? 0,
        );
    }
    for (const effect of bossDefeats) {
      const age = elapsed - effect.started;
      if (age >= BOSS_DEFEAT_SECONDS) continue;
      const pose = defeatPose(
        age,
        BOSS_DEFEAT_SECONDS,
        prefersReducedMotion.matches,
      );
      const body = enemyBounds(effect.enemy, effect.time);
      const centerX = body.x + body.w / 2;
      const centerY = body.y + body.h / 2;
      context.save();
      context.globalAlpha = pose.opacity;
      context.translate(centerX, centerY + pose.rise);
      context.rotate(pose.rotation);
      context.translate(-centerX, -centerY);
      drawEnemy(context, effect.enemy, effect.time, bossHealth(effect.enemy));
      context.restore();
      context.save();
      context.globalAlpha = pose.opacity;
      context.strokeStyle = "#b5ffe6";
      context.lineWidth = 2;
      const spread = prefersReducedMotion.matches
        ? 12
        : 10 + pose.progress * 34;
      context.beginPath();
      context.arc(centerX, centerY, spread, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = "#ffe0a1";
      for (let spark = 0; spark < 8; spark++) {
        const angle = (spark * Math.PI) / 4;
        context.fillRect(
          centerX + Math.cos(angle) * spread - 1,
          centerY + Math.sin(angle) * spread - 1,
          3,
          3,
        );
      }
      context.restore();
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
    const player = attempt.player;
    const pose = death
      ? defeatPose(
          elapsed - death.started,
          PLAYER_DEFEAT_SECONDS,
          prefersReducedMotion.matches,
        )
      : undefined;
    const x = player.x,
      y =
        Math.min(player.y, viewport.cameraY + viewport.height - 40) +
        (pose?.rise ?? 0);
    const name = death
      ? "hurt"
      : player.grounded
        ? Math.abs(player.vx) > 1
          ? "run"
          : "idle"
        : player.vy < 0
          ? "jump_rise"
          : "fall";
    const animation =
      spriteAnimations.get(name) ?? spriteAnimations.get("idle");
    const rect =
      animation?.frames[
        death
          ? Math.min(
              animation.frames.length - 1,
              Math.floor((elapsed - death.started) * animation.fps),
            )
          : Math.floor(elapsed * animation.fps) % animation.frames.length
      ];
    if (atlas && rect) {
      const destination = getSpriteDestination(
        x + PLAYER.width / 2,
        y + PLAYER.height,
        facingLeft,
      );
      context.save();
      context.globalAlpha = pose?.opacity ?? 1;
      if (facingLeft) {
        context.translate(destination[0] * 2 + destination[2], 0);
        context.scale(-1, 1);
      }
      context.drawImage(atlas, rect.x, rect.y, rect.w, rect.h, ...destination);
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
        attempt.player.x - viewport.width * 0.3854,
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
    const target = death || pendingClear ? cameraX : cameraTarget();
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
      atlas = image;
      const size = { width: image.naturalWidth, height: image.naturalHeight };
      for (const name of ["idle", "run", "jump_rise", "fall", "hurt"]) {
        const animation = getAnimation(map, size, name);
        if (animation) spriteAnimations.set(name, animation);
      }
    })
    .catch(() => {
      live.textContent =
        "Character art did not load. The route can still be played.";
    });
  requestAnimationFrame(frame);
}
