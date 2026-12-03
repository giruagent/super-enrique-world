import type { Level } from "../model.ts";

/** Thorn Terrace · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const THORN_TERRACE: Level = {
  id: "thorn-terrace",
  title: "Thorn Terrace",
  intro:
    "Stone terraces above thorn scrub. Wait for the pod petals and the lash arm, then climb the vines between terraces.",
  palette: {
    skyTop: "#2b2a17",
    skyMiddle: "#4a4326",
    skyBottom: "#7a7a4a",
    sun: "#f2f0b0",
    ridges: ["#4a4a2c", "#3a3a24", "#2b2b1b"],
    platform: "#3c3a2d",
    platformTop: "#e4dcaa",
    platformMark: "#f3ecc4",
    platformSeam: "#5a5540",
    cloth: "#6b6b34",
    clothShadow: "#2a4a33",
    hazard: "#14180f",
    checkpoint: "#ffe08a",
    exit: "#e8e2a8",
    exitWindow: "#7fbf9a",
    stamp: "#ffd982",
  },
  scenery: [
    {
      kind: "rect",
      x: 200,
      y: 110,
      w: 140,
      h: 136,
      color: "#3a3a24",
      parallax: 0.15,
    },
    {
      kind: "line",
      x: 760,
      y: 158,
      w: 220,
      h: 5,
      color: "#8a8a4a",
      parallax: 0.23,
    },
    {
      kind: "rect",
      x: 1500,
      y: 96,
      w: 120,
      h: 150,
      color: "#333320",
      parallax: 0.19,
    },
    {
      kind: "line",
      x: 2400,
      y: 144,
      w: 200,
      h: 5,
      color: "#8a8a4a",
      parallax: 0.25,
    },
    {
      kind: "rect",
      x: 3400,
      y: 104,
      w: 130,
      h: 142,
      color: "#3a3a24",
      parallax: 0.17,
    },
  ],
  width: 4620,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 300, h: 22, solid: true },
    { x: 350, y: 248, w: 450, h: 22, solid: true }, // Terrace steps: pod teaching
    { x: 430, y: 196, w: 60, h: 12 }, // Terrace steps: pod teaching
    { x: 860, y: 248, w: 740, h: 22, solid: true }, // Lash wall
    { x: 1150, y: 196, w: 60, h: 12 }, // Lash wall
    { x: 1660, y: 248, w: 180, h: 22, solid: true }, // Climb: terraces
    { x: 1840, y: 150, w: 320, h: 22, solid: true }, // Climb: terraces
    { x: 2230, y: 190, w: 270, h: 22, solid: true }, // Climb: terraces
    { x: 2540, y: 248, w: 280, h: 22, solid: true }, // Pod corridor
    { x: 2890, y: 232, w: 300, h: 22, solid: true }, // Pod corridor
    { x: 3260, y: 248, w: 140, h: 22, solid: true }, // Pod corridor
    { x: 3460, y: 248, w: 300, h: 22, solid: true }, // Terrace gate
    { x: 3830, y: 232, w: 240, h: 22, solid: true }, // Terrace gate
    { x: 4140, y: 248, w: 480, h: 22, solid: true }, // Terrace gate
    { x: 3900, y: 180, w: 64, h: 12 }, // Terrace gate
  ],
  hazards: [
    { x: 300, w: 50 },
    { x: 800, w: 60 },
    { x: 1600, w: 60 },
    { x: 2160, w: 70 },
    { x: 2500, w: 40 },
    { x: 2820, w: 70 },
    { x: 3190, w: 70 },
    { x: 3400, w: 60 },
    { x: 3760, w: 70 },
    { x: 4070, w: 70 },
  ],
  checkpoints: [
    { id: "thorn-terrace-lantern-1", x: 1000, y: 248 },
    { id: "thorn-terrace-lantern-2", x: 3320, y: 248 },
  ],
  stamps: [
    { id: "thorn-terrace-stamp-1", x: 1180, y: 166 },
    { id: "thorn-terrace-stamp-2", x: 2000, y: 116 },
    { id: "thorn-terrace-stamp-3", x: 3932, y: 150 },
  ],
  enemies: [
    { kind: "thorn-pod", x: 600, y: 248, range: 6 },
    { kind: "vine-lash", x: 1300, y: 248, range: 1 },
    { kind: "thorn-pod", x: 2680, y: 248, range: 6 },
    { kind: "thorn-pod", x: 3040, y: 232, range: 6 },
    { kind: "thorn-pod", x: 3610, y: 248, range: 6 },
    { kind: "thorn-pod", x: 4380, y: 248, range: 6 },
  ],
  powerUps: [{ kind: "spring", x: 250, y: 200 }],
  exit: { x: 4500, y: 192, w: 36, h: 56 },
  vines: [{ x: 1780, y: 110, w: 60, h: 138 }],
};
