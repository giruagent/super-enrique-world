import type { Level } from "../model.ts";

/** The Saltwarden · Sunspray Coast route. Authored geometry, not generated at runtime. */
export const THE_SALTWARDEN: Level = {
  id: "the-saltwarden",
  title: "The Saltwarden",
  intro:
    "Cross the lamp court, take the recovery lantern, then jump the foam sheet and stomp the open shell only.",
  palette: {
    skyTop: "#d98f4e",
    skyMiddle: "#f3bf92",
    skyBottom: "#6f9fa8",
    sun: "#fff2c4",
    ridges: ["#7d6247", "#5f4a37", "#453427"],
    platform: "#38352f",
    platformTop: "#f4dfab",
    platformMark: "#ffeec4",
    platformSeam: "#635a4b",
    cloth: "#b95a3c",
    clothShadow: "#833c28",
    hazard: "#1b6a79",
    checkpoint: "#ffdf9b",
    exit: "#f9d68f",
    exitWindow: "#7fc9b8",
    stamp: "#ffcf6f",
  },
  scenery: [
    {
      kind: "rect",
      x: 180,
      y: 120,
      w: 120,
      h: 128,
      color: "#4b3c2c",
      parallax: 0.12,
    },
    {
      kind: "rect",
      x: 620,
      y: 108,
      w: 100,
      h: 140,
      color: "#54422f",
      parallax: 0.16,
    },
    {
      kind: "rect",
      x: 1400,
      y: 96,
      w: 130,
      h: 152,
      color: "#4b3c2c",
      parallax: 0.14,
    },
    {
      kind: "rect",
      x: 2300,
      y: 84,
      w: 150,
      h: 164,
      color: "#54422f",
      parallax: 0.1,
    },
    {
      kind: "line",
      x: 2300,
      y: 84,
      w: 150,
      h: 6,
      color: "#e8d5a8",
      parallax: 0.1,
    },
  ],
  width: 3120,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 420, h: 22, solid: true }, // Court approach
    { x: 150, y: 196, w: 80, h: 12 }, // Court approach
    { x: 480, y: 248, w: 420, h: 22, solid: true }, // Court approach
    { x: 700, y: 196, w: 80, h: 12 }, // Court approach
    { x: 900, y: 248, w: 180, h: 22, solid: true }, // Recovery lantern
    { x: 1080, y: 248, w: 2040, h: 22, solid: true }, // Arena: six-hit shell
    { x: 1820, y: 218, w: 80, h: 22, solid: true }, // Arena: six-hit shell
    { x: 1960, y: 188, w: 76, h: 12 }, // Arena: six-hit shell
    { x: 2164, y: 188, w: 76, h: 12 }, // Arena: six-hit shell
  ],
  hazards: [{ x: 420, w: 60 }],
  checkpoints: [
    { id: "the-saltwarden-lantern-1", x: 960, y: 248 },
    { id: "the-saltwarden-lantern-2", x: 1140, y: 248 },
  ],
  stamps: [
    { id: "the-saltwarden-stamp-1", x: 190, y: 166 },
    { id: "the-saltwarden-stamp-2", x: 740, y: 166 },
    { id: "the-saltwarden-stamp-3", x: 2200, y: 150 },
  ],
  enemies: [
    { kind: "sand-crab", x: 300, y: 248, range: 70 },
    { kind: "gull-diver", x: 700, y: 248, range: 55 },
    { kind: "saltwarden", x: 2100, y: 248, range: 8 },
  ],
  powerUps: [{ kind: "guard", x: 1030, y: 196 }],
  exit: { x: 3020, y: 192, w: 36, h: 56 },
  completion: "guardians",
};
