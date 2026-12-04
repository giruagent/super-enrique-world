import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const styles = await readFile(
  new URL("../src/style.css", import.meta.url),
  "utf8",
);
const gameApp = await readFile(
  new URL("../src/game/app.ts", import.meta.url),
  "utf8",
);
const documentShell = await readFile(
  new URL("../index.html", import.meta.url),
  "utf8",
);

function ruleFor(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (
    styles.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`, "s"))?.[1] ?? ""
  );
}

test("play and fullscreen surfaces prevent iOS page zoom gestures", () => {
  const playFrame = ruleFor(".game-frame");
  const fullscreenSurface = ruleFor(".game-column.fullscreen-mode");

  assert.match(playFrame, /touch-action:\s*none/);
  assert.match(fullscreenSurface, /position:\s*fixed/);
  assert.match(fullscreenSurface, /touch-action:\s*none/);
});

test("fullscreen game frame fills the viewport in both dimensions", () => {
  const fullscreenFrame = ruleFor(".game-column.fullscreen-mode .game-frame");

  assert.match(fullscreenFrame, /width:\s*100vw/);
  assert.match(fullscreenFrame, /height:\s*100dvh/);
  assert.doesNotMatch(fullscreenFrame, /aspect-ratio/);
});

test("native button controls use touch-action manipulation for normal taps", () => {
  assert.match(ruleFor("button"), /touch-action:\s*manipulation/);
});

test("campaign map nodes use touch-action manipulation for normal taps", () => {
  assert.match(ruleFor(".map-node"), /touch-action:\s*manipulation/);
});

test("touch-control buttons use touch-action manipulation for normal taps", () => {
  assert.match(
    ruleFor(".touch-controls button"),
    /touch-action:\s*manipulation/,
  );
});

test("the fire button stacks above jump so picking up a boss power never moves jump", () => {
  const weapon = ruleFor(".touch-controls .weapon-button");

  // Out of flow: the Jump button keeps its slot at the right edge of the row.
  assert.match(weapon, /position:\s*absolute/);
  assert.match(weapon, /right:\s*0/);
  assert.match(weapon, /bottom:\s*calc\(100%\s*\+\s*8px\)/);
  assert.doesNotMatch(weapon, /position:\s*static/);
});

test("start, fullscreen, and pause controls meet touch target sizing", () => {
  const primaryButtons =
    styles.match(/\.primary-button,\s*\.quiet-button\s*\{([^}]*)\}/s)?.[1] ??
    "";
  const fullscreenButton = ruleFor(".fullscreen-button");
  const pauseButtonRules = Array.from(
    styles.matchAll(/\.pause-button\s*\{([^}]*)\}/gs),
  );
  const pauseButton = pauseButtonRules[pauseButtonRules.length - 1]?.[1] ?? "";
  const galleryTouchTargets =
    styles.match(
      /\.gallery-heading-button,\s*\.gallery-close-button,\s*\.gallery-filters button,\s*\.gallery-paging button\s*\{[^}]*\}/s,
    )?.[0] ?? "";

  assert.match(primaryButtons, /min-height:\s*44px/);
  assert.match(fullscreenButton, /min-width:\s*44px/);
  assert.match(fullscreenButton, /min-height:\s*44px/);
  assert.match(pauseButton, /width:\s*44px/);
  assert.match(pauseButton, /min-height:\s*44px/);
  assert.match(galleryTouchTargets, /min-height:\s*44px/);
});

test("native multi-touch zoom suppression is scoped to the game column", () => {
  assert.match(gameApp, /preventWebKitPinchZoom\(gameColumn\)/);
  assert.doesNotMatch(gameApp, /preventWebKitPinchZoom\(document/);
});

test("viewport metadata leaves browser page zoom available", () => {
  const viewport =
    documentShell.match(/<meta\s+name="viewport"[^>]*>/s)?.[0] ?? "";

  assert.match(viewport, /width=device-width/);
  assert.doesNotMatch(viewport, /user-scalable\s*=\s*no/i);
  assert.doesNotMatch(viewport, /maximum-scale\s*=\s*1(?:\.0+)?(?:\D|$)/i);
});

test("touch-first layouts lock the document to the dynamic viewport without scrolling panels", () => {
  const touchLayout = styles.match(
    /@media \(any-pointer: coarse\) \{\s*html,\s*body\s*\{([^}]*)\}\s*body\s*\{([^}]*)\}/s,
  );
  const touchScreen = styles.match(
    /@media \(any-pointer: coarse\) \{\s*html,\s*body[\s\S]*?\.screen\s*\{([^}]*)\}/s,
  );
  const frameRules = ruleFor(".game-frame");

  assert.ok(touchLayout);
  assert.match(touchLayout[1]!, /block-size:\s*100%/);
  assert.match(touchLayout[1]!, /overscroll-behavior:\s*none/);
  assert.match(touchLayout[2]!, /position:\s*fixed/);
  assert.match(touchLayout[2]!, /overflow:\s*hidden/);
  assert.match(touchScreen?.[1] ?? "", /overflow:\s*hidden/);
  assert.match(frameRules, /height:\s*100dvh/);
});

test("transient game banners stay out of the touch playfield", () => {
  const banner =
    gameApp.match(
      /const showBanner = \(message: string, visual = true\) => \{([\s\S]*?)\n\s*\};/,
    )?.[1] ?? "";

  assert.match(banner, /!visual\s+\|\|\s+coarsePointer\.matches/);
  assert.match(banner, /live\.textContent = message/);
  assert.match(banner, /gameMessage\.hidden = true/);
});

test("short touch landscape gives the route map a compact two-column layout", () => {
  const landscape =
    styles.match(
      /@media \(any-pointer: coarse\) and \(orientation: landscape\) and \(max-width: 900px\) \{([\s\S]*?)\n\}/,
    )?.[1] ?? "";
  const compactLandscape =
    styles.match(
      /@media \(any-pointer: coarse\) and \(orientation: landscape\) and \(max-height: 380px\) \{([\s\S]*?)\n\}/,
    )?.[1] ?? "";

  assert.match(
    landscape,
    /grid-template-columns:\s*minmax\(0, 0\.78fr\) minmax\(0, 1\.1fr\)/,
  );
  assert.match(landscape, /\.map-node\s*\{[^}]*min-block-size:\s*44px/s);
  assert.match(
    compactLandscape,
    /\.title-content \.map-label,\s*\.title-content \.world-note\s*\{\s*display:\s*none/,
  );
});

test("desktop campaign menu fits the viewport without menu scrolling", () => {
  const desktopMenu =
    styles.match(
      /@media \(min-width: 681px\) \{([\s\S]*?)\n\}\n\n@media \(min-width: 681px\) and \(max-height: 640px\)/,
    )?.[1] ?? "";
  const compactDesktop =
    styles.match(
      /@media \(min-width: 681px\) and \(max-height: 640px\) \{([\s\S]*?)\n\}\n\n@media \(min-width: 681px\) and \(max-height: 460px\)/,
    )?.[1] ?? "";
  const narrowDesktop =
    styles.match(
      /@media \(min-width: 681px\) and \(max-width: 900px\) \{([\s\S]*?)\n\}/,
    )?.[1] ?? "";

  assert.match(desktopMenu, /#screen-menu\s*\{[^}]*overflow:\s*clip/s);
  assert.match(desktopMenu, /grid-template-areas:/);
  assert.match(desktopMenu, /grid-template-columns:\s*minmax\(260px/);
  assert.match(
    compactDesktop,
    /#menu-intro,\s*\.title-content \.key-hint\s*\{\s*display:\s*none/s,
  );
  assert.match(narrowDesktop, /grid-template-columns:\s*minmax\(180px/);
  assert.match(narrowDesktop, /column-gap:\s*16px/);
});

test("every world uses the same three-row route-map path", () => {
  const mapNodeCreation =
    gameApp.match(/const mapStep = slot \+ 1;([\s\S]*?)button\.append/)?.[1] ??
    "";
  const routeMap = ruleFor(".route-map");

  assert.match(mapNodeCreation, /button\.dataset\.mapStep = String\(mapStep\)/);
  assert.match(
    routeMap,
    /grid-template-rows:\s*repeat\(3,\s*minmax\(48px,\s*auto\)\)/,
  );
  assert.match(
    styles,
    /\.map-node\[data-map-step="3"\]\s*\{[^}]*grid-area:\s*2\s*\/\s*1/s,
  );
  assert.match(
    styles,
    /\.map-node\[data-map-step="4"\]\s*\{[^}]*grid-area:\s*2\s*\/\s*2/s,
  );
  assert.match(
    styles,
    /\.map-node\[data-map-step="5"\]\s*\{[^}]*grid-area:\s*3\s*\/\s*1\s*\/\s*4\s*\/\s*-1/s,
  );
  assert.doesNotMatch(
    styles,
    /\.route-map\[data-world="glasswater"\] \.map-node\s*\{[^}]*grid-column:\s*1\s*\/\s*-1/s,
  );
});

test("the world selector is a compact chip row, not six text tabs", () => {
  const nav = ruleFor(".world-nav");
  const chip = ruleFor(".world-nav button");

  assert.match(nav, /display:\s*grid/);
  assert.match(
    nav,
    /grid-template-columns:\s*repeat\(6,\s*minmax\(44px,\s*1fr\)\)/,
  );
  assert.match(chip, /min-height:\s*44px/);
  assert.match(chip, /min-width:\s*0/);
  assert.doesNotMatch(chip, /flex:\s*1/);
});

test("the menu can never overflow its column or scroll", () => {
  assert.match(ruleFor("#screen-menu"), /overflow:\s*hidden/);
  assert.match(ruleFor(".menu-panel"), /min-width:\s*0/);
  assert.match(ruleFor(".menu-panel"), /max-width:\s*100%/);
  assert.match(ruleFor(".title-content"), /min-width:\s*0/);
  // The chip label is the number; app.ts moves the world title into the map header.
  assert.match(gameApp, /button\.textContent = String\(index \+ 1\)/);
  assert.match(gameApp, /aria-label", `World \$\{index \+ 1\}/);
  assert.match(gameApp, /mapTitle\.textContent = activeWorld/);
});

test("every campaign world has its own map palette", async () => {
  const { WORLDS } = await import("../src/game/worlds.ts");
  for (const world of WORLDS) {
    const rule = ruleFor(`.route-map[data-world="${world.id}"]`);
    assert.match(
      rule,
      /background:[\s\S]*linear-gradient\(\s*145deg/,
      `${world.id} needs its own map gradient so switching worlds is visible`,
    );
  }
});

test("the menu reserves fixed text blocks so the panel never jumps", () => {
  const intro = ruleFor("#menu-intro");
  const note = ruleFor(".world-note");

  assert.match(intro, /block-size:\s*calc\(/);
  assert.match(intro, /-webkit-line-clamp:\s*3/);
  assert.match(note, /block-size:\s*calc\(/);
  assert.match(note, /-webkit-line-clamp:\s*2/);
});
