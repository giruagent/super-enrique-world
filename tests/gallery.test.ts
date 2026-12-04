import assert from "node:assert/strict";
import { test } from "node:test";
import { ENEMY_KINDS, POWER_KINDS } from "../src/game/encounters.ts";
import {
  GALLERY_CATALOG,
  galleryEntriesForProgress,
} from "../src/game/gallery.ts";

test("gallery catalog includes Enrique and every enemy and power-up kind", () => {
  const characters = GALLERY_CATALOG.filter(
    (entry) => entry.category === "character",
  );
  const enemies = GALLERY_CATALOG.filter((entry) => entry.category === "enemy");
  const powers = GALLERY_CATALOG.filter(
    (entry) => entry.category === "power-up",
  );

  assert.deepEqual(
    characters.map((entry) => entry.id),
    ["enrique"],
  );
  assert.deepEqual(
    enemies.map((entry) => entry.kind).sort(),
    [...ENEMY_KINDS].sort(),
  );
  assert.deepEqual(
    powers.map((entry) => entry.kind).sort(),
    [...POWER_KINDS].sort(),
  );
  assert.equal(
    new Set(GALLERY_CATALOG.map((entry) => entry.id)).size,
    GALLERY_CATALOG.length,
  );
  assert.ok(GALLERY_CATALOG.every((entry) => entry.unlockRouteId));
});

test("every gallery entry has its own concise story for the detail view", () => {
  const stories = GALLERY_CATALOG.map((entry) => entry.story);
  assert.ok(
    stories.every((story) => typeof story === "string" && story.length > 20),
  );
  assert.ok(stories.every((story) => story.length <= 260));
  assert.equal(new Set(stories).size, GALLERY_CATALOG.length);
});

test("gallery entries unlock as their first route becomes available", () => {
  const newSave = galleryEntriesForProgress([]);
  const openIds = new Set(
    newSave.filter((entry) => entry.unlocked).map((entry) => entry.id),
  );

  assert.ok(openIds.has("enrique"));
  assert.ok(openIds.has("enemy:winder"));
  assert.ok(openIds.has("power-up:guard"));
  assert.ok(!openIds.has("enemy:frog-leaper"));
  assert.ok(!openIds.has("power-up:spring"));

  const afterFirstClear = galleryEntriesForProgress(["dye-steps"]);
  const afterFirstIds = new Set(
    afterFirstClear.filter((entry) => entry.unlocked).map((entry) => entry.id),
  );
  assert.ok(afterFirstIds.has("power-up:spring"));
  assert.ok(!afterFirstIds.has("enemy:frog-leaper"));
});

test("development gallery opens all catalog entries without changing saved clears", () => {
  const cleared = ["dye-steps"];
  const unlocked = galleryEntriesForProgress(cleared, true);

  assert.ok(unlocked.every((entry) => entry.unlocked));
  assert.deepEqual(cleared, ["dye-steps"]);
});
