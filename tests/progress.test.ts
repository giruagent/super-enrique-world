import assert from "node:assert/strict";
import { test } from "node:test";
import {
  PROGRESS_KEY,
  readProgress,
  recordClear,
  type StorageLike,
} from "../src/game/progress.ts";

function memoryStorage(initial?: string): StorageLike {
  let value = initial ?? null;
  return {
    getItem: () => value,
    setItem: (_key, next) => {
      value = next;
    },
  };
}

test("clear banks stamps and reads a versioned persistent progress record", () => {
  const storage = memoryStorage();
  const saved = recordClear(storage, ["stamp-1"]);
  assert.equal(saved.available, true);
  assert.deepEqual(saved.progress, {
    version: 1,
    cleared: ["dye-steps"],
    bankedStamps: ["stamp-1"],
  });
  assert.equal(readProgress(storage).progress.bankedStamps[0], "stamp-1");
  assert.equal(PROGRESS_KEY, "super-enrique-world.progress.v1");
});

test("blocked or corrupt storage keeps gameplay available with empty progress", () => {
  const blocked: StorageLike = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };
  assert.equal(recordClear(blocked, []).available, false);
  const corrupt = memoryStorage("{");
  assert.equal(readProgress(corrupt).available, true);
  assert.deepEqual(recordClear(corrupt, []).progress.cleared, ["dye-steps"]);
});

test("version-1 Dye Steps saves retain legacy stamps when clearing a new route", () => {
  const legacyProgress = {
    version: 1 as const,
    cleared: ["dye-steps"],
    bankedStamps: ["stamp-1", "stamp-2", "stamp-3"],
  };
  const storage = memoryStorage(JSON.stringify(legacyProgress));

  assert.deepEqual(readProgress(storage), {
    progress: legacyProgress,
    available: true,
  });

  const saved = recordClear(storage, "counterweight-yard", [
    "counterweight-yard-stamp-1",
  ]);
  assert.deepEqual(saved.progress, {
    version: 1,
    cleared: ["dye-steps", "counterweight-yard"],
    bankedStamps: [
      "stamp-1",
      "stamp-2",
      "stamp-3",
      "counterweight-yard-stamp-1",
    ],
  });
  assert.deepEqual(readProgress(storage).progress, saved.progress);
});

test("clears a chosen route and banks its stamps idempotently", () => {
  const storage = memoryStorage();
  const first = recordClear(storage, "counterweight-yard", ["yard-stamp-1"]);
  assert.equal(first.available, true);
  assert.deepEqual(first.progress, {
    version: 1,
    cleared: ["counterweight-yard"],
    bankedStamps: ["yard-stamp-1"],
  });

  const repeated = recordClear(storage, "counterweight-yard", ["yard-stamp-1"]);
  assert.deepEqual(repeated.progress, first.progress);

  const next = recordClear(storage, "roofline-exchange", ["exchange-stamp-1"]);
  assert.deepEqual(next.progress.cleared, [
    "counterweight-yard",
    "roofline-exchange",
  ]);
  assert.deepEqual(next.progress.bankedStamps, [
    "yard-stamp-1",
    "exchange-stamp-1",
  ]);
  assert.deepEqual(readProgress(storage).progress, next.progress);
});
