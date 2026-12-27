import { ferryBounds, liftBounds } from "./terrain.ts";
import { WORLDS, worldForRoute } from "./worlds.ts";
import {
  drawCandyMarket,
  drawCandySyrup,
  drawCookieOvens,
  drawMoldmasterArena,
  drawMoldmasterWave,
  drawOvenPit,
  drawSpunSugarTower,
  drawSugarGlassPit,
  drawSyrupCanals,
  drawSyrupCanalPit,
} from "./candy-art.ts";
import {
  drawCanal,
  drawConservatory,
  drawGlassDeck,
  drawTidekeeperWave,
  drawUpdraft,
} from "./glasswater-art.ts";
import {
  drawBeachDeck,
  drawBeachProp,
  drawBeachRaft,
  drawBeachSurf,
  drawSaltwardenArena,
  drawSaltwardenWave,
  drawShoreSurge,
  drawSunsprayCoast,
} from "./beach-art.ts";
import {
  drawJadeCanopy,
  drawJungleDeck,
  drawJungleFloat,
  drawJunglePit,
  drawMud,
  drawStranglerArena,
  drawStranglerWave,
  drawVineColumn,
} from "./jungle-art.ts";
import {
  drawFrostfallRange,
  drawGustChannel,
  drawIcePatch,
  drawPowderZone,
  drawRimeSheet,
  drawRimewardenArena,
  drawSnowDeck,
  drawSnowFloat,
  drawSnowPit,
} from "./snow-art.ts";
import {
  drawBasaltDeck,
  drawBasaltFloat,
  drawBeltRun,
  drawEmberCaldera,
  drawEmberForge,
  drawEmberPit,
  drawGeyserVent,
  drawLavaField,
  drawShockwave,
} from "./ember-art.ts";
import {
  drawDebrisField,
  drawGravityTrail,
  drawGravityZone,
  drawLaserGate,
  drawStarDeck,
  drawStarfall,
  drawStarFloat,
  drawStarPit,
} from "./star-art.ts";
import { drawPowerEquipment } from "./power-art.ts";
import { drawEffect, EFFECT_SECONDS, type Effect } from "./effects.ts";
import {
  defeatPose,
  PLAYER_DEFEAT_SECONDS,
  BOSS_DEFEAT_SECONDS,
} from "./defeat.ts";
import {
  enemyBounds,
  bossHealth,
  bossName,
  bossPhase,
  broodmindWaves,
  emberGuardianWaves,
  emberwrightWaves,
  moldmasterWaves,
  saltwardenWaves,
  snowGuardianWaves,
  rimewardenWaves,
  starGuardianWaves,
  stranglerWaves,
  tidekeeperWave,
  hotelBossWaves,
  circusBossWaves,
  isCircusEnemy,
  isHotelEnemy,
  type Enemy,
  type PowerUp,
} from "./encounters.ts";
import { DYE_STEPS } from "./levels/dye-steps.ts";
import { GameAudio } from "./audio.ts";
import {
  drawHotelBackdrop,
  drawHotelBelt,
  drawHotelDeck,
  drawHotelExit,
  drawHotelLift,
  drawHotelNpc,
} from "./hotel-art.ts";
import { drawHotelEnemy, drawHotelWave } from "./hotel-enemy-art.ts";
import {
  drawCircusBackdrop,
  drawCircusBelt,
  drawCircusDeck,
  drawCircusEnemy,
  drawCircusWave,
} from "./circus-art.ts";
import { drawDyeDeck, drawDyeLoom } from "./dye-art.ts";
import { makeAttempt, stepRun } from "./run.ts";
import {
  drawDeckDetail,
  drawHoist,
  drawShaft,
  drawEnemy,
  drawRelayLantern,
  drawExchange,
  drawPowerUp,
  drawBossSupply,
  drawWorkshopSkyline,
} from "./workshop-art.ts";
import {
  getAnimation,
  getSpriteDestination,
  snapSpriteDestinationToPixels,
  ATLAS_FILE,
  SPRITE_MAP_FILE,
} from "./assets/enrique.ts";
import {
  PLAYER,
  hotelClueInRange,
  hotelExitRevealed,
  stepPlayer,
  validateLevel,
  type Level,
} from "./model.ts";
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
import {
  galleryEntriesForProgress,
  type GalleryEntryState,
} from "./gallery.ts";
import {
  fitGalleryPreview,
  GALLERY_DETAIL_PREVIEW_HEIGHT,
  GALLERY_DETAIL_PREVIEW_SCALE,
  GALLERY_DETAIL_PREVIEW_WIDTH,
  GALLERY_PREVIEW_ART_BLEED,
  GALLERY_PREVIEW_HEIGHT,
  GALLERY_PREVIEW_LOGICAL_HEIGHT,
  GALLERY_PREVIEW_LOGICAL_WIDTH,
  GALLERY_PREVIEW_SCALE,
  GALLERY_PREVIEW_WIDTH,
} from "./gallery-preview.ts";
import { cameraHeight, getViewport } from "./viewport.ts";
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
type Mode = "menu" | "gallery" | "playing" | "paused" | "clear";

