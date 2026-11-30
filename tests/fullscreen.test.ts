import assert from "node:assert/strict";
import { test } from "node:test";
import {
  exitElementFullscreen,
  getFullscreenElement,
  requestElementFullscreen,
  supportsElementFullscreen,
} from "../src/game/fullscreen.ts";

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

test("requests standard fullscreen with browser navigation hidden", async () => {
  let options: { navigationUI?: string } | undefined;
  const documentCapability = { fullscreenEnabled: true };
  const target = {
    requestFullscreen: async (requestOptions?: { navigationUI?: string }) => {
      options = requestOptions;
    },
  };

  await requestElementFullscreen(target, documentCapability);
  assert.deepEqual(options, { navigationUI: "hide" });
});
test("supports the WebKit-prefixed element fullscreen API", () => {
  const webkitDocument = {
    fullscreenEnabled: false,
    webkitFullscreenEnabled: true,
  } as unknown as Parameters<typeof supportsElementFullscreen>[0];
  const webkitTarget = {
    webkitRequestFullscreen: async () => undefined,
  } as unknown as Parameters<typeof supportsElementFullscreen>[1];

  assert.equal(supportsElementFullscreen(webkitDocument, webkitTarget), true);
});

test("uses WebKit APIs when the standard API is disabled and both methods exist", async () => {
  const calls: string[] = [];
  const documentCapability = {
    fullscreenEnabled: false,
    webkitFullscreenEnabled: undefined,
  } as unknown as Parameters<typeof supportsElementFullscreen>[0];
  const target = {
    requestFullscreen: async () => {
      calls.push("standard");
    },
    webkitRequestFullscreen: async () => {
      calls.push("webkit");
    },
  } as unknown as Parameters<typeof requestElementFullscreen>[0];

  assert.equal(supportsElementFullscreen(documentCapability, target), true);
  await requestElementFullscreen(target, documentCapability);
  assert.deepEqual(calls, ["webkit"]);
});

test("exits the active WebKit fullscreen API when both exit methods exist", async () => {
  const calls: string[] = [];
  const activeElement = {} as Element;
  const documentCapability = {
    fullscreenElement: null,
    webkitFullscreenElement: activeElement,
    exitFullscreen: async () => {
      calls.push("standard");
    },
    webkitExitFullscreen: async () => {
      calls.push("webkit");
    },
  };

  await exitElementFullscreen(documentCapability);
  assert.deepEqual(calls, ["webkit"]);
  assert.equal(getFullscreenElement(documentCapability), activeElement);
});
