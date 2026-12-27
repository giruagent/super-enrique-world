import assert from "node:assert/strict";
import { test } from "node:test";
import { GameAudio } from "../src/game/audio.ts";
import { LEVELS } from "../src/game/levels/index.ts";

const hz = (note: number) => 440 * 2 ** ((note - 69) / 12);

const routeExpectations = [
  { id: "candy-market", lead: 77, bass: 41 },
  { id: "rootfall-trail", lead: 74, bass: 38 },
  { id: "lanternwheel-calliope-causeway", lead: 72, bass: 43 },
  { id: "lanternwheel-rigging-arcade", lead: 67, bass: 41 },
  { id: "lanternwheel-mirror-midway", lead: 76, bass: 45 },
  { id: "lanternwheel-painted-bigtop", lead: 79, bass: 38 },
  { id: "lanternwheel-last-lantern", lead: 67, bass: 36 },
] as const;

for (const route of routeExpectations) {
  test(`${route.id} schedules its expected lead and bass and keeps advancing`, () => {
    const scheduled: { frequency: number; time: number }[] = [];
    const original = Object.getOwnPropertyDescriptor(
      globalThis,
      "AudioContext",
    );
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
          start(time: number) {
            scheduled.push({ frequency: frequency.value, time });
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
      audio.selectTrack(LEVELS.findIndex((level) => level.id === route.id));
      audio.setPlaying(true);
      audio.unlock();

      now = 0.03;
      audio.tick();
      assert.deepEqual(
        scheduled.slice(0, 3).map(({ frequency }) => frequency),
        [route.lead, route.bass, 38].map(hz),
      );

      for (now = 0.08; now <= 2.03; now += 0.05) audio.tick();
      assert.ok(
        scheduled.length >= 12,
        `only scheduled ${scheduled.length} notes`,
      );
      assert.ok(
        scheduled.every(
          ({ frequency, time }) =>
            Number.isFinite(frequency) && Number.isFinite(time),
        ),
      );
    } finally {
      if (original) Object.defineProperty(globalThis, "AudioContext", original);
      else Reflect.deleteProperty(globalThis, "AudioContext");
    }
  });
}
