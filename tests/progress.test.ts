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
