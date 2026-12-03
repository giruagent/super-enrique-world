import type { Level } from "../model.ts";

/** Driftwood Row · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const DRIFTWOOD_ROW: Level = {
  id: "driftwood-row",
  title: "Driftwood Row",
  intro:
    "Ride the rafts between the piers, hand off between tide planks, and wait for the spinner's opening instead of forcing the turn.",
  palette: {
    skyTop: "#f2ae55",
    skyMiddle: "#ffd39a",
    skyBottom: "#8fd2cf",
    sun: "#fff2c4",
    ridges: ["#c9a074", "#b8865c", "#a06f4d"],
    platform: "#4a3a30",
    platformTop: "#f0d3a0",
    platformMark: "#ffeec8",
    platformSeam: "#7a5c44",
    cloth: "#d9744f",
    clothShadow: "#a44a3e",
    hazard: "#278f96",
    checkpoint: "#ffd98a",
    exit: "#f9d68f",
    exitWindow: "#7fc9b8",
    stamp: "#ffcf6f",
  },
  scenery: [
    {
      kind: "line",
      x: 120,
      y: 190,
      w: 200,
      h: 4,
      color: "#7d5c40",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 420,
      y: 168,
      w: 90,
      h: 80,
      color: "#8a6544",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 980,
      y: 156,
      w: 76,
      h: 92,
      color: "#7b5a3e",
      parallax: 0.2,
    },
    {
      kind: "line",
      x: 1560,
      y: 182,
      w: 240,
      h: 4,
      color: "#86603f",
      parallax: 0.28,
    },
    {
      kind: "rect",
      x: 2180,
      y: 160,
      w: 100,
      h: 88,
      color: "#8a6544",
      parallax: 0.22,
    },
    {
      kind: "rect",
      x: 2980,
      y: 150,
      w: 90,
      h: 98,
      color: "#7b5a3e",
      parallax: 0.18,
    },
  ],
  width: 3380,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 300, h: 22, solid: true }, // Pier head: raft boarding
    { x: 360, y: 248, w: 340, h: 22, solid: true }, // Pier head: raft boarding
    { x: 1000, y: 248, w: 240, h: 22, solid: true }, // Pier head: raft boarding
    { x: 1300, y: 248, w: 220, h: 22, solid: true }, // Plank chain: hand-off
    { x: 1340, y: 248, w: 110, h: 8, solid: true, drift: 40 }, // Plank chain: hand-off
    { x: 1520, y: 248, w: 130, h: 8, solid: true, drift: 48 }, // Plank chain: hand-off
    { x: 1650, y: 248, w: 170, h: 22, solid: true }, // Plank chain: hand-off
    { x: 1420, y: 160, w: 90, h: 12 }, // Plank chain: hand-off
    { x: 1820, y: 248, w: 200, h: 22, solid: true }, // Gull row
    { x: 2090, y: 232, w: 180, h: 22, solid: true }, // Gull row
    { x: 2340, y: 248, w: 220, h: 22, solid: true }, // Gull row
    { x: 2620, y: 248, w: 240, h: 22, solid: true }, // Spinner turn
    { x: 2790, y: 180, w: 80, h: 12 }, // Spinner turn
    { x: 3080, y: 170, w: 64, h: 12 }, // Lampward
    { x: 2920, y: 214, w: 240, h: 22, solid: true }, // Lampward
    { x: 3230, y: 232, w: 150, h: 22, solid: true }, // Lampward
  ],
  hazards: [
    { x: 300, w: 60 },
    { x: 700, w: 300 },
    { x: 1240, w: 60 },
    { x: 1520, w: 130 },
    { x: 2020, w: 70 },
    { x: 2270, w: 70 },
    { x: 2560, w: 60 },
    { x: 2860, w: 60 },
    { x: 3160, w: 70 },
  ],
  checkpoints: [
    { id: "driftwood-row-lantern-1", x: 180, y: 248 },
    { id: "driftwood-row-lantern-2", x: 1700, y: 248 },
    { id: "driftwood-row-lantern-3", x: 2400, y: 248 },
  ],
  stamps: [
    { id: "driftwood-row-stamp-1", x: 1462, y: 124 },
    { id: "driftwood-row-stamp-2", x: 3112, y: 120 },
    { id: "driftwood-row-stamp-3", x: 3160, y: 190 },
  ],
  enemies: [
    { kind: "sand-crab", x: 560, y: 248, range: 60 },
    { kind: "gull-diver", x: 1120, y: 248, range: 55 },
    { kind: "shell-spinner", x: 1920, y: 248, range: 58 },
    { kind: "gull-diver", x: 2180, y: 232, range: 50 },
    { kind: "shell-spinner", x: 2740, y: 248, range: 55 },
    { kind: "gull-diver", x: 3040, y: 214, range: 60 },
  ],
  powerUps: [
    { kind: "sail", x: 1450, y: 196 },
    { kind: "guard", x: 3000, y: 186 },
  ],
  exit: { x: 3300, y: 176, w: 36, h: 56 },
  ferries: [{ x: 706, y: 248, w: 72, h: 12, travel: 220, period: 6 }],
};
