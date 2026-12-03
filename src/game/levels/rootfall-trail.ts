import type { Level } from "../model.ts";

/** Rootfall Trail · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const ROOTFALL_TRAIL: Level = {
  id: "rootfall-trail",
  title: "Rootfall Trail",
  intro:
    "The trail leaves the coast and sinks into root and mud. Read a beetle's wind-up, learn the mud drag, then hold Jump on a vine to climb to the root walk.",
  palette: {
    skyTop: "#14261c",
    skyMiddle: "#1f3a2a",
    skyBottom: "#4a6b4a",
    sun: "#e8f0b8",
    ridges: ["#2b4433", "#223a2c", "#1a2e24"],
    platform: "#2f3a33",
    platformTop: "#d9d3a6",
    platformMark: "#efe6bd",
    platformSeam: "#4a584a",
    cloth: "#3f6b4a",
    clothShadow: "#2a4a33",
    hazard: "#0b1a17",
    checkpoint: "#ffe08a",
    exit: "#e8e2a8",
    exitWindow: "#7fbf9a",
    stamp: "#ffd982",
  },
  scenery: [
    {
      kind: "rect",
      x: 240,
      y: 120,
      w: 130,
      h: 126,
      color: "#274232",
      parallax: 0.16,
    },
    {
      kind: "line",
      x: 700,
      y: 168,
      w: 200,
      h: 5,
      color: "#5f8a5a",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 1180,
      y: 104,
      w: 110,
      h: 142,
      color: "#2d4a37",
      parallax: 0.2,
    },
    {
      kind: "line",
      x: 1900,
      y: 150,
      w: 220,
      h: 5,
      color: "#5f8a5a",
      parallax: 0.26,
    },
    {
      kind: "rect",
      x: 2600,
      y: 96,
      w: 140,
      h: 150,
      color: "#274232",
      parallax: 0.14,
    },
    {
      kind: "rect",
      x: 3600,
      y: 112,
      w: 120,
      h: 134,
      color: "#2d4a37",
      parallax: 0.22,
    },
  ],
  width: 4450,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 300, h: 22, solid: true },
    { x: 346, y: 248, w: 274, h: 22, solid: true }, // Root shelf: beetle teaching
    { x: 680, y: 248, w: 640, h: 22, solid: true }, // First mud: drag teaching
    { x: 1040, y: 200, w: 60, h: 12 }, // First mud: drag teaching
    { x: 1390, y: 248, w: 170, h: 22, solid: true }, // Vine column: climb teaching
    { x: 1560, y: 140, w: 220, h: 22, solid: true }, // Vine column: climb teaching
    { x: 1800, y: 200, w: 220, h: 22, solid: true }, // Vine column: climb teaching
    { x: 2080, y: 248, w: 480, h: 22, solid: true }, // Gully run: mud and gaps
    { x: 2630, y: 232, w: 270, h: 22, solid: true }, // Gully run: mud and gaps
    { x: 2960, y: 248, w: 140, h: 22, solid: true }, // Gully run: mud and gaps
    { x: 3170, y: 248, w: 430, h: 22, solid: true }, // Trail end: hold the rhythm
    { x: 3670, y: 232, w: 330, h: 22, solid: true }, // Trail end: hold the rhythm
    { x: 3690, y: 196, w: 70, h: 12 }, // Trail end: hold the rhythm
    { x: 4070, y: 248, w: 380, h: 22, solid: true }, // Trail end: hold the rhythm
  ],
  hazards: [
    { x: 300, w: 46 },
    { x: 620, w: 60 },
    { x: 1320, w: 70 },
    { x: 1780, w: 20 },
    { x: 2020, w: 60 },
    { x: 2560, w: 70 },
    { x: 2900, w: 60 },
    { x: 3100, w: 70 },
    { x: 3600, w: 70 },
    { x: 4000, w: 70 },
  ],
  checkpoints: [
    { id: "rootfall-trail-lantern-1", x: 1260, y: 248 },
    { id: "rootfall-trail-lantern-2", x: 1900, y: 200 },
    { id: "rootfall-trail-lantern-3", x: 3020, y: 248 },
  ],
  stamps: [
    { id: "rootfall-trail-stamp-1", x: 1070, y: 170 },
    { id: "rootfall-trail-stamp-2", x: 1700, y: 86 },
    { id: "rootfall-trail-stamp-3", x: 3725, y: 170 },
  ],
  enemies: [
    { kind: "beetle-charger", x: 480, y: 248, range: 70 },
    { kind: "frog-leaper", x: 2750, y: 232, range: 40 },
    { kind: "beetle-charger", x: 3350, y: 248, range: 80 },
    { kind: "spore-moth", x: 3835, y: 232, range: 50 },
  ],
  powerUps: [{ kind: "guard", x: 2900, y: 200 }],
  exit: { x: 4360, y: 192, w: 36, h: 56 },
  muds: [
    { x: 720, y: 240, w: 300, h: 18 },
    { x: 2140, y: 240, w: 300, h: 18 },
  ],
  vines: [{ x: 1500, y: 100, w: 60, h: 148 }],
};
