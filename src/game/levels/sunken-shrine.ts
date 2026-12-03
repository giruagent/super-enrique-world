import type { Level } from "../model.ts";

/** Sunken Shrine · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const SUNKEN_SHRINE: Level = {
  id: "sunken-shrine",
  title: "Sunken Shrine",
  intro:
    "Flooded stairs and a root shaft. Mud shortens the jump, vines shorten the climb, and the idol hall keeps its pods closed until they open.",
  palette: {
    skyTop: "#101f22",
    skyMiddle: "#1c3336",
    skyBottom: "#3f5f52",
    sun: "#e8f0b8",
    ridges: ["#243a37", "#1c302f", "#142524"],
    platform: "#33413c",
    platformTop: "#cfd8b0",
    platformMark: "#e7eec6",
    platformSeam: "#4b5a4f",
    cloth: "#3d6350",
    clothShadow: "#27453a",
    hazard: "#0a1a1e",
    checkpoint: "#ffd98a",
    exit: "#e8e2a8",
    exitWindow: "#7fbf9a",
    stamp: "#ffd982",
  },
  scenery: [
    {
      kind: "rect",
      x: 160,
      y: 92,
      w: 130,
      h: 154,
      color: "#243a37",
      parallax: 0.12,
    },
    {
      kind: "line",
      x: 700,
      y: 150,
      w: 210,
      h: 5,
      color: "#7fae8a",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 1300,
      y: 80,
      w: 110,
      h: 166,
      color: "#1c302f",
      parallax: 0.16,
    },
    {
      kind: "line",
      x: 2100,
      y: 136,
      w: 230,
      h: 5,
      color: "#7fae8a",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 3000,
      y: 96,
      w: 140,
      h: 150,
      color: "#243a37",
      parallax: 0.18,
    },
    {
      kind: "rect",
      x: 3900,
      y: 84,
      w: 120,
      h: 162,
      color: "#1c302f",
      parallax: 0.14,
    },
  ],
  width: 4560,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 300, h: 22, solid: true },
    { x: 360, y: 230, w: 300, h: 22, solid: true }, // Flooded stair
    { x: 720, y: 248, w: 80, h: 22, solid: true }, // Flooded stair
    { x: 860, y: 248, w: 200, h: 22, solid: true }, // Vine shaft
    { x: 1060, y: 120, w: 240, h: 22, solid: true }, // Vine shaft
    { x: 1360, y: 160, w: 240, h: 22, solid: true }, // Vine shaft
    { x: 1640, y: 180, w: 420, h: 22, solid: true }, // Idol hall
    { x: 2120, y: 170, w: 240, h: 22, solid: true }, // Descent: lashes
    { x: 2420, y: 200, w: 240, h: 22, solid: true }, // Descent: lashes
    { x: 2400, y: 150, w: 60, h: 12 }, // Descent: lashes
    { x: 2720, y: 230, w: 260, h: 22, solid: true }, // Descent: lashes
    { x: 3040, y: 200, w: 320, h: 22, solid: true }, // Beacon door
    { x: 3420, y: 230, w: 300, h: 22, solid: true }, // Beacon door
    { x: 3500, y: 180, w: 64, h: 12 }, // Beacon door
    { x: 3780, y: 248, w: 780, h: 22, solid: true }, // Beacon door
  ],
  hazards: [
    { x: 300, w: 60 },
    { x: 660, w: 60 },
    { x: 800, w: 60 },
    { x: 1300, w: 60 },
    { x: 1600, w: 40 },
    { x: 2060, w: 60 },
    { x: 2360, w: 60 },
    { x: 2660, w: 60 },
    { x: 2980, w: 60 },
    { x: 3360, w: 60 },
    { x: 3720, w: 60 },
  ],
  checkpoints: [
    { id: "sunken-shrine-lantern-1", x: 1420, y: 160 },
    { id: "sunken-shrine-lantern-2", x: 2020, y: 180 },
  ],
  stamps: [
    { id: "sunken-shrine-stamp-1", x: 1160, y: 96 },
    { id: "sunken-shrine-stamp-2", x: 2430, y: 90 },
    { id: "sunken-shrine-stamp-3", x: 3532, y: 150 },
  ],
  enemies: [
    { kind: "thorn-pod", x: 1800, y: 180, range: 6 },
    { kind: "beetle-charger", x: 1950, y: 180, range: 60 },
    { kind: "vine-lash", x: 2230, y: 170, range: 1 },
    { kind: "vine-lash", x: 2530, y: 200, range: 1 },
  ],
  powerUps: [],
  exit: { x: 4440, y: 192, w: 36, h: 56 },
  muds: [
    { x: 60, y: 240, w: 150, h: 18 },
    { x: 400, y: 240, w: 170, h: 18 },
    { x: 3100, y: 240, w: 170, h: 18 },
    { x: 3900, y: 240, w: 240, h: 18 },
  ],
  vines: [{ x: 1000, y: 90, w: 60, h: 158 }],
};
