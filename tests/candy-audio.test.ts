import assert from "node:assert/strict";
import { test } from "node:test";
import { GameAudio } from "../src/game/audio.ts";
import { LEVELS } from "../src/game/levels/index.ts";

test("Candy Market schedules an original lead and bass with finite envelopes", () => {
  const scheduled: number[] = [];
  const ramps: number[] = [];
  const original = Object.getOwnPropertyDescriptor(globalThis, "AudioContext");
  let now = 0;
  class TestAudioContext {
    state = "running";
    get currentTime() {
      return now;
    }
    destination = {};
    createGain() {
      return {
        context: this,
        gain: {
          setTargetAtTime() {},
          setValueAtTime() {},
          exponentialRampToValueAtTime(_value: number, time: number) {
            assert.ok(Number.isFinite(time));
            ramps.push(time);
          },
        },
        connect(target: unknown) {
          return target;
        },
        disconnect() {},
      };
    }
    createOscillator() {
      const frequency = { value: 0 };
      return {
        frequency,
        connect(target: unknown) {
          return target;
        },
        disconnect() {},
        start() {
          scheduled.push(frequency.value);
        },
        stop() {},
      };
    }
  }
  Object.defineProperty(globalThis, "AudioContext", {
    configurable: true,
    value: TestAudioContext,
  });
  try {
    const audio = new GameAudio();
    audio.selectTrack(LEVELS.findIndex((route) => route.id === "candy-market"));
    audio.setPlaying(true);
    audio.unlock();
    now = 0.03;
    audio.tick();
    const hz = (note: number) => 440 * 2 ** ((note - 69) / 12);
    assert.deepEqual(scheduled, [77, 41, 38].map(hz));
    assert.equal(ramps.length, 6);
  } finally {
    if (original) Object.defineProperty(globalThis, "AudioContext", original);
    else Reflect.deleteProperty(globalThis, "AudioContext");
  }
});
