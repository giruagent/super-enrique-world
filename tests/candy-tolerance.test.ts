import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import detourReplay from "./fixtures/candy-market-detour.json" with { type: "json" };
import mainReplay from "./fixtures/candy-market-main.json" with { type: "json" };
import powersReplay from "./fixtures/candy-market-powers.json" with { type: "json" };
import { CANDY_MARKET as level } from "../src/game/levels/candy-market.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

type Segment = {
  frames: number;
  left?: boolean;
  right?: boolean;
  jump?: boolean;
};

function clears(segments: readonly Segment[]) {
  let attempt = makeAttempt(level);
  for (const segment of segments) {
    for (let frame = 0; frame < segment.frames; frame++) {
      const result = stepRun(
        attempt,
        level,
        {
          left: segment.left ?? false,
          right: segment.right ?? false,
          jump: segment.jump ?? false,
        },
        1 / 60,
      );
      attempt = result.attempt;
      if (attempt.run.deaths > 0) return false;
      if (result.events.some((event) => event.kind === "clear")) return true;
    }
  }
  return false;
}

// Deterministic jitter: the same seeds run in CI and locally, so this gate
// measures tolerance instead of re-rolling a coin each build.
function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tolerance(segments: readonly Segment[], rounds = 300, seed = 4) {
  const random = seededRandom(seed);
  let survived = 0;
  for (let round = 0; round < rounds; round++) {
    const perturbed = segments.map((segment) => ({ ...segment }));
    for (const segment of perturbed) {
      if (segment.jump && random() < 0.5)
        segment.frames = Math.max(
          1,
          segment.frames + Math.floor(random() * 5) - 2,
        );
    }
    if (clears(perturbed)) survived++;
  }
  return survived / rounds;
}

test("recorded routes stay clear when human timing slips on individual jumps", () => {
  // Floors pin the tolerance measured on the pinned fixtures with the fixed
  // jitter seed (300 rounds: main 0.563, detour 0.500, powers 0.817), so the
  // gate is reproducible instead of re-rolling a random sample per build.
  // Across seeds 1-5 the same fixture scores 0.47-0.56, 0.39-0.50 and
  // 0.80-0.84, which is why the floors sit below the pinned run. They guard
  // against regressions, not perfection: a scripted robot run remains
  // fragile, and uncoached human playtesting on physical devices is the
  // pending quality gate recorded in docs/candy-market-quality.md.
  const floors = {
    main: 0.45,
    detour: 0.35,
    powers: 0.7,
  } as const;
  for (const [name, replay] of [
    ["main", mainReplay],
    ["detour", detourReplay],
    ["powers", powersReplay],
  ] as const) {
    const rate = tolerance(replay);
    assert.ok(
      rate >= floors[name],
      `${name}: only ${(rate * 100).toFixed(0)}% of timing-jitter runs cleared; the route demands frame-perfect input`,
    );
  }
});

test("the recorded routes themselves clear exactly as pinned", () => {
  assert.ok(
    readFileSync("tests/fixtures/candy-market-main.json", "utf8").length > 0,
  );
  for (const replay of [mainReplay, detourReplay, powersReplay])
    assert.ok(clears(replay));
});
