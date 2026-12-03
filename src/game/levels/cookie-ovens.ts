import type { Level } from "../model.ts";

/**
 * Cookie Ovens is Candy World's second route. It turns the market gummies into
 * a rack-climbing rhythm: launch from a gummy, cross one short gap, then read a
 * candy patrol before the next launch. The high cooling racks are optional and
 * always rejoin the low oven floor.
 */
export const COOKIE_OVENS: Level = {
  id: "cookie-ovens",
  title: "Cookie Ovens",
  intro:
    "Ride the warm gummies between the oven decks. Jump the roller, watch the sugar hopper, and climb the cooling racks only when you want the stamps.",
  palette: {
    skyTop: "#2c1a26",
    skyMiddle: "#6d3b36",
    skyBottom: "#eaa76a",
    sun: "#ffe1a6",
    ridges: ["#5b3637", "#4a2e33", "#38262e"],
    platform: "#4a3236",
    platformTop: "#f0c48a",
    platformMark: "#ffe6b8",
    platformSeam: "#7a4a44",
    cloth: "#c86c63",
    clothShadow: "#83443f",
    hazard: "#d4614f",
    checkpoint: "#ffd489",
    exit: "#f7cf87",
    exitWindow: "#6f8f7c",
    stamp: "#ffd27d",
  },
  scenery: [
    {
      kind: "rect",
      x: 70,
      y: 84,
      w: 154,
      h: 120,
      color: "#4b2c33",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 430,
      y: 96,
      w: 130,
      h: 108,
      color: "#573138",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 900,
      y: 78,
      w: 168,
      h: 126,
      color: "#4b2c33",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 1320,
      y: 102,
      w: 132,
      h: 102,
      color: "#573138",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 1760,
      y: 86,
      w: 164,
      h: 118,
      color: "#4b2c33",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 2210,
      y: 94,
      w: 140,
      h: 110,
      color: "#573138",
      parallax: 0.24,
    },
  ],
  width: 2480,
  spawn: { x: 42, y: 226 },
  platforms: [
    // Low oven floor: five readable gaps punctuate the gummy launch rhythm.
    { x: 0, y: 248, w: 420, h: 22, solid: true },
    { x: 486, y: 248, w: 354, h: 22, solid: true },
    { x: 910, y: 248, w: 330, h: 22, solid: true },
    { x: 1310, y: 248, w: 330, h: 22, solid: true },
    { x: 1710, y: 248, w: 310, h: 22, solid: true },
    { x: 2090, y: 248, w: 390, h: 22, solid: true },
    // First gummy is taught over broad ground and lands on the oven mouth rack.
    { x: 250, y: 248, w: 56, h: 6, rebound: 335 },
    { x: 330, y: 184, w: 100, h: 12 },
    // Second gummy follows the first lane but lands before the recovery lantern.
    { x: 660, y: 248, w: 56, h: 6, rebound: 335 },
    // Cooling racks rise from the low deck in deliberate jump steps.
    { x: 920, y: 210, w: 88, h: 12 },
    { x: 1040, y: 172, w: 88, h: 12 },
    { x: 1160, y: 134, w: 100, h: 12 },
    { x: 1360, y: 210, w: 90, h: 12 },
    { x: 1480, y: 172, w: 90, h: 12 },
    // A late gummy crosses the last floor gap, with an optional rack behind it.
    { x: 1580, y: 248, w: 56, h: 6, rebound: 335 },
    { x: 1820, y: 248, w: 56, h: 6, rebound: 335 },
    { x: 1660, y: 210, w: 104, h: 12 },
    { x: 1780, y: 172, w: 90, h: 12 },
  ],
  hazards: [
    { x: 420, w: 66 },
    { x: 840, w: 70 },
    { x: 1240, w: 70 },
    { x: 1640, w: 70 },
    { x: 2020, w: 70 },
  ],
  checkpoints: [
    { id: "cookie-ovens-lantern-1", x: 800, y: 248 },
    { id: "cookie-ovens-lantern-2", x: 1335, y: 248 },
  ],
  stamps: [
    { id: "cookie-ovens-stamp-1", x: 356, y: 132 },
    { id: "cookie-ovens-stamp-2", x: 1205, y: 104 },
    { id: "cookie-ovens-stamp-3", x: 1825, y: 136 },
  ],
  enemies: [
    { kind: "licorice-roller", x: 1010, y: 248, range: 28 },
    { kind: "sugar-hopper", x: 1470, y: 248, range: 24 },
    { kind: "sugar-hopper", x: 2180, y: 248, range: 22 },
    { kind: "licorice-roller", x: 2320, y: 248, range: 22 },
    { kind: "sugar-hopper", x: 1522, y: 172, range: 8 },
  ],
  powerUps: [
    { kind: "overdrive", x: 1100, y: 146 },
    { kind: "spring", x: 1520, y: 146 },
  ],
  exit: { x: 2416, y: 192, w: 36, h: 56 },
};
