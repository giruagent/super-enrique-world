import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const styles = await readFile(
  new URL("../src/style.css", import.meta.url),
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
