import type { Level } from "../model.ts";

/** Foamstep Beach · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const FOAMSTEP_BEACH: Level = {
  id: "foamstep-beach",
  title: "Foamstep Beach",
  intro:
    "Low tide leaves a coral stair to the signal. Learn the tide plank, then read the crabs and gulls before the saltwash.",
  palette: {
    skyTop: "#f6b95e",
    skyMiddle: "#ffdca6",
    skyBottom: "#a9dfd8",
    sun: "#fff2c4",
    ridges: ["#e8c48f", "#d9b184", "#c79d78"],
    platform: "#5c4a3f",
    platformTop: "#f7e0ae",
    platformMark: "#ffeec8",
    platformSeam: "#8a6a52",
    cloth: "#e0745c",
    clothShadow: "#a44a3e",
    hazard: "#2f9fa6",
    checkpoint: "#ffd98a",
    exit: "#f9d68f",
    exitWindow: "#7fc9b8",
    stamp: "#ffcf6f",
  },
  scenery: [
    {
      kind: "rect",
      x: 220,
      y: 150,
      w: 120,
      h: 96,
      color: "#e2bd93",
      parallax: 0.16,
    },
    {
      kind: "rect",
      x: 640,
      y: 132,
      w: 96,
      h: 112,
      color: "#d8ae86",
      parallax: 0.2,
    },
    {
      kind: "line",
      x: 980,
      y: 176,
      w: 150,
      h: 4,
      color: "#f6e2bd",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 1420,
      y: 140,
      w: 130,
      h: 104,
      color: "#dfb78e",
      parallax: 0.18,
    },
    {
      kind: "rect",
      x: 2080,
      y: 120,
      w: 110,
      h: 126,
      color: "#d3a982",
      parallax: 0.22,
    },
    {
      kind: "line",
      x: 2700,
      y: 168,
      w: 180,
      h: 4,
      color: "#f4dfb8",
      parallax: 0.26,
    },
    {
      kind: "rect",
      x: 3060,
      y: 132,
      w: 140,
      h: 100,
      color: "#e5c095",
      parallax: 0.2,
    },
  ],
  width: 3400,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 240, h: 22, solid: true }, // Arrival: broad coral terrace
    { x: 96, y: 248, w: 56, h: 6, rebound: 320 }, // Arrival: broad coral terrace
    { x: 340, y: 196, w: 64, h: 12 }, // Arrival: broad coral terrace
    { x: 286, y: 248, w: 274, h: 22, solid: true }, // Arrival: broad coral terrace
    { x: 612, y: 232, w: 196, h: 22, solid: true }, // Surf line: three readable gaps
    { x: 858, y: 214, w: 168, h: 22, solid: true }, // Surf line: three readable gaps
    { x: 1078, y: 248, w: 102, h: 22, solid: true }, // Surf line: three readable gaps
    { x: 700, y: 188, w: 64, h: 12 }, // Surf line: three readable gaps
    { x: 1228, y: 248, w: 332, h: 22, solid: true }, // Drift walk: tide planks
    { x: 1300, y: 248, w: 110, h: 8, solid: true, drift: 36 }, // Drift walk: tide planks
    { x: 1560, y: 248, w: 100, h: 8, solid: true, drift: 44 }, // Drift walk: tide planks
    { x: 1680, y: 248, w: 240, h: 22, solid: true }, // Drift walk: tide planks
    { x: 1968, y: 234, w: 74, h: 22, solid: true }, // Dune climb: stepped sand
    { x: 2088, y: 214, w: 74, h: 22, solid: true }, // Dune climb: stepped sand
    { x: 2208, y: 192, w: 74, h: 22, solid: true }, // Dune climb: stepped sand
    { x: 2328, y: 170, w: 80, h: 22, solid: true }, // Dune climb: stepped sand
    { x: 2454, y: 148, w: 106, h: 22, solid: true }, // Dune climb: stepped sand
    { x: 2630, y: 200, w: 200, h: 22, solid: true }, // Saltwash run: combined pressure
    { x: 2900, y: 214, w: 220, h: 22, solid: true }, // Saltwash run: combined pressure
    { x: 3190, y: 232, w: 210, h: 22, solid: true }, // Saltwash run: combined pressure
  ],
  hazards: [
    { x: 240, w: 46 },
    { x: 560, w: 52 },
    { x: 808, w: 50 },
    { x: 1026, w: 52 },
    { x: 1180, w: 48 },
    { x: 1560, w: 120 },
    { x: 1920, w: 48 },
    { x: 2042, w: 46 },
    { x: 2162, w: 46 },
    { x: 2282, w: 46 },
    { x: 2408, w: 46 },
    { x: 2560, w: 70 },
    { x: 2830, w: 70 },
    { x: 3120, w: 70 },
  ],
  checkpoints: [
    { id: "foamstep-beach-lantern-1", x: 1120, y: 248 },
    { id: "foamstep-beach-lantern-2", x: 1720, y: 248 },
    { id: "foamstep-beach-lantern-3", x: 2340, y: 170 },
  ],
  stamps: [
    { id: "foamstep-beach-stamp-1", x: 372, y: 170 },
    { id: "foamstep-beach-stamp-2", x: 732, y: 158 },
    { id: "foamstep-beach-stamp-3", x: 744, y: 110 },
  ],
  enemies: [
    { kind: "sand-crab", x: 423, y: 248, range: 70 },
    { kind: "gull-diver", x: 790, y: 214, range: 58 },
    { kind: "shell-spinner", x: 1790, y: 248, range: 78 },
    { kind: "jelly-drifter", x: 2185, y: 214, range: 28 },
    { kind: "sand-crab", x: 2730, y: 200, range: 70 },
    { kind: "gull-diver", x: 3010, y: 214, range: 55 },
  ],
  powerUps: [
    { kind: "overdrive", x: 1470, y: 200 },
    { kind: "overdrive", x: 2000, y: 196 },
    { kind: "guard", x: 2960, y: 180 },
  ],
  exit: { x: 3300, y: 176, w: 36, h: 56 },
};
