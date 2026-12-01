import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkpointAnnouncement,
  relayHudLabel,
  setTextIfChanged,
  stampHudLabel,
  routeClearSummary,
  stageClearAnnouncement,
} from "../src/game/status.ts";

test("route HUD labels stay compact for narrow game frames", () => {
  assert.equal(relayHudLabel(0, 2), "Relay 0/2");
  assert.equal(stampHudLabel(0, 3), "Stamps 0/3");
});

test("HUD text only changes when its displayed value changes", () => {
  let writes = 0;
  let value = "Stamps 0 / 3";
  const target = {
    get textContent() {
      return value;
    },
    set textContent(next: string) {
      writes++;
      value = next;
    },
  };

  assert.equal(setTextIfChanged(target, "Stamps 0 / 3"), false);
  assert.equal(setTextIfChanged(target, "Stamps 1 / 3"), true);
  assert.equal(setTextIfChanged(target, "Stamps 1 / 3"), false);
  assert.equal(value, "Stamps 1 / 3");
  assert.equal(writes, 1);
});

test("checkpoint announcement includes the active relay number", () => {
  assert.equal(
    checkpointAnnouncement(1, 2),
    "Relay 1 of 2 activated. Falls return you here.",
  );
});

test("stage clear announcement reports collected and banked stamps", () => {
  assert.equal(
    stageClearAnnouncement(2, 4, 3),
    "Dye Steps complete. You collected 2 of 4 copper stamps. 3 of 4 copper stamps are banked.",
  );
});

test("stage clear announcement does not claim stamps were banked after storage failure", () => {
  const announcement = stageClearAnnouncement(2, 3, null);
  assert.match(announcement, /You collected 2 of 3 copper stamps/);
  assert.match(announcement, /Progress could not be saved/);
  assert.doesNotMatch(announcement, /banked/);
});

test("route clear feedback names the district and only reports a saved unlock", () => {
  assert.equal(
    routeClearSummary("Counterweight Yard", "Roofline Exchange", 1, 3, true),
    "Counterweight Yard restored. 1 of 3 copper stamps banked. Roofline Exchange is now unlocked.",
  );
  assert.equal(
    routeClearSummary("Counterweight Yard", "Roofline Exchange", 1, 3, false),
    "Counterweight Yard restored. Progress storage is unavailable; route unlock could not be confirmed.",
  );
  assert.equal(
    routeClearSummary("Roofline Exchange", null, 0, 3, true),
    "Roofline Exchange restored. 0 of 3 copper stamps banked. Campaign complete.",
  );
});

test("unfinished world continuation does not claim the campaign is complete", () => {
  assert.ok(
    routeClearSummary("Lantern Landing", null, 3, 3, true, true).includes(
      "in development",
    ),
  );
});
