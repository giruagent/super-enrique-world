import assert from "node:assert/strict";
import { test } from "node:test";
import { preventWebKitPinchZoom } from "../src/game/gesture-zoom.ts";

test("prevents cancelable WebKit pinch events on the supplied game surface", () => {
  const gameSurface = new EventTarget();
  const page = new EventTarget();
  preventWebKitPinchZoom(gameSurface);

  for (const type of ["gesturestart", "gesturechange"]) {
    const gesture = new Event(type, { cancelable: true });
    gameSurface.dispatchEvent(gesture);
    assert.equal(gesture.defaultPrevented, true);

    const pageGesture = new Event(type, { cancelable: true });
    page.dispatchEvent(pageGesture);
    assert.equal(pageGesture.defaultPrevented, false);
  }
});

test("leaves non-cancelable WebKit gesture events unchanged", () => {
  const gameSurface = new EventTarget();
  preventWebKitPinchZoom(gameSurface);

  for (const type of ["gesturestart", "gesturechange"]) {
    const gesture = new Event(type);
    gameSurface.dispatchEvent(gesture);
    assert.equal(gesture.defaultPrevented, false);
  }
});
