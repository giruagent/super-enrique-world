import type { Level } from "../model.ts";

/**
 * Spun Sugar Tower is Candy World's fourth route. It turns the remaining
 * catalog enemies into vertical timing lessons: a lollipop guard rotates its
 * face, meringue blocks a doorway, wafer gliders cross the upper air, cotton
 * drifters pause over gaps, and jawbreakers bounce along the tower decks.
 */
export const SPUN_SUGAR_TOWER: Level = {
  id: "spun-sugar-tower",
  title: "Spun Sugar Tower",
  intro:
    "Read the lollipop face before you stomp, let the meringue deflate, and cross above the wafer gliders. The tower rewards a careful climb.",
  palette: {
    skyTop: "#241b3f",
    skyMiddle: "#5b3f6e",
    skyBottom: "#e3a0b1",
    sun: "#ffe6b0",
    ridges: ["#4a355f", "#3b2b50", "#2d2241"],
    platform: "#4b3454",
    platformTop: "#f6d1b0",
    platformMark: "#fff0cf",
    platformSeam: "#76537a",
    cloth: "#c46f9b",
    clothShadow: "#84466e",
    hazard: "#c25f72",
    checkpoint: "#ffe19b",
    exit: "#f9d79a",
    exitWindow: "#7c9c8d",
    stamp: "#ffd47f",
  },
  scenery: [
    {
      kind: "rect",
      x: 80,
      y: 80,
      w: 136,
      h: 132,
      color: "#3e2c52",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 460,
      y: 96,
      w: 118,
      h: 118,
      color: "#4a345c",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 900,
      y: 72,
      w: 150,
      h: 140,
      color: "#3e2c52",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 1340,
      y: 90,
      w: 128,
      h: 124,
      color: "#4a345c",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 1780,
      y: 78,
      w: 144,
      h: 136,
      color: "#3e2c52",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 2220,
      y: 94,
      w: 126,
      h: 122,
      color: "#4a345c",
      parallax: 0.24,
    },
  ],
  width: 2520,
  spawn: { x: 42, y: 226 },
  platforms: [
    // Tower quays close together as the route climbs.
    { x: 0, y: 248, w: 460, h: 22, solid: true },
    { x: 520, y: 248, w: 380, h: 22, solid: true },
    { x: 960, y: 248, w: 360, h: 22, solid: true },
    { x: 1380, y: 248, w: 360, h: 22, solid: true },
    { x: 1800, y: 248, w: 340, h: 22, solid: true },
    { x: 2200, y: 248, w: 320, h: 22, solid: true },
    // First gummy lands on the spun balcony and teaches the drop back.
    { x: 300, y: 248, w: 56, h: 6, rebound: 335 },
    { x: 380, y: 184, w: 90, h: 12 },
    // Mid-tower cooling steps carry the second stamp.
    { x: 980, y: 200, w: 90, h: 12 },
    { x: 1100, y: 152, w: 90, h: 12 },
    // A second gummy crosses the wafer gap into the upper gallery.
    { x: 1680, y: 248, w: 56, h: 6, rebound: 335 },
    { x: 1750, y: 184, w: 100, h: 12 },
    // Crown steps carry the last stamp above the tower exit.
    { x: 1960, y: 200, w: 90, h: 12 },
    { x: 2080, y: 152, w: 100, h: 12 },
  ],
  hazards: [
    { x: 460, w: 60 },
    { x: 900, w: 60 },
    { x: 1320, w: 60 },
    { x: 1740, w: 60 },
    { x: 2140, w: 60 },
  ],
  checkpoints: [
    { id: "spun-sugar-tower-lantern-1", x: 990, y: 248 },
    { id: "spun-sugar-tower-lantern-2", x: 2000, y: 248 },
  ],
  stamps: [
    { id: "spun-sugar-tower-stamp-1", x: 450, y: 118 },
    { id: "spun-sugar-tower-stamp-2", x: 1030, y: 166 },
    { id: "spun-sugar-tower-stamp-3", x: 2010, y: 166 },
  ],
  enemies: [
    { kind: "lollipop-sentry", x: 600, y: 248, range: 20 },
    { kind: "meringue-puffer", x: 790, y: 248, range: 16 },
    { kind: "wafer-glider", x: 930, y: 248, range: 20 },
    { kind: "jawbreaker-skipper", x: 1060, y: 248, range: 24 },
    { kind: "cotton-drifter", x: 1350, y: 248, range: 22 },
    { kind: "wafer-glider", x: 1570, y: 248, range: 26 },
    { kind: "lollipop-sentry", x: 1900, y: 248, range: 20 },
    { kind: "meringue-puffer", x: 2280, y: 248, range: 16 },
    { kind: "jawbreaker-skipper", x: 2410, y: 248, range: 18 },
    { kind: "meringue-puffer", x: 1145, y: 152, range: 8 },
    { kind: "lollipop-sentry", x: 2130, y: 152, range: 8 },
  ],
  powerUps: [
    { kind: "guard", x: 1120, y: 130 },
    { kind: "spring", x: 2120, y: 130 },
  ],
  exit: { x: 2454, y: 192, w: 36, h: 56 },
};
