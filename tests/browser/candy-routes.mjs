/* global window, URL, console */
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { argv } from "node:process";
import { chromium, devices, webkit } from "playwright";

const url = argv[2];
const captures = argv[3];
if (captures) await mkdir(captures, { recursive: true });
assert(
  url,
  "Pass the running production preview URL, including the Pages path.",
);
const key = "super-enrique-world.progress.v1";
const prior = [
  "dye-steps",
  "counterweight-yard",
  "roofline-exchange",
  "ember-terminal",
  "storm-crown",
  "lantern-landing",
  "turning-gardens",
  "rainbell-canopy",
  "reservoir-approach",
  "the-tidekeeper",
];
const scenarios = [
  [chromium, { viewport: { width: 1366, height: 768 } }, "main", 0],
  [webkit, devices["iPhone 15"], "detour", 3],
  [webkit, devices["iPhone 15 landscape"], "powers", null],
];

for (const [engine, options, route, stamps] of scenarios) {
  const browser = await engine.launch();
  try {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    await context.addInitScript(
      ([storageKey, cleared]) => {
        window.localStorage.setItem(
          storageKey,
          JSON.stringify({
            version: 1,
            cleared,
            bankedStamps: ["stamp-1"],
          }),
        );
      },
      [key, prior],
    );
    const clockStart = new Date("2026-01-01T00:00:00Z");
    await page.clock.install({ time: clockStart });
    await page.clock.pauseAt(new Date(+clockStart + 100));
    await page.goto(url);
    await page.clock.runFor(100);
    await page
      .getByRole("group", { name: "World map regions" })
      .getByRole("button", { name: /Candy World/ })
      .click();
    await page.locator('#route-map button[value="candy-market"]').click();
    await page.locator("#start-button").click();

    const segments = JSON.parse(
      await readFile(
        new URL(`../fixtures/candy-market-${route}.json`, import.meta.url),
        "utf8",
      ),
    );
    const held = new Map();
    const powers = new Set();
    let elapsedFrames = 0;
    let captureIndex = 0;
    const captureFrames = [180, 570, 930];
    for (const segment of segments) {
      for (const [action, button] of [
        ["left", "ArrowLeft"],
        ["right", "ArrowRight"],
        ["jump", "KeyZ"],
      ]) {
        if (Boolean(segment[action]) !== Boolean(held.get(action))) {
          await page.keyboard[segment[action] ? "down" : "up"](button);
          held.set(action, Boolean(segment[action]));
        }
      }
      // Inspect at half-second intervals so transient power state is observed.
      for (let frame = 0; frame < segment.frames; frame += 30) {
        await page.clock.runFor(
          (Math.min(30, segment.frames - frame) * 1000) / 60,
        );
        elapsedFrames += Math.min(30, segment.frames - frame);
        if (
          captures &&
          elapsedFrames >= (captureFrames[captureIndex] ?? Infinity)
        ) {
          await page.screenshot({
            path: join(
              captures,
              `${engine.name()}-${route}-${captureIndex + 1}.png`,
            ),
          });
          captureIndex++;
        }
        const label = await page.locator("#power-status").textContent();
        for (const kind of ["Shield", "Spring", "Sail"]) {
          if (label.includes(kind)) powers.add(kind);
        }
      }
    }
    await page.clock.runFor(1500);
    const mode = await page.locator(".game-column").getAttribute("data-mode");
    if (mode !== "clear" && captures)
      await page.screenshot({
        path: join(captures, `${engine.name()}-${route}-failed.png`),
      });
    assert.equal(
      mode,
      "clear",
      `${engine.name()} ${route}: ${await page.locator("#live-status").textContent()}; ${await page.locator("#power-status").textContent()}`,
    );
    assert.match(
      await page.locator("#clear-summary").textContent(),
      /0 retries/,
    );
    const saved = await page.evaluate(
      (storageKey) => JSON.parse(window.localStorage.getItem(storageKey)),
      key,
    );
    assert(prior.every((id) => saved.cleared.includes(id)));
    assert(saved.cleared.includes("candy-market"));
    assert(saved.bankedStamps.includes("stamp-1"));
    if (stamps !== null)
      assert.equal(
        saved.bankedStamps.filter((id) => id.startsWith("candy-market-"))
          .length,
        stamps,
      );
    if (route === "main") assert.equal(powers.size, 0);
    if (route === "powers")
      assert(powers.size > 0, "Power route must expose equipment in the HUD");
    assert.deepEqual(errors, []);
    console.log(
      `${engine.name()}: ${route}, ${saved.bankedStamps.filter((id) => id.startsWith("candy-market-")).length} stamps, 0 retries, powers: ${[...powers].join(", ") || "none"}`,
    );
  } finally {
    await browser.close();
  }
}
