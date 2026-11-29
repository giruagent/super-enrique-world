import assert from "node:assert/strict";
import { test } from "node:test";
import { supportsElementFullscreen } from "../src/game/fullscreen.ts";

const requestFullscreen = async () => undefined;

test("native fullscreen requires an enabled document and element request method", () => {
  assert.equal(
    supportsElementFullscreen(
      { fullscreenEnabled: true },
      { requestFullscreen },
    ),
    true,
  );
  assert.equal(
    supportsElementFullscreen(
      { fullscreenEnabled: false },
      { requestFullscreen },
    ),
    false,
  );
  assert.equal(
    supportsElementFullscreen({ fullscreenEnabled: true }, {}),
    false,
  );
});
