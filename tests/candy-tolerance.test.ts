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

function tolerance(segments: readonly Segment[], rounds = 300) {
  let survived = 0;
  for (let round = 0; round < rounds; round++) {
    const perturbed = segments.map((segment) => ({ ...segment }));
    for (const segment of perturbed) {
      if (segment.jump && Math.random() < 0.5)
        segment.frames = Math.max(
          1,
          segment.frames + Math.floor(Math.random() * 5) - 2,
        );
    }
    if (clears(perturbed)) survived++;
  }
  return survived / rounds;
}

test("recorded routes stay clear when human timing slips on individual jumps", () => {
  // Floors pin the tolerance measured on the pinned fixtures (400 jitter
  // rounds each: main 0.568, detour 0.465, powers 0.825) with a statistical
  // margin so a 300-round run cannot flake near the floor. They guard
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
