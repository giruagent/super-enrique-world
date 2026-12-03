import type { Level } from "../model.ts";

/** The Strangler · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const THE_STRANGLER: Level = {
  id: "the-strangler",
  title: "The Strangler",
  intro:
    "The last relay sits in a stone idol the fig has swallowed. Cross the court, take the lantern, then jump the vine sheet and stomp the open bloom.",
  palette: {
    skyTop: "#0e1d1a",
    skyMiddle: "#18302a",
    skyBottom: "#35544a",
    sun: "#e8f0b8",
    ridges: ["#203a31", "#182e28", "#101f1c"],
    platform: "#2f3a33",
    platformTop: "#d6d0a4",
    platformMark: "#f0e8bc",
    platformSeam: "#46584a",
    cloth: "#3f6b4a",
    clothShadow: "#2a4a33",
    hazard: "#08170f",
    checkpoint: "#ffdf9b",
    exit: "#e8e2a8",
    exitWindow: "#7fbf9a",
    stamp: "#ffd982",
  },
  scenery: [
    {
      kind: "rect",
      x: 200,
      y: 96,
      w: 130,
      h: 150,
      color: "#203a31",
      parallax: 0.12,
    },
    {
      kind: "rect",
      x: 620,
      y: 84,
      w: 110,
      h: 162,
      color: "#1a2f29",
      parallax: 0.16,
    },
    {
      kind: "rect",
      x: 1500,
      y: 72,
      w: 150,
      h: 174,
      color: "#203a31",
      parallax: 0.1,
    },
    {
      kind: "line",
      x: 1500,
      y: 72,
      w: 150,
      h: 6,
      color: "#cfc79a",
      parallax: 0.1,
    },
  ],
  width: 4100,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 420, h: 22, solid: true },
    { x: 150, y: 196, w: 80, h: 12 }, // Idol court
    { x: 480, y: 248, w: 420, h: 22, solid: true }, // Idol court
    { x: 700, y: 196, w: 80, h: 12 }, // Idol court
    { x: 900, y: 248, w: 300, h: 22, solid: true }, // Recovery lantern
    { x: 1200, y: 248, w: 2900, h: 22, solid: true }, // Arena: six-hit bloom
    { x: 2400, y: 218, w: 80, h: 22, solid: true }, // Arena: six-hit bloom
    { x: 2540, y: 188, w: 100, h: 12 }, // Arena: six-hit bloom
    { x: 2760, y: 188, w: 100, h: 12 }, // Arena: six-hit bloom
  ],
  hazards: [{ x: 420, w: 60 }],
  checkpoints: [
    { id: "the-strangler-lantern-1", x: 1000, y: 248 },
    { id: "the-strangler-lantern-2", x: 1260, y: 248 },
  ],
  stamps: [
    { id: "the-strangler-stamp-1", x: 190, y: 166 },
    { id: "the-strangler-stamp-2", x: 740, y: 166 },
    { id: "the-strangler-stamp-3", x: 2810, y: 150 },
  ],
  enemies: [
    { kind: "beetle-charger", x: 300, y: 248, range: 80 },
    { kind: "thorn-pod", x: 700, y: 248, range: 6 },
    { kind: "strangler", x: 2700, y: 248, range: 8 },
  ],
  powerUps: [{ kind: "guard", x: 1050, y: 196 }],
  exit: { x: 3900, y: 192, w: 36, h: 56 },
  completion: "guardians",
};