export function startGame() {
  const canvas = $("#game-canvas") as HTMLCanvasElement;
  const playfield = $("#playfield");
  const context = canvas.getContext("2d")!;
  const screens = {
    menu: $("#screen-menu"),
    gallery: $("#screen-gallery"),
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
  const galleryButton = $("#gallery-button") as HTMLButtonElement;
  const galleryUnlockedCount = $("#gallery-unlocked-count");
  const galleryCloseButton = $("#gallery-close") as HTMLButtonElement;
  const galleryGrid = $("#gallery-grid");
  const galleryDetail = $("#gallery-detail");
  const galleryDetailBack = $("#gallery-detail-back") as HTMLButtonElement;
  const galleryDetailArt = $(".gallery-detail-art") as HTMLCanvasElement;
  const galleryDetailArtWrap = $("#gallery-detail-art-wrap");
  const galleryDetailTitle = $("#gallery-detail-title");
  const galleryDetailOrigin = $("#gallery-detail-origin");
  const galleryDetailDescription = $("#gallery-detail-description");
  const galleryDetailStory = $("#gallery-detail-story");
  const galleryZoomOut = $("#gallery-zoom-out") as HTMLButtonElement;
  const galleryZoomIn = $("#gallery-zoom-in") as HTMLButtonElement;
  const galleryZoomReset = $("#gallery-zoom-reset") as HTMLButtonElement;
  const galleryZoomLevel = $("#gallery-zoom-level");
  const galleryProgressLabel = $("#gallery-progress");
  const galleryPageLabel = $("#gallery-page-status");
  const galleryPreviousButton = $("#gallery-previous") as HTMLButtonElement;
  const galleryNextButton = $("#gallery-next") as HTMLButtonElement;
  const galleryFilterButtons = $(
    "#gallery-filters",
  ).querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const routeMap = $("#route-map");
  const worldNav = document.createElement("div");
  worldNav.className = "world-nav";
  worldNav.setAttribute("role", "group");
  worldNav.setAttribute("aria-label", "World map regions");
  routeMap.before(worldNav);
  const worldNote = document.createElement("p");
  worldNote.className = "world-note";
  routeMap.after(worldNote);
  const mapTitle = $("#map-title");
  function showWorld(id: string) {
    for (const node of routeMap.querySelectorAll<HTMLButtonElement>("button"))
      node.hidden = worldForRoute(node.value)?.id !== id;
    const worldIndex = WORLDS.findIndex((world) => world.id === id);
    const activeWorld = WORLDS[worldIndex];
    mapTitle.textContent = activeWorld
      ? `World ${worldIndex + 1} · ${activeWorld.title}`
      : "Campaign map";
    for (const button of worldNav.querySelectorAll<HTMLButtonElement>("button"))
      button.setAttribute("aria-pressed", String(button.value === id));
    worldNote.textContent =
      id === "glasswater"
        ? "2-1 Lantern Landing · World 2 · Clear each route to unlock the next. The Tidekeeper waits in the reservoir."
        : id === "candy-world"
          ? "World 3 · Candy World · Syrup Canals opens Spun Sugar Tower. The Moldmaster guards the finale."
          : id === "sunspray-coast"
            ? "World 4 · Sunspray Coast · Ride the tide planks and read the surge. The Saltwarden keeps the lamp."
            : id === "jade-canopy"
              ? "World 5 · Jade Canopy · Mud drags, vines climb. The Strangler holds the last relay."
              : id === "frostfall-range"
                ? "World 6 · Frostfall Range · Ice carries, powder lifts, the blizzard only lets you jump in the lull. The Rimewarden holds the summit bell."
                : id === "ember-caldera"
                  ? "World 7 · Ember Caldera · Lava rises on a timer, belts push the floor, geysers launch you. The Emberwright holds the anvil."
                  : id === "starfall-expanse"
                    ? "World 8 · Starfall Expanse · Low gravity bends jumps, lasers cycle and meteor shadows warn of impact. The Broodmind holds the signal."
                    : id === "nightbell-hotel"
                      ? "World 9 · The Nightbell Hotel · Speak with staff and guests to reveal each unmarked exit. The Night Manager keeps the thirteenth floor."
                      : id === "lanternwheel-circus"
                        ? "World 10 · The Lanternwheel Circus · Read the pennants, ride the counterweights, and follow the warm drafts. The Keeper waits on dry ground."
                        : "World 1 · Five routes. Storm Crown guards the crossing to Glasswater.";
    routeMap.dataset.world = id;
    startButton.disabled = worldForRoute(level.id)?.id !== id;
  }
  for (const [index, world] of WORLDS.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.value = world.id;
    // The world selector uses compact numbered chips: the chip carries the
    // number and the active world's title sits in the map header.
    button.textContent = String(index + 1);
    button.setAttribute("aria-label", `World ${index + 1} · ${world.title}`);
    button.title = `World ${index + 1} · ${world.title}`;
    button.addEventListener("click", () => {
      const playable = LEVELS.find(
        (route) =>
          worldForRoute(route.id)?.id === world.id && canStartRoute(route),
      );
      if (playable) selectRoute(playable.id);
      else showWorld(world.id);
    });
    worldNav.append(button);
  }
  let level: Level = DYE_STEPS;
  let progress = (() => {
    try {
      return readProgress(localStorage).progress;
    } catch {
      return { version: 1 as const, cleared: [], bankedStamps: [] };
    }
  })();
  let galleryCategory: "all" | GalleryEntryState["category"] = "all";
  let galleryPage = 0;
  const galleryPageSize = 6;
  let galleryReturnCard: HTMLButtonElement | null = null;
  let galleryZoom = 1;
  const galleryZoomMin = 1;
  const galleryZoomMax = 2.5;
  const galleryZoomStep = 0.25;
  const galleryListParts = [
    $("#gallery-filters"),
    galleryGrid,
    $(".gallery-paging"),
  ];
  const canStartRoute = (route: Level) =>
    import.meta.env.DEV || isLevelUnlocked(route.id, progress.cleared);
  const status = $("#hud-status");
  const stampStatus = $("#stamp-status");
  const powerStatus = $("#power-status");
  const bossStatus = $("#boss-status");
  const bossLabel = $("#boss-label");
  const bossMeter = $("#boss-health") as HTMLMeterElement;
  const touchControls = $(".touch-controls");
  const attackButton = touchControls.querySelector<HTMLButtonElement>(
    '[data-action="attack"]',
  )!;
  const actionButtons =
    touchControls.querySelectorAll<HTMLButtonElement>("[data-action]");
  const talkButton = touchControls.querySelector<HTMLButtonElement>(
    '[data-action="talk"]',
  )!;
  const hotelDialog = $("#hotel-dialog") as HTMLDialogElement;
  const hotelSpeaker = $("#hotel-speaker");
  const hotelClueText = $("#hotel-clue-text");
  const hotelContinue = $("#hotel-continue") as HTMLButtonElement;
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
  let cameraY = 0;
  let cameraTopInset = 110;
  const effects: Effect[] = [];
  let landedAt = -1;
  let bossHitAt = -Infinity;

  let launchAt: number | undefined;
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
    effects.length = 0;
    landedAt = -1;
    bossHitAt = -Infinity;

    launchAt = undefined;
    bossStatus.hidden = true;
  };
  let facingLeft = false;
  let playerAnimation = "idle";
  let playerAnimationAt = 0;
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
  const coarsePointer = matchMedia("(any-pointer: coarse)");
  const syncGalleryCount = () => {
    const entries = galleryEntriesForProgress(
      progress.cleared,
      import.meta.env.DEV,
    );
    const unlockedCount = entries.filter((entry) => entry.unlocked).length;
    galleryUnlockedCount.textContent = `${unlockedCount}/${entries.length}`;
  };
  const updateRouteMenu = () => {
    for (const button of routeMap.querySelectorAll<HTMLButtonElement>(
      "button",
    )) {
      const id = button.value;
      const cleared = progress.cleared.includes(id);
      const prerequisite = getUnlockPrerequisite(id);
      const route = LEVELS.find((route) => route.id === id);
      const playable = Boolean(route);
      const unlocked = route !== undefined && canStartRoute(route);
      const isCleared = cleared && playable;
      button.disabled = !unlocked;
      button.setAttribute("aria-pressed", String(id === level.id));
      button.dataset.state = isCleared
        ? "cleared"
        : unlocked
          ? "open"
          : "locked";
      const stamps =
        route?.stamps.filter((stamp) =>
          progress.bankedStamps.includes(stamp.id),
        ).length ?? 0;
      button.querySelector(".map-state")!.textContent = isCleared
        ? `Cleared · ◇ ${stamps}/3`
        : unlocked
          ? "Open"
          : "Locked";
      const world = WORLDS.find((item) =>
        (item.routes as readonly string[]).includes(id),
      );
      const slot =
        (world?.routes as readonly string[] | undefined)?.indexOf(id) ?? -1;
      const lockTitle =
        prerequisite?.title ?? world?.titles[slot - 1] ?? "the previous route";
      button.title = unlocked ? "" : `Clear ${lockTitle} first`;
    }
    syncGalleryCount();
  };
  const selectRoute = (levelId: string) => {
    const selected = LEVELS.find((item) => item.id === levelId);
    if (!selected || !canStartRoute(selected)) return;
    resetDefeats();
    level = selected;
    showWorld(worldForRoute(level.id)?.id ?? "workshop");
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
  const renderGalleryPreview = (
    preview: HTMLCanvasElement,
    entry: GalleryEntryState,
    pixelScale = GALLERY_PREVIEW_SCALE,
  ) => {
    const context = preview.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, preview.width, preview.height);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.scale(pixelScale, pixelScale);

    if (entry.category === "enemy") {
      const enemy: Enemy = {
        kind: entry.kind as Enemy["kind"],
        x: 0,
        y: 0,
        range: 0,
      };
      const previewTime = 1.1;
      const bounds = enemyBounds(enemy, previewTime);
      const { scale, offsetX, offsetY } = fitGalleryPreview(
        bounds,
        GALLERY_PREVIEW_ART_BLEED,
      );
      context.save();
      context.translate(offsetX, offsetY);
      context.scale(scale, scale);
      if (isCircusEnemy(enemy))
        drawCircusEnemy(context, enemy, bounds, previewTime, 0);
      else drawEnemy(context, enemy, previewTime, 0, true);
      context.restore();
      return;
    }

    if (entry.category === "power-up") {
      const { scale, offsetX, offsetY } = fitGalleryPreview({
        x: -10,
        y: -10,
        w: 20,
        h: 20,
      });
      context.save();
      context.translate(offsetX, offsetY);
      context.scale(scale, scale);
      drawPowerUp(
        context,
        {
          kind: entry.kind as PowerUp["kind"],
          x: 0,
          y: 0,
        },
        0,
      );
      context.restore();
      return;
    }

    const idle = spriteAnimations.get("idle")?.frames[0];
    if (atlas && idle) {
      const { scale, offsetX, offsetY } = fitGalleryPreview({
        x: 0,
        y: 0,
        w: idle.w,
        h: idle.h,
      });
      const width = idle.w * scale;
      const height = idle.h * scale;
      context.drawImage(
        atlas,
        idle.x,
        idle.y,
        idle.w,
        idle.h,
        offsetX,
        offsetY,
        width,
        height,
      );
    } else {
      context.fillStyle = "#f2cf8a";
      context.font = "900 40px sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(
        "E",
        GALLERY_PREVIEW_LOGICAL_WIDTH / 2,
        GALLERY_PREVIEW_LOGICAL_HEIGHT / 2,
      );
    }
  };
  const updateGalleryZoom = () => {
    const aspectRatio =
      GALLERY_PREVIEW_LOGICAL_WIDTH / GALLERY_PREVIEW_LOGICAL_HEIGHT;
    const availableWidth = Math.max(1, galleryDetailArtWrap.clientWidth);
    const availableHeight = Math.max(1, galleryDetailArtWrap.clientHeight);
    const baseWidth = Math.min(
      GALLERY_PREVIEW_WIDTH,
      availableWidth,
      availableHeight * aspectRatio,
    );
    const baseHeight = baseWidth / aspectRatio;
    galleryDetailArt.style.width = `${Math.round(baseWidth * galleryZoom)}px`;
    galleryDetailArt.style.height = `${Math.round(baseHeight * galleryZoom)}px`;
    galleryZoomLevel.textContent = `${Math.round(galleryZoom * 100)}%`;
    galleryZoomOut.disabled = galleryZoom <= galleryZoomMin;
    galleryZoomIn.disabled = galleryZoom >= galleryZoomMax;
    galleryZoomReset.disabled = galleryZoom === galleryZoomMin;
  };
  const closeGalleryDetail = (restoreFocus = true) => {
    galleryDetail.hidden = true;
    for (const part of galleryListParts) part.hidden = false;
    const returnCard = galleryReturnCard;
    galleryReturnCard = null;
    if (restoreFocus) returnCard?.focus({ preventScroll: true });
  };
  const openGalleryDetail = (
    entry: GalleryEntryState,
    card: HTMLButtonElement,
  ) => {
    galleryReturnCard = card;
    for (const part of galleryListParts) part.hidden = true;
    galleryDetail.hidden = false;
    galleryDetail.dataset.unlocked = String(entry.unlocked);
    galleryDetailArt.width = GALLERY_DETAIL_PREVIEW_WIDTH;
    galleryDetailArt.height = GALLERY_DETAIL_PREVIEW_HEIGHT;
    galleryDetailArt.setAttribute("role", "img");
    galleryDetailArt.setAttribute(
      "aria-label",
      entry.unlocked
        ? `${entry.title} illustration`
        : "Undiscovered field guide illustration",
    );
    renderGalleryPreview(galleryDetailArt, entry, GALLERY_DETAIL_PREVIEW_SCALE);
    galleryDetailTitle.textContent = entry.unlocked
      ? entry.title
      : "Undiscovered";
    galleryDetailOrigin.textContent = entry.unlocked
      ? `${entry.unlockRouteTitle} · ${entry.category === "character" ? "Hero" : entry.category === "enemy" ? (entry.description === "Campaign guardian." ? "Guardian" : "Enemy") : "Power-up"}`
      : "A silhouette from a locked route.";
    galleryDetailDescription.textContent = entry.unlocked
      ? entry.description
      : "Keep clearing routes to complete the field guide.";
    galleryDetailStory.textContent = entry.unlocked ? entry.story : "";
    galleryDetailStory.hidden = !entry.unlocked;
    galleryZoom = galleryZoomMin;
    updateGalleryZoom();
    galleryDetailArtWrap.scrollTo({ left: 0, top: 0, behavior: "auto" });
    galleryDetailBack.focus({ preventScroll: true });
  };
  galleryDetailBack.addEventListener("click", () => closeGalleryDetail());
  galleryZoomIn.addEventListener("click", () => {
    galleryZoom = Math.min(galleryZoomMax, galleryZoom + galleryZoomStep);
    updateGalleryZoom();
  });
  galleryZoomOut.addEventListener("click", () => {
    galleryZoom = Math.max(galleryZoomMin, galleryZoom - galleryZoomStep);
    updateGalleryZoom();
  });
  galleryZoomReset.addEventListener("click", () => {
    galleryZoom = galleryZoomMin;
    updateGalleryZoom();
    galleryDetailArtWrap.scrollTo({ left: 0, top: 0, behavior: "auto" });
  });
  const renderGallery = () => {
    const entries = galleryEntriesForProgress(
      progress.cleared,
      import.meta.env.DEV,
    );
    const unlockedCount = entries.filter((entry) => entry.unlocked).length;
    galleryUnlockedCount.textContent = `${unlockedCount}/${entries.length}`;
    galleryProgressLabel.textContent = `${unlockedCount} of ${entries.length} found`;
    const filtered = entries.filter(
      (entry) =>
        galleryCategory === "all" || entry.category === galleryCategory,
    );
    const pageCount = Math.max(1, Math.ceil(filtered.length / galleryPageSize));
    galleryPage = Math.min(galleryPage, pageCount - 1);
    const first = galleryPage * galleryPageSize;
    galleryGrid.replaceChildren();

    for (const entry of filtered.slice(first, first + galleryPageSize)) {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.dataset.entryId = entry.id;
      card.dataset.unlocked = String(entry.unlocked);
      card.setAttribute("role", "listitem");

      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.className = "gallery-card-open";
      openButton.setAttribute(
        "aria-label",
        entry.unlocked ? `View ${entry.title}` : "View undiscovered silhouette",
      );
      openButton.addEventListener("click", () =>
        openGalleryDetail(entry, openButton),
      );

      const previewFrame = document.createElement("div");
      previewFrame.className = "gallery-preview";
      const preview = document.createElement("canvas");
      preview.className = "gallery-art";
      preview.width = GALLERY_PREVIEW_WIDTH;
      preview.height = GALLERY_PREVIEW_HEIGHT;
      preview.setAttribute("aria-hidden", "true");
      renderGalleryPreview(preview, entry);
      previewFrame.append(preview);
      if (!entry.unlocked) {
        const lock = document.createElement("span");
        lock.className = "gallery-lock";
        lock.setAttribute("aria-hidden", "true");
        lock.textContent = "?";
        previewFrame.append(lock);
      }

      const title = document.createElement("h3");
      title.textContent = entry.unlocked ? entry.title : "Undiscovered";
      const categoryLabel =
        entry.category === "character"
          ? "Hero"
          : entry.category === "enemy"
            ? entry.description === "Campaign guardian."
              ? "Guardian"
              : "Enemy"
            : "Power-up";
      const origin = document.createElement("p");
      origin.className = "gallery-origin";
      origin.textContent = entry.unlocked
        ? `${categoryLabel} · ${entry.unlockRouteTitle}`
        : `Unlocks with ${entry.unlockRouteTitle}`;
      const description = document.createElement("p");
      description.className = "gallery-description";
      description.textContent = entry.unlocked
        ? entry.description
        : "Keep clearing routes to complete the field guide.";

      openButton.append(previewFrame, title, origin, description);
      card.append(openButton);
      galleryGrid.append(card);
    }

    galleryPageLabel.textContent = `Page ${galleryPage + 1} of ${pageCount}`;
    galleryPreviousButton.disabled = galleryPage === 0;
    galleryNextButton.disabled = galleryPage + 1 >= pageCount;
    for (const button of galleryFilterButtons)
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.galleryFilter === galleryCategory),
      );
  };
  for (const button of galleryFilterButtons) {
    button.addEventListener("click", () => {
      galleryCategory = button.dataset.galleryFilter as
        "all" | GalleryEntryState["category"];
      galleryPage = 0;
      renderGallery();
    });
  }
  galleryPreviousButton.addEventListener("click", () => {
    galleryPage = Math.max(0, galleryPage - 1);
    renderGallery();
  });
  galleryNextButton.addEventListener("click", () => {
    galleryPage += 1;
    renderGallery();
  });

  for (const world of WORLDS) {
    world.routes.forEach((routeId, slot) => {
      const button = document.createElement("button");
      button.type = "button";
      button.value = routeId;
      button.className = "map-node";
      const mapStep = slot + 1;
      button.dataset.mapStep = String(mapStep);
      const marker = document.createElement("span");
      marker.className = "map-marker";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = String(mapStep);
      const name = document.createElement("span");
      name.className = "map-name";
      name.textContent = world.titles[slot]!;
      const state = document.createElement("span");
      state.className = "map-state";
      button.append(marker, name, state);
      button.addEventListener("click", () => selectRoute(routeId));
      routeMap.append(button);
    });
  }
  selectRoute(
    LEVELS.find(
      (route) => !progress.cleared.includes(route.id) && canStartRoute(route),
    )?.id ?? level.id,
  );
  renderGallery();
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
    if (next === "clear") {
      clearAt = elapsed;
      attempt.player = { ...attempt.player, vx: 0, vy: 0 };
    }
    screens.menu.hidden = next !== "menu";
    screens.gallery.hidden = next !== "gallery";
    screens.pause.hidden = next !== "paused";
    screens.clear.hidden = next !== "clear";
    $(".game-heading").inert = next === "gallery";
    galleryButton.setAttribute("aria-expanded", String(next === "gallery"));
    hud.hidden = next !== "playing";
    touchControls.inert = next !== "playing" || Boolean(death) || pendingClear;
    gameColumn.dataset.mode = next;
    gameColumn.dataset.transition = String(Boolean(death) || pendingClear);
    audio.setPlaying(next === "playing");
    if (next === "playing") audio.unlock();
    if (next !== "playing") clearInputs();
    if (next === "playing") playfield.focus({ preventScroll: true });
    if (next === "gallery") galleryCloseButton.focus({ preventScroll: true });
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
  let hotelFocusReturn: HTMLElement | null = null;
  const openHotelConversation = (
    clue: NonNullable<Level["hotel"]>["clues"][number],
  ) => {
    hotelFocusReturn =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : playfield;
    hotelSpeaker.textContent = clue.name;
    hotelClueText.textContent = clue.text;
    setMode("paused");
    screens.pause.hidden = true;
    hotelDialog.showModal();
    hotelContinue.focus({ preventScroll: true });
  };
  hotelContinue.addEventListener("click", () => hotelDialog.close());
  hotelDialog.addEventListener("close", () => {
    setMode("playing");
    const target = hotelFocusReturn;
    hotelFocusReturn = null;
    if (
      target?.isConnected &&
      !target.closest("[hidden]") &&
      !target.closest("[inert]")
    )
      target.focus({ preventScroll: true });
    else playfield.focus({ preventScroll: true });
  });
  const closeGallery = () => {
    closeGalleryDetail(false);
    setMode("menu");
    document.title = `Super Enrique World — ${level.title}`;
    galleryButton.focus({ preventScroll: true });
    live.textContent = "Returned to the campaign map.";
  };
  const resetRoute = () => {
    resetDefeats();
    clearInputs();
    powerStatus.hidden = true;
    audio.selectTrack(LEVELS.indexOf(level));
    attempt = makeAttempt(level);
    cameraX = 0;
    cameraY = cameraHeight(viewport, attempt.player.y, cameraTopInset);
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
  const showBanner = (message: string, visual = true) => {
    live.textContent = message;
    if (!visual || coarsePointer.matches) {
      bannerUntil = elapsed;
      gameMessage.hidden = true;
      return;
    }
    gameMessage.textContent = message;
    bannerUntil = elapsed + (coarsePointer.matches ? 1.5 : 2.3);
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
  galleryButton.addEventListener("click", () => {
    galleryCategory = "all";
    galleryPage = 0;
    renderGallery();
    document.title = "Super Enrique World — Field guide";
    live.textContent =
      "Field guide. Browse discovered characters, enemies, and power-ups.";
    setMode("gallery");
  });
  galleryCloseButton.addEventListener("click", closeGallery);
  $("#resume-button").addEventListener("click", () => setMode("playing"));
  $("#restart-button").addEventListener("click", resetRoute);
  $("#again-button").addEventListener("click", resetRoute);
  const leaveRoute = () => {
    selectRoute(level.id);
    clearInputs();
    setMode("menu");
    routeMap.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
  };
  $("#choose-route-button").addEventListener("click", leaveRoute);
  $("#leave-route-button").addEventListener("click", leaveRoute);
  $("#next-button").addEventListener("click", () => {
    const next = getNextLevel(level.id);
    if (next && canStartRoute(next)) {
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
      if (mode !== "playing" || death || pendingClear || event.button !== 0)
        return;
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
    if (hotelDialog.open) return;
    if (key === "tab" && mode === "gallery") {
      const focusable = Array.from(
        screens.gallery.querySelectorAll<HTMLButtonElement>(
          "button:not(:disabled)",
        ),
      ).filter(
        (button) =>
          button.getClientRects().length > 0 && !button.closest("[inert]"),
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      const active = document.activeElement;
      const outsideDialog = !active || !screens.gallery.contains(active);
      // This in-frame custom modal needs a Tab boundary because it is not a native <dialog>.
      if (event.shiftKey && (active === first || outsideDialog) && last) {
        event.preventDefault();
        last.focus();
        return;
      }
      if (!event.shiftKey && (active === last || outsideDialog) && first) {
        event.preventDefault();
        first.focus();
        return;
      }
    }
    if (key === "escape" && getFullscreenElement(document) === gameColumn)
      return;
    if (key === "escape" && expandedView && !event.repeat) {
      event.preventDefault();
      setExpandedView(false);
      live.textContent = "Returned to the full page.";
      return;
    }
    if (
      key === "escape" &&
      mode === "gallery" &&
      !galleryDetail.hidden &&
      !event.repeat
    ) {
      event.preventDefault();
      closeGalleryDetail();
      return;
    }
    if (key === "escape" && mode === "gallery" && !event.repeat) {
      event.preventDefault();
      closeGallery();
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
    if (mode !== "playing" || death || pendingClear) return;
    if (
      [
        "arrowleft",
        "arrowright",
        " ",
        "z",
        "a",
        "d",
        "x",
        "e",
        "escape",
        "p",
      ].includes(key)
    )
      event.preventDefault();
    if (event.repeat) return;
    if (key === "arrowleft" || key === "a")
      controls.setKeyboard("left", true, key);
    if (key === "arrowright" || key === "d")
      controls.setKeyboard("right", true, key);
    if (key === " " || key === "z") controls.setKeyboard("jump", true, key);
    if (key === "x") controls.setKeyboard("attack", true, key);
    if (key === "e" && level.hotel) controls.setKeyboard("talk", true, key);
  });
  window.addEventListener("keyup", (event) => {
    const key = event.key.toLowerCase();
    if (key === "arrowleft" || key === "a")
      controls.setKeyboard("left", false, key);
    if (key === "arrowright" || key === "d")
      controls.setKeyboard("right", false, key);
    if (key === " " || key === "z") controls.setKeyboard("jump", false, key);
    if (key === "x") controls.setKeyboard("attack", false, key);
    if (key === "e") controls.setKeyboard("talk", false, key);
  });
  window.addEventListener("blur", () => {
    clearInputs();
    if (mode === "playing") setMode("paused");
  });
  window.addEventListener("pagehide", () => {
    if (mode === "playing") setMode("paused");
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && mode === "playing") setMode("paused");
  });
  window.addEventListener("resize", resize);
  window.addEventListener("resize", () => {
    if (!galleryDetail.hidden) updateGalleryZoom();
  });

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
    context.imageSmoothingQuality = "high";
    viewport = nextViewport;
    const canvasRect = canvas.getBoundingClientRect();
    const hudRect = hud.getBoundingClientRect();
    cameraTopInset = Math.max(92, hudRect.bottom - canvasRect.top + 12);
    cameraX = cameraTarget();
    cameraY = cameraHeight(viewport, attempt.player.y, cameraTopInset);
  }
  function measureHud() {
    const bottom = hud.hidden
      ? 0
      : hud.getBoundingClientRect().bottom - canvas.getBoundingClientRect().top;
    cameraTopInset = Math.max(92, bottom + 12);
    gameColumn.style.setProperty(
      "--hud-bottom",
      `${Math.max(112, bottom + 8)}px`,
    );
  }
  if (typeof ResizeObserver !== "undefined") {
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const hudObserver = new ResizeObserver(measureHud);
    hudObserver.observe(hud);
  }
  resize();
  measureHud();

  function emitEffect(
    kind: Effect["kind"],
    x: number,
    y: number,
    toX?: number,
    toY?: number,
  ) {
    effects.push({ kind, x, y, toX, toY, started: elapsed });
  }

  function update(dt: number) {
    if (mode === "paused") return;
    elapsed += dt;
    gameColumn.dataset.transition = String(Boolean(death) || pendingClear);
    while (effects[0] && elapsed - effects[0].started > EFFECT_SECONDS)
      effects.shift();
    while (
      bossDefeats[0] &&
      elapsed - bossDefeats[0].started > BOSS_DEFEAT_SECONDS
    )
      bossDefeats.shift();
    if (mode !== "playing") return;
    if (death) {
      clearInputs();
      if (elapsed - death.started >= PLAYER_DEFEAT_SECONDS) {
        attempt = death.retry;
        death = undefined;
        touchControls.inert = false;
        audio.setPlaying(true);
        effects.length = 0;
        cameraX = cameraTarget();
        cameraY = cameraHeight(viewport, attempt.player.y, cameraTopInset);
        updateHud();
        showBanner(
          `Back at ${attempt.run.checkpoint === "entrance" ? "the entrance" : "your lantern"}. Loose stamps reset.`,
        );
      }
      return;
    }
    if (pendingClear) {
      clearInputs();
      attempt.player = stepPlayer(
        attempt.player,
        { left: false, right: false, jump: false },
        dt,
        level,
      );
      if (
        (launchAt === undefined || elapsed - launchAt >= 0.85) &&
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
      const action = button.dataset.action;
      button.classList.toggle(
        "held",
        action === "talk"
          ? input.talkPressed
          : action === "attack"
            ? input.attackPressed
            : action === "jump"
              ? input.jump
              : action === "left"
                ? input.left
                : input.right,
      );
    }
    const previous = attempt;
    const result = stepRun(attempt, level, input, dt);
    if (result.events.some((event) => event.kind === "retry")) {
      death = { started: elapsed, retry: result.attempt };
      clearInputs();
      touchControls.inert = true;
      bossStatus.hidden = true;
      attackButton.hidden = true;
      audio.setPlaying(false);
      audio.play("hit");
      showBanner("Signal interrupted. Returning to your lantern.", false);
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
    const conversation = result.events.find(
      (event) => event.kind === "clue" || event.kind === "conversation",
    );
    if (conversation?.kind === "clue" || conversation?.kind === "conversation")
      openHotelConversation(conversation.clue);
    if (
      !previous.player.grounded &&
      attempt.player.grounded &&
      previous.player.vy > 60
    ) {
      landedAt = elapsed;
      emitEffect(
        "landing",
        attempt.player.x + PLAYER.width / 2,
        attempt.player.y + PLAYER.height,
      );
    }
    for (const enemy of attempt.defeated) {
      if (!previous.defeated.has(enemy) && !bossName(enemy)) {
        const body = enemyBounds(enemy, attempt.time);
        emitEffect("stomp", body.x + body.w / 2, body.y + body.h / 2);
      }
    }
    if (attempt.player.vx !== 0) facingLeft = attempt.player.vx < 0;

    for (const event of result.events) {
      switch (event.kind) {
        case "jump":
        case "stomp":
          audio.play(event.kind);
          break;
        case "bounce":
          audio.play("jump");
          live.textContent =
            "Gummy bounce! Keep steering toward the marked landing.";
          break;
        case "retry":
          break;
        case "power":
          emitEffect("power", attempt.player.x + 7, attempt.player.y + 8);
          audio.play("power");
          showBanner(
            {
              guard: "Relay shield ready",
              spring: "Spring coil · Higher jumps",
              sail: "Silk sail · Hold jump to glide",
              overdrive: "Overdrive · Enemy hits blocked",
            }[event.power],
            false,
          );
          break;
        case "boss": {
          bossHitAt = elapsed;
          emitEffect(
            "stomp",
            attempt.player.x + 7,
            attempt.player.y + PLAYER.height,
          );
          const starCue =
            event.name === "The Bell Captain"
              ? "bell-captain"
              : event.name === "The Night Porter"
                ? "night-porter"
                : event.name === "The Night Manager"
                  ? "night-manager"
                  : event.name === "Sentinel Drone"
                    ? "sentinel-drone"
                    : event.name === "Hive Guardian"
                      ? "hive-guardian"
                      : event.name === "The Broodmind"
                        ? "broodmind"
                        : "stomp";
          audio.play(event.remaining ? starCue : "relay");
          showBanner(
            event.remaining
              ? `${event.name} · ${event.remaining} hits left`
              : `${event.name} defeated`,
            false,
          );
          break;
        }
        case "boss-shot":
          emitEffect("pulse", event.x, event.y, event.toX, event.toY);
          break;
        case "boss-supply":
          if (event.state === "spawned") {
            live.textContent = "A relay cache has appeared near the guardian.";
          } else {
            emitEffect("power", event.supply.x, event.supply.y);
            audio.play("power");
            live.textContent =
              event.supply.kind === "shield"
                ? "Relay shield acquired. It absorbs one hit."
                : `Pulse charge acquired. ${attempt.pulseCharges} shots ready.`;
          }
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
            false,
          );
          break;
        case "shield-hit":
          emitEffect("shield", attempt.player.x + 7, attempt.player.y + 8);
          audio.play("hit");
          showBanner("Relay shield absorbed the hit", false);
          break;
        case "relay":
          emitEffect("relay", event.checkpoint.x, event.checkpoint.y - 30);
          audio.play("relay");
          showBanner(
            checkpointAnnouncement(
              level.checkpoints.indexOf(event.checkpoint) + 1,
              level.checkpoints.length,
            ),
            false,
          );
          break;
        case "stamp":
          emitEffect("stamp", attempt.player.x + 7, attempt.player.y);
          audio.play("stamp");
          showBanner(
            `Copper stamp collected. ${attempt.run.collected.size} of ${level.stamps.length} stamps collected.`,
            false,
          );
          break;
        case "clear":
          pendingClear = true;
          launchAt = elapsed;
          touchControls.inert = true;
          clearInputs();
          break;
      }
    }

    updateHud();
  }

  function updateHud() {
    const { run, guard, springUntil, sailUntil, overdriveUntil, time } =
      attempt;
    const springSeconds = Math.ceil(springUntil - time);
    const powerLabels = [
      guard ? "Shield" : "",
      attempt.pulseCharges > 0 ? `Pulse ×${attempt.pulseCharges}` : "",
      springSeconds > 0 ? `Coil ${springSeconds}s` : "",
      sailUntil > time ? `Sail ${Math.ceil(sailUntil - time)}s` : "",
      overdriveUntil > time
        ? `Overdrive ${Math.ceil(overdriveUntil - time)}s`
        : "",
    ].filter(Boolean);
    const guardian = level.enemies.find((enemy) => {
      if (!bossName(enemy) || attempt.defeated.has(enemy)) return false;
      const bounds = enemyBounds(enemy, time);
      const center = bounds.x + bounds.w / 2;
      return (
        Math.abs(center - attempt.player.x) < 270 ||
        attempt.player.x > level.exit.x - 100
      );
    });
    const nearbyHotelClue = level.hotel?.clues
      .filter((clue) => hotelClueInRange(clue, attempt.player))
      .sort(
        (first, second) =>
          Math.hypot(
            attempt.player.x + PLAYER.width / 2 - first.x,
            attempt.player.y + PLAYER.height / 2 - first.y,
          ) -
          Math.hypot(
            attempt.player.x + PLAYER.width / 2 - second.x,
            attempt.player.y + PLAYER.height / 2 - second.y,
          ),
      )[0];
    talkButton.hidden =
      !nearbyHotelClue || mode !== "playing" || Boolean(death);
    if (nearbyHotelClue)
      talkButton.setAttribute("aria-label", `Talk to ${nearbyHotelClue.name}`);
    const bossWasHidden = bossStatus.hidden;
    const powerWasHidden = powerStatus.hidden;
    bossStatus.hidden = !guardian || Boolean(death);
    if (guardian) {
      const bossHits = attempt.bossHits.get(guardian) ?? 0;
      const remaining = bossHealth(guardian) - bossHits;
      const phase = bossPhase(guardian, time, bossHits);
      const cue =
        phase === "open"
          ? "Crown open"
          : phase === "warning"
            ? "Prepare"
            : phase === "recover"
              ? "Armor closing"
              : "Charge — jump clear";
      setTextIfChanged(
        bossLabel,
        `${bossName(guardian)} · ${remaining}/${bossHealth(guardian)} · ${cue}`,
      );
      bossMeter.max = bossHealth(guardian);
      bossMeter.value = remaining;
      bossMeter.setAttribute("aria-label", `${bossName(guardian)} health`);
      bossStatus.dataset.phase = phase;
    }
    powerStatus.hidden = powerLabels.length === 0;
    setTextIfChanged(powerStatus, powerLabels.join(" · "));
    attackButton.hidden =
      !guardian || attempt.pulseCharges === 0 || Boolean(death);
    if (attempt.pulseCharges > 0) {
      attackButton.textContent = `FIRE ${attempt.pulseCharges}`;
      attackButton.setAttribute(
        "aria-label",
        `Fire pulse weapon, ${attempt.pulseCharges} charges remaining`,
      );
    }
    if (
      bossWasHidden !== bossStatus.hidden ||
      powerWasHidden !== powerStatus.hidden
    ) {
      measureHud();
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
      `${routeClearSummary(level.title, saved.available ? (nextLevel?.title ?? null) : null, routeBankedCount, level.stamps.length, saved.available, worldForRoute(level.id)?.routes.at(-1) !== level.id)} ${run.deaths} ${run.deaths === 1 ? "retry" : "retries"}.`;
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
    const world = worldForRoute(level.id)?.id;
    const garden = world === "glasswater";
    const candy = world === "candy-world";
    const beach = world === "sunspray-coast";
    const jungle = world === "jade-canopy";
    const snow = world === "frostfall-range";
    const ember = world === "ember-caldera";
    const star = world === "starfall-expanse";
    const hotel = world === "nightbell-hotel";
    const circus = world === "lanternwheel-circus";
    for (
      let layer = 0;
      !garden &&
      !candy &&
      !beach &&
      !jungle &&
      !snow &&
      !ember &&
      !star &&
      !hotel &&
      !circus &&
      layer < 3;
      layer++
    ) {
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
    if (hotel)
      drawHotelBackdrop(
        context,
        decorCamera,
        viewWidth,
        viewHeight,
        level.id,
        prefersReducedMotion.matches ? 0 : elapsed,
        prefersReducedMotion.matches,
      );
    else if (circus)
      drawCircusBackdrop(
        context,
        decorCamera,
        viewWidth,
        viewHeight,
        prefersReducedMotion.matches ? 0 : elapsed,
        prefersReducedMotion.matches,
      );
    else if (garden)
      drawConservatory(context, decorCamera, viewWidth, viewHeight, level.id);
    else if (beach) {
      if (level.id === "the-saltwarden")
        drawSaltwardenArena(context, decorCamera, viewWidth, viewHeight);
      else
        drawSunsprayCoast(
          context,
          decorCamera,
          viewWidth,
          viewHeight,
          level.id,
        );
    } else if (jungle) {
      if (level.id === "the-strangler")
        drawStranglerArena(context, decorCamera, viewWidth, viewHeight);
      else
        drawJadeCanopy(context, decorCamera, viewWidth, viewHeight, level.id);
    } else if (snow) {
      const time = prefersReducedMotion.matches ? 0 : elapsed;
      if (level.id === "the-rimewarden")
        drawRimewardenArena(context, decorCamera, viewWidth, viewHeight, time);
      else
        drawFrostfallRange(
          context,
          decorCamera,
          viewWidth,
          viewHeight,
          level.id,
          time,
        );
    } else if (ember) {
      const time = prefersReducedMotion.matches ? 0 : elapsed;
      if (level.id === "the-emberwright")
        drawEmberForge(context, decorCamera, viewWidth, viewHeight, time);
      else
        drawEmberCaldera(
          context,
          decorCamera,
          viewWidth,
          viewHeight,
          level.id,
          time,
        );
    } else if (star) {
      drawStarfall(
        context,
        decorCamera,
        viewWidth,
        viewHeight,
        level.id,
        prefersReducedMotion.matches ? 0 : elapsed,
      );
    } else if (level.id === "cookie-ovens")
      drawCookieOvens(context, decorCamera, viewWidth, viewHeight);
    else if (level.id === "syrup-canals")
      drawSyrupCanals(context, decorCamera, viewWidth, viewHeight);
    else if (level.id === "spun-sugar-tower")
      drawSpunSugarTower(context, decorCamera, viewWidth, viewHeight);
    else if (level.id === "the-moldmaster")
      drawMoldmasterArena(context, decorCamera, viewWidth, viewHeight);
    else if (candy)
      drawCandyMarket(context, decorCamera, viewWidth, viewHeight);
    else
      drawWorkshopSkyline(context, level, decorCamera, viewWidth, viewHeight);
    for (const shape of level.scenery) {
      if (
        shape.kind === "circle" ||
        garden ||
        candy ||
        jungle ||
        snow ||
        ember ||
        star ||
        hotel
      )
        continue;
      const x =
        shape.x -
        (shape.parallax === 1 ? cameraX : decorCamera * shape.parallax);
      const y = shape.y - cameraY;
      if (x + shape.w < 0 || x > viewWidth) continue;
      if (beach) drawBeachProp(context, shape, x, y);
      else if (shape.kind === "loom") drawDyeLoom(context, shape, x, y);
      else if (shape.kind === "hoist") drawHoist(context, shape, x, y);
      else {
        context.fillStyle = shape.color;
        context.fillRect(x, y, shape.w, shape.h);
      }
    }
    context.save();
    context.translate(-cameraX, -cameraY);
    context.fillStyle = level.palette.hazard;
    for (const gap of level.hazards) {
      if (gap.x + gap.w < cameraX || gap.x > cameraX + viewWidth) continue;
      if (garden)
        drawCanal(
          context,
          gap.x,
          gap.w,
          prefersReducedMotion.matches ? 0 : elapsed,
        );
      else if (beach) drawBeachSurf(context, gap.x, gap.w, level.id);
      else if (jungle) drawJunglePit(context, gap.x, gap.w, level.id);
      else if (snow) drawSnowPit(context, gap.x, gap.w, level.id);
      else if (ember) drawEmberPit(context, gap.x, gap.w, level.id);
      else if (star) drawStarPit(context, gap.x, gap.w, level.id);
      else if (hotel) drawShaft(context, gap.x, gap.w, "#472b35");
      else if (level.id === "cookie-ovens") drawOvenPit(context, gap.x, gap.w);
      else if (level.id === "syrup-canals")
        drawSyrupCanalPit(context, gap.x, gap.w);
      else if (level.id === "spun-sugar-tower")
        drawSugarGlassPit(context, gap.x, gap.w);
      else if (candy) drawCandySyrup(context, gap.x, gap.w);
      else drawShaft(context, gap.x, gap.w, level.palette.hazard);
    }
    for (const platform of level.platforms) {
      if (platform.x + platform.w < cameraX || platform.x > cameraX + viewWidth)
        continue;
      if (garden) {
        drawGlassDeck(context, platform);
        continue;
      }
      if (beach) {
        drawBeachDeck(context, platform, level.id);
        continue;
      }
      if (jungle) {
        drawJungleDeck(context, platform, level.id);
        continue;
      }
      if (snow) {
        drawSnowDeck(context, platform, level.id);
        continue;
      }
      if (ember) {
        drawBasaltDeck(context, platform, level.id);
        continue;
      }
      if (star) {
        drawStarDeck(context, platform, level.id);
        continue;
      }
      if (hotel) {
        drawHotelDeck(context, platform);
        continue;
      }
      if (circus) {
        drawCircusDeck(context, platform);
        continue;
      }
      context.fillStyle = level.palette.platform;
      if (platform.rebound !== undefined) {
        context.beginPath();
        context.moveTo(platform.x, platform.y + platform.h);
        context.lineTo(platform.x + 5, platform.y + 3);
        context.quadraticCurveTo(
          platform.x + platform.w / 2,
          platform.y - 9,
          platform.x + platform.w - 5,
          platform.y + 3,
        );
        context.lineTo(platform.x + platform.w, platform.y + platform.h);
        context.closePath();
        context.fill();
        context.strokeStyle = level.palette.platformTop;
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(platform.x + platform.w / 2 - 5, platform.y + 5);
        context.lineTo(platform.x + platform.w / 2, platform.y + 1);
        context.lineTo(platform.x + platform.w / 2 + 5, platform.y + 5);
        context.stroke();
      } else {
        roundedRect(context, platform.x, platform.y, platform.w, platform.h, 3);
        context.fillStyle = level.palette.platformTop;
        context.fillRect(platform.x, platform.y, platform.w, 5);
      }
      context.fillStyle = level.palette.platformMark;
      context.fillRect(platform.x + 8, platform.y + 9, 14, 2);
      for (
        let x = platform.x + 34;
        platform.solid && x < platform.x + platform.w - 6;
        x += 42
      ) {
        context.fillStyle = level.palette.platformSeam;
        context.fillRect(x, platform.y + 11, 1, platform.h - 14);
      }
      context.fillStyle = level.palette.hazard;
      if (platform.solid)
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
    for (const clue of level.hotel?.clues ?? []) {
      if (clue.x + 24 < cameraX || clue.x - 24 > cameraX + viewWidth) continue;
      const recorded = attempt.foundClues.has(clue.id);
      const pose = prefersReducedMotion.matches
        ? 0
        : Math.floor(elapsed * 1.2) % 3;
      drawHotelNpc(
        context,
        clue,
        clue.x,
        clue.y,
        recorded,
        pose,
        prefersReducedMotion.matches,
      );
    }
    for (const ferry of level.ferries ?? []) {
      const bounds = ferryBounds(ferry, encounterTime);
      if (beach) drawBeachRaft(context, bounds, level.id);
      else if (jungle) drawJungleFloat(context, bounds, level.id);
      else if (snow) drawSnowFloat(context, bounds, level.id);
      else if (ember) drawBasaltFloat(context, bounds, level.id);
      else if (star) drawStarFloat(context, bounds);
      else drawGlassDeck(context, bounds, true);
    }
    for (const lift of level.lifts ?? []) {
      const p = liftBounds(lift, encounterTime);
      if (hotel) drawHotelLift(context, p);
      else if (beach) drawBeachRaft(context, p, level.id);
      else if (ember) drawBasaltFloat(context, p, level.id);
      else if (star) drawStarFloat(context, p);
      else drawGlassDeck(context, p, true);
      context.strokeStyle = beach ? "#f2dfb477" : "#d7cfa077";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(p.x + 8, p.y);
      context.lineTo(p.x + 8, lift.y + lift.h);
      context.moveTo(p.x + p.w - 8, p.y);
      context.lineTo(p.x + p.w - 8, lift.y + lift.h);
      context.stroke();
    }
    for (const zone of level.updrafts ?? [])
      drawUpdraft(context, zone, elapsed, prefersReducedMotion.matches);
    for (const zone of level.surges ?? [])
      drawShoreSurge(context, zone, elapsed, prefersReducedMotion.matches);
    for (const zone of level.muds ?? []) drawMud(context, zone, level.id);
    for (const zone of level.vines ?? [])
      drawVineColumn(context, zone, elapsed, prefersReducedMotion.matches);
    for (const zone of level.ice ?? [])
      drawIcePatch(context, zone, prefersReducedMotion.matches ? 0 : elapsed);
    for (const zone of level.powders ?? []) drawPowderZone(context, zone);
    for (const zone of level.gusts ?? [])
      drawGustChannel(context, zone, elapsed, prefersReducedMotion.matches);
    for (const lava of level.lavas ?? [])
      drawLavaField(context, lava, encounterTime);
    for (const belt of level.belts ?? []) {
      if (circus) drawCircusBelt(context, belt);
      else if (hotel)
        drawHotelBelt(
          context,
          belt,
          encounterTime,
          prefersReducedMotion.matches,
        );
      else
        drawBeltRun(
          context,
          belt,
          prefersReducedMotion.matches ? 0 : encounterTime,
        );
    }
    for (const geyser of level.geysers ?? [])
      drawGeyserVent(
        context,
        geyser,
        encounterTime,
        prefersReducedMotion.matches,
      );
    for (const zone of level.gravities ?? [])
      drawGravityZone(
        context,
        zone,
        prefersReducedMotion.matches ? 0 : encounterTime,
        player.x + PLAYER.width > zone.x &&
          player.x < zone.x + zone.w &&
          player.y + PLAYER.height > zone.y &&
          player.y < zone.y + zone.h,
      );
    for (const laser of level.lasers ?? [])
      drawLaserGate(context, laser, encounterTime);
    for (const zone of level.debris ?? [])
      drawDebrisField(context, zone, encounterTime);
    for (const stamp of level.stamps)
      if (!run.collected.has(stamp.id)) {
        context.save();
        context.translate(
          stamp.x,
          stamp.y +
            (prefersReducedMotion.matches
              ? 0
              : Math.sin(elapsed * 3 + stamp.x) * 1.5),
        );
        context.rotate(Math.PI / 4);
        context.fillStyle = level.palette.stamp;
        context.fillRect(-6, -6, 12, 12);
        context.fillStyle = "#70472f";
        context.fillRect(-2, -2, 4, 4);
        context.fillStyle = "#fff0c1";
        context.fillRect(-4, -4, 3, 1);
        context.restore();
      }
    if (
      (!hotel || hotelExitRevealed(level, attempt.foundClues)) &&
      level.exit.x + level.exit.w > cameraX &&
      level.exit.x < cameraX + viewWidth
    ) {
      if (hotel)
        drawHotelExit(
          context,
          level.exit,
          level.palette,
          elapsed,
          prefersReducedMotion.matches,
        );
      else
        drawExchange(
          context,
          level,
          mode === "clear" || launchAt !== undefined,
          prefersReducedMotion.matches ? 1 : elapsed - (launchAt ?? clearAt),
        );
    }
    for (const enemy of level.enemies) {
      if (
        !defeated.has(enemy) &&
        enemy.x + enemy.range + 54 > cameraX &&
        enemy.x - enemy.range - 54 < cameraX + viewWidth
      )
        if (circus && isCircusEnemy(enemy))
          drawCircusEnemy(
            context,
            enemy,
            enemyBounds(enemy, encounterTime, attempt.bossHits.get(enemy) ?? 0),
            encounterTime,
            attempt.bossHits.get(enemy) ?? 0,
          );
        else if (hotel && isHotelEnemy(enemy))
          drawHotelEnemy(
            context,
            enemy,
            enemyBounds(enemy, encounterTime, attempt.bossHits.get(enemy) ?? 0),
            encounterTime,
            attempt.bossHits.get(enemy) ?? 0,
            prefersReducedMotion.matches,
          );
        else
          drawEnemy(
            context,
            enemy,
            encounterTime,
            attempt.bossHits.get(enemy) ?? 0,
            prefersReducedMotion.matches,
            elapsed - bossHitAt,
          );
      const waves = [
        ...(tidekeeperWave(enemy, attempt.time)
          ? [tidekeeperWave(enemy, attempt.time)!]
          : []),
        ...moldmasterWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...saltwardenWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...stranglerWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...snowGuardianWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...rimewardenWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...emberGuardianWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...emberwrightWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...starGuardianWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...broodmindWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...hotelBossWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
        ...circusBossWaves(
          enemy,
          attempt.time,
          attempt.bossHits.get(enemy) ?? 0,
        ),
      ];
      for (const wave of waves) {
        if (wave.x + wave.w < cameraX || wave.x > cameraX + viewWidth) continue;
        if (enemy.kind === "moldmaster") drawMoldmasterWave(context, wave);
        else if (enemy.kind === "saltwarden") drawSaltwardenWave(context, wave);
        else if (enemy.kind === "strangler") drawStranglerWave(context, wave);
        else if (
          enemy.kind === "rimewarden" ||
          enemy.kind === "frost-sentinel" ||
          enemy.kind === "glacier-golem"
        )
          drawRimeSheet(context, wave);
        else if (
          enemy.kind === "emberwright" ||
          enemy.kind === "forge-sentinel" ||
          enemy.kind === "slag-golem" ||
          enemy.kind === "broodmind" ||
          enemy.kind === "sentinel-drone" ||
          enemy.kind === "hive-guardian"
        )
          drawShockwave(context, wave);
        else if (hotel && enemy.kind === "night-manager")
          drawHotelWave(context, wave);
        else if (circus) drawCircusWave(context, wave);
        else drawTidekeeperWave(context, wave);
      }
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
      if (hotel && isHotelEnemy(effect.enemy))
        drawHotelEnemy(
          context,
          effect.enemy,
          body,
          effect.time,
          bossHealth(effect.enemy),
          prefersReducedMotion.matches,
        );
      else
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
          hotel,
        );
    }
    if (
      attempt.bossSupply &&
      attempt.time < attempt.bossSupply.expiresAt &&
      attempt.bossSupply.x >= cameraX - 20 &&
      attempt.bossSupply.x <= cameraX + viewWidth + 20
    )
      drawBossSupply(
        context,
        attempt.bossSupply,
        encounterTime,
        prefersReducedMotion.matches,
      );
    for (const effect of effects)
      drawEffect(
        context,
        effect,
        elapsed - effect.started,
        prefersReducedMotion.matches,
      );
    drawPlayer();
    if (!death) {
      drawPowerEquipment(context, {
        player,
        shield: guard,
        spring: encounterTime < springUntil,
        sail: encounterTime < attempt.sailUntil,
        overdrive: encounterTime < attempt.overdriveUntil,
        grace: encounterTime < hitGraceUntil,
        facingLeft,
        time: encounterTime,
        reducedMotion: prefersReducedMotion.matches,
      });
    }
    context.restore();
    gameMessage.hidden = elapsed >= bannerUntil || mode !== "playing";
  }
  function drawPlayer() {
    const player = attempt.player;
    if (level.gravities?.length)
      drawGravityTrail(
        context,
        player,
        level.gravities,
        attempt.time,
        prefersReducedMotion.matches,
        facingLeft,
      );
    const pose = death
      ? defeatPose(
          elapsed - death.started,
          PLAYER_DEFEAT_SECONDS,
          prefersReducedMotion.matches,
        )
      : undefined;
    const x = player.x,
      y = player.y + (pose?.rise ?? 0);
    const name = death
      ? "hurt"
      : (mode === "clear" || pendingClear) && player.grounded
        ? "victory"
        : player.grounded
          ? Math.abs(player.vx) > 1
            ? "run"
            : "idle"
          : Math.abs(player.vy) < 30
            ? "jump_apex"
            : player.vy < 0
              ? "jump_rise"
              : "fall";
    if (playerAnimation !== name) {
      playerAnimation = name;
      playerAnimationAt = elapsed;
    }
    const animation =
      spriteAnimations.get(name) ?? spriteAnimations.get("idle");
    const animationTime = death
      ? elapsed - death.started
      : mode === "clear"
        ? elapsed - clearAt
        : elapsed - playerAnimationAt;
    const frameIndex = animation
      ? Math.floor(animationTime * animation.fps)
      : 0;
    const index =
      animation && (name === "idle" || name === "run")
        ? frameIndex % animation.frames.length
        : Math.min((animation?.frames.length ?? 1) - 1, frameIndex);
    const rect = animation?.frames[index];
    if (atlas && rect) {
      const destination = snapSpriteDestinationToPixels(
        getSpriteDestination(
          x + PLAYER.width / 2,
          y + PLAYER.height,
          facingLeft,
        ),
        cameraX,
        cameraY,
        canvas.width / viewport.width,
        canvas.height / viewport.height,
      );
      context.save();
      context.globalAlpha = pose?.opacity ?? 1;
      if (
        !pose &&
        !prefersReducedMotion.matches &&
        elapsed - landedAt < 0.12 &&
        player.grounded &&
        mode === "playing"
      ) {
        const amount =
          Math.sin(Math.max(0, (elapsed - landedAt) / 0.12) * Math.PI) * 0.07;
        const footX = player.x + 7,
          footY = player.y + PLAYER.height;
        context.translate(footX, footY);
        context.scale(1 + amount, 1 - amount);
        context.translate(-footX, -footY);
      }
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
    const target =
      death || pendingClear || mode === "paused" || mode === "clear"
        ? cameraX
        : cameraTarget();
    cameraX = prefersReducedMotion.matches
      ? target
      : cameraX + (target - cameraX) * Math.min(1, dt * 5);
    if (!death && !pendingClear && mode === "playing") {
      const verticalTarget = cameraHeight(
        viewport,
        attempt.player.y,
        cameraTopInset,
      );
      cameraY = prefersReducedMotion.matches
        ? verticalTarget
        : cameraY + (verticalTarget - cameraY) * Math.min(1, dt * 10);
    }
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
      for (const name of [
        "idle",
        "run",
        "jump_rise",
        "jump_apex",
        "fall",
        "hurt",
        "victory",
      ]) {
        const animation = getAnimation(map, size, name);
        if (animation) spriteAnimations.set(name, animation);
      }
      renderGallery();
    })
    .catch(() => {
      live.textContent =
        "Character art did not load. The route can still be played.";
    });
  requestAnimationFrame(frame);
}
