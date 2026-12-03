import type { Level } from "../model.ts";

/** Fern Gully · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const FERN_GULLY: Level = {
  id: "fern-gully",
  title: "Fern Gully",
  intro:
    "Shallow water under fern banks. Leap the frogs, cross the mud with a landing you can see, and take the vine to the upper walk.",
  palette: {
    skyTop: "#153027",
    skyMiddle: "#23473a",
    skyBottom: "#54795f",
    sun: "#e8f0b8",
    ridges: ["#2f5142", "#26453a", "#1c362e"],
    platform: "#33443c",
    platformTop: "#dbe3bb",
    platformMark: "#efe6bd",
    platformSeam: "#4a584a",
    cloth: "#3f6b4a",
    clothShadow: "#2a4a33",
    hazard: "#0d221d",
    checkpoint: "#ffe08a",
    exit: "#e8e2a8",
    exitWindow: "#7fbf9a",
    stamp: "#ffd982",
  },
  scenery: [
    {
      kind: "rect",
      x: 180,
      y: 128,
      w: 120,
      h: 118,
      color: "#2a4b3c",
      parallax: 0.14,
    },
    {
      kind: "line",
      x: 620,
      y: 156,
      w: 210,
      h: 5,
      color: "#6b9a72",
      parallax: 0.22,
    },
    {
      kind: "rect",
      x: 1240,
      y: 100,
      w: 130,
      h: 146,
      color: "#26453a",
      parallax: 0.18,
    },
    {
      kind: "line",
      x: 2000,
      y: 140,
      w: 240,
      h: 5,
      color: "#6b9a72",
      parallax: 0.26,
    },
    {
      kind: "rect",
      x: 2900,
      y: 88,
      w: 120,
      h: 158,
      color: "#2a4b3c",
      parallax: 0.16,
    },
    {
      kind: "rect",
      x: 3800,
      y: 110,
      w: 110,
      h: 136,
      color: "#26453a",
      parallax: 0.2,
    },
  ],
  width: 4420,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 320, h: 22, solid: true },
    { x: 200, y: 196, w: 60, h: 12 }, // Fern bank: frog teaching
    { x: 370, y: 248, w: 330, h: 22, solid: true }, // Fern bank: frog teaching
    { x: 760, y: 248, w: 400, h: 22, solid: true }, // Shallows: mud and gaps
    { x: 1220, y: 248, w: 280, h: 22, solid: true }, // Shallows: mud and gaps
    { x: 1560, y: 248, w: 180, h: 22, solid: true }, // Upper walk: vine to the high line
    { x: 1740, y: 220, w: 80, h: 22, solid: true }, // Upper walk: vine to the high line
    { x: 1740, y: 140, w: 240, h: 22, solid: true }, // Upper walk: vine to the high line
    { x: 2040, y: 160, w: 260, h: 22, solid: true }, // Upper walk: vine to the high line
    { x: 2370, y: 180, w: 330, h: 22, solid: true }, // Moth lane
    { x: 2770, y: 210, w: 430, h: 22, solid: true }, // Moth lane
    { x: 3260, y: 248, w: 440, h: 22, solid: true }, // Gully mouth
    { x: 3770, y: 232, w: 350, h: 22, solid: true }, // Gully mouth
    { x: 4180, y: 248, w: 240, h: 22, solid: true }, // Gully mouth
  ],
  hazards: [
    { x: 320, w: 50 },
    { x: 700, w: 60 },
    { x: 1160, w: 60 },
    { x: 1500, w: 60 },
    { x: 1980, w: 60 },
    { x: 2300, w: 70 },
    { x: 2700, w: 70 },
    { x: 3200, w: 60 },
    { x: 3700, w: 70 },
    { x: 4120, w: 60 },
  ],
  checkpoints: [
    { id: "fern-gully-lantern-1", x: 120, y: 248 },
    { id: "fern-gully-lantern-2", x: 2100, y: 160 },
    { id: "fern-gully-lantern-3", x: 3100, y: 210 },
  ],
  stamps: [
    { id: "fern-gully-stamp-1", x: 230, y: 166 },
    { id: "fern-gully-stamp-2", x: 1900, y: 110 },
    { id: "fern-gully-stamp-3", x: 2790, y: 170 },
  ],
  enemies: [
    { kind: "frog-leaper", x: 540, y: 248, range: 45 },
    { kind: "spore-moth", x: 2535, y: 180, range: 60 },
    { kind: "spore-moth", x: 2985, y: 210, range: 55 },
    { kind: "frog-leaper", x: 3480, y: 248, range: 60 },
    { kind: "spore-moth", x: 3945, y: 232, range: 50 },
  ],
  powerUps: [{ kind: "sail", x: 1300, y: 200 }],
  exit: { x: 4330, y: 192, w: 36, h: 56 },
  muds: [{ x: 800, y: 240, w: 260, h: 18 }],
  vines: [{ x: 1680, y: 110, w: 60, h: 138 }],
};
