import type { Level } from "../model.ts";

/** Saltglass Lighthouse · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const SALTGLASS_LIGHTHOUSE: Level = {
  id: "saltglass-lighthouse",
  title: "Saltglass Lighthouse",
  intro:
    "Climb the brass stair, cross the spray arch, and hold the lamp room. Everything you learned on the coast is on the way up.",
  palette: {
    skyTop: "#e9a552",
    skyMiddle: "#f8cf9e",
    skyBottom: "#7fbfc2",
    sun: "#fff2c4",
    ridges: ["#8a7458", "#6d5c49", "#544737"],
    platform: "#3d3a33",
    platformTop: "#f2dda9",
    platformMark: "#ffe9bd",
    platformSeam: "#6b6152",
    cloth: "#c9663f",
    clothShadow: "#8f452c",
    hazard: "#1f7683",
    checkpoint: "#ffd98a",
    exit: "#f9d68f",
    exitWindow: "#7fc9b8",
    stamp: "#ffcf6f",
  },
  scenery: [
    {
      kind: "rect",
      x: 150,
      y: 96,
      w: 70,
      h: 152,
      color: "#57493a",
      parallax: 0.1,
    },
    {
      kind: "line",
      x: 150,
      y: 96,
      w: 70,
      h: 6,
      color: "#e8d5a8",
      parallax: 0.1,
    },
    {
      kind: "rect",
      x: 640,
      y: 110,
      w: 56,
      h: 138,
      color: "#4c4033",
      parallax: 0.14,
    },
    {
      kind: "rect",
      x: 1160,
      y: 88,
      w: 64,
      h: 160,
      color: "#57493a",
      parallax: 0.12,
    },
    {
      kind: "line",
      x: 1160,
      y: 88,
      w: 64,
      h: 6,
      color: "#e8d5a8",
      parallax: 0.12,
    },
    {
      kind: "rect",
      x: 1860,
      y: 104,
      w: 60,
      h: 144,
      color: "#4c4033",
      parallax: 0.16,
    },
    {
      kind: "rect",
      x: 2520,
      y: 80,
      w: 70,
      h: 168,
      color: "#57493a",
      parallax: 0.13,
    },
    {
      kind: "line",
      x: 2520,
      y: 80,
      w: 70,
      h: 6,
      color: "#e8d5a8",
      parallax: 0.13,
    },
  ],
  width: 3480,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 560, h: 22, solid: true }, // Lamp stair: boarding lift
    { x: 636, y: 178, w: 184, h: 22, solid: true }, // Lamp stair: boarding lift
    { x: 930, y: 150, w: 190, h: 22, solid: true }, // Spray arch: updraft crossing
    { x: 1120, y: 150, w: 120, h: 8, solid: true, drift: 34 }, // Drift plank: flush crossing
    { x: 1240, y: 178, w: 260, h: 22, solid: true }, // Drift plank: flush crossing
    { x: 1500, y: 200, w: 750, h: 22, solid: true }, // Surge gallery
    { x: 1600, y: 156, w: 80, h: 12 }, // Surge gallery
    { x: 1740, y: 140, w: 80, h: 12 }, // Surge gallery
    { x: 1880, y: 156, w: 80, h: 12 }, // Surge gallery
    { x: 2250, y: 200, w: 90, h: 22, solid: true }, // Spinner stair
    { x: 2380, y: 170, w: 140, h: 22, solid: true }, // Spinner stair
    { x: 2560, y: 140, w: 140, h: 22, solid: true }, // Spinner stair
    { x: 2740, y: 170, w: 160, h: 22, solid: true }, // Spinner stair
    { x: 2960, y: 200, w: 340, h: 22, solid: true }, // Lamp room
    { x: 3100, y: 200, w: 100, h: 8, solid: true, drift: 26 }, // Lamp room
    { x: 3300, y: 200, w: 180, h: 22, solid: true }, // Lamp room
  ],
  hazards: [
    { x: 560, w: 76 },
    { x: 820, w: 110 },
    { x: 1120, w: 120 },
    { x: 2340, w: 40 },
    { x: 2520, w: 40 },
    { x: 2700, w: 40 },
    { x: 2900, w: 60 },
  ],
  checkpoints: [
    { id: "saltglass-lighthouse-lantern-1", x: 320, y: 248 },
    { id: "saltglass-lighthouse-lantern-2", x: 700, y: 178 },
    { id: "saltglass-lighthouse-lantern-3", x: 2000, y: 200 },
    { id: "saltglass-lighthouse-lantern-4", x: 3020, y: 200 },
  ],
  stamps: [
    { id: "saltglass-lighthouse-stamp-1", x: 1000, y: 120 },
    { id: "saltglass-lighthouse-stamp-2", x: 1780, y: 108 },
    { id: "saltglass-lighthouse-stamp-3", x: 2660, y: 76 },
  ],
  enemies: [
    { kind: "gull-diver", x: 1340, y: 178, range: 60 },
    { kind: "shell-spinner", x: 2450, y: 170, range: 55 },
    { kind: "shell-spinner", x: 2630, y: 140, range: 52 },
  ],
  powerUps: [
    { kind: "sail", x: 960, y: 118 },
    { kind: "guard", x: 3160, y: 168 },
  ],
  exit: { x: 3380, y: 144, w: 36, h: 56 },
  lifts: [{ x: 560, y: 248, w: 76, h: 12, travelY: 70, period: 7 }],
  updrafts: [{ x: 820, y: 60, w: 110, h: 140, strength: 150 }],
  surges: [{ x: 1560, y: 60, w: 340, h: 110, strength: -110, period: 4.4 }],
};
