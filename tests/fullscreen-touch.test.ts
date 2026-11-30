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

test("route selector uses touch-action manipulation for normal taps", () => {
  assert.match(ruleFor(".route-select"), /touch-action:\s*manipulation/);
});

test("touch-control buttons use touch-action manipulation for normal taps", () => {
  assert.match(
    ruleFor(".touch-controls button"),
    /touch-action:\s*manipulation/,
  );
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

  assert.match(primaryButtons, /min-height:\s*44px/);
  assert.match(fullscreenButton, /min-width:\s*44px/);
  assert.match(fullscreenButton, /min-height:\s*44px/);
  assert.match(pauseButton, /width:\s*44px/);
  assert.match(pauseButton, /min-height:\s*44px/);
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
