import type { Level } from "../model.ts";

/** Tidepool Terrace · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const TIDEPOOL_TERRACE: Level = {
  id: "tidepool-terrace",
  title: "Tidepool Terrace",
  intro:
    "Wait out the urchin spines, ride the shore surge, and cross the deep pools where the jellies drift.",
  palette: {
    skyTop: "#edb25f",
    skyMiddle: "#f9d6ab",
    skyBottom: "#93c6c4",
    sun: "#fff2c4",
    ridges: ["#6f7b74", "#55605d", "#3f4a49"],
    platform: "#39403f",
    platformTop: "#e8d8ae",
    platformMark: "#cfc096",
    platformSeam: "#5a6360",
    cloth: "#e0745c",
    clothShadow: "#a44a3e",
    hazard: "#237f8b",
    checkpoint: "#ffd98a",
    exit: "#f9d68f",
    exitWindow: "#7fc9b8",
    stamp: "#ffcf6f",
  },
  scenery: [
    {
      kind: "rect",
      x: 260,
      y: 164,
      w: 110,
      h: 84,
      color: "#3f4a49",
      parallax: 0.18,
    },
    {
      kind: "rect",
      x: 700,
      y: 150,
      w: 130,
      h: 98,
      color: "#47524f",
      parallax: 0.22,
    },
    {
      kind: "line",
      x: 1180,
      y: 186,
      w: 190,
      h: 4,
      color: "#e8d8ae",
      parallax: 0.26,
    },
    {
      kind: "rect",
      x: 1900,
      y: 140,
      w: 120,
      h: 108,
      color: "#3f4a49",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 2600,
      y: 156,
      w: 140,
      h: 92,
      color: "#47524f",
      parallax: 0.24,
    },
    {
      kind: "line",
      x: 3180,
      y: 180,
      w: 200,
      h: 4,
      color: "#e8d8ae",
      parallax: 0.28,
    },
  ],
  width: 3520,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 360, h: 22, solid: true }, // Pool shelf: urchin teaching
    { x: 420, y: 248, w: 340, h: 22, solid: true }, // Pool shelf: urchin teaching
    { x: 760, y: 248, w: 740, h: 22, solid: true }, // Surge room: dry floor teaching
    { x: 820, y: 196, w: 80, h: 12 }, // Surge room: dry floor teaching
    { x: 980, y: 180, w: 80, h: 12 }, // Surge room: dry floor teaching
    { x: 1140, y: 196, w: 80, h: 12 }, // Surge room: dry floor teaching
    { x: 1500, y: 232, w: 80, h: 22, solid: true }, // Basalt steps
    { x: 1626, y: 214, w: 80, h: 22, solid: true }, // Basalt steps
    { x: 1752, y: 196, w: 80, h: 22, solid: true }, // Basalt steps
    { x: 1878, y: 178, w: 80, h: 22, solid: true }, // Basalt steps
    { x: 2004, y: 196, w: 86, h: 22, solid: true }, // Basalt steps
    { x: 2136, y: 214, w: 84, h: 22, solid: true }, // Basalt steps
    { x: 2266, y: 232, w: 94, h: 22, solid: true }, // Basalt steps
    { x: 2400, y: 248, w: 120, h: 22, solid: true }, // Pool crossing: jellies
    { x: 2570, y: 248, w: 80, h: 22, solid: true }, // Pool crossing: jellies
    { x: 2720, y: 248, w: 280, h: 22, solid: true }, // Pool crossing: jellies
    { x: 3060, y: 248, w: 460, h: 22, solid: true }, // Terrace gate
  ],
  hazards: [
    { x: 360, w: 60 },
    { x: 1580, w: 46 },
    { x: 1706, w: 46 },
    { x: 1832, w: 46 },
    { x: 1958, w: 46 },
    { x: 2090, w: 46 },
    { x: 2220, w: 46 },
    { x: 2360, w: 40 },
    { x: 2520, w: 50 },
    { x: 2650, w: 70 },
    { x: 3000, w: 60 },
  ],
  checkpoints: [
    { id: "tidepool-terrace-lantern-1", x: 120, y: 248 },
    { id: "tidepool-terrace-lantern-2", x: 2050, y: 196 },
    { id: "tidepool-terrace-lantern-3", x: 2850, y: 248 },
  ],
  stamps: [
    { id: "tidepool-terrace-stamp-1", x: 1020, y: 150 },
    { id: "tidepool-terrace-stamp-2", x: 1830, y: 140 },
    { id: "tidepool-terrace-stamp-3", x: 2610, y: 206 },
  ],
  enemies: [
    { kind: "urchin-warden", x: 250, y: 248, range: 60 },
    { kind: "urchin-warden", x: 620, y: 248, range: 60 },
    { kind: "jelly-drifter", x: 1740, y: 214, range: 28 },
    { kind: "jelly-drifter", x: 2685, y: 248, range: 25 },
    { kind: "urchin-warden", x: 3200, y: 248, range: 70 },
  ],
  powerUps: [
    { kind: "spring", x: 310, y: 196 },
    { kind: "guard", x: 3300, y: 200 },
  ],
  exit: { x: 3420, y: 192, w: 36, h: 56 },
  surges: [
    { x: 800, y: 140, w: 660, h: 108, strength: 120, period: 3.2 },
    { x: 3120, y: 150, w: 340, h: 100, strength: 90, period: 4 },
  ],
};
