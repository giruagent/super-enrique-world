import type { Level } from "../model.ts";

/**
 * The Moldmaster closes Candy World. A short mold-press approach leads to a
 * wide arena, two recovery lanterns, and a six-hit gelatin guardian whose
 * crown opens between alternating spill waves.
 */
export const THE_MOLDMASTER: Level = {
  id: "the-moldmaster",
  title: "The Moldmaster",
  intro:
    "Approach through the mold press, then watch the crown. Jump the spill wave and stomp only while the mold is open.",
  palette: {
    skyTop: "#173036",
    skyMiddle: "#395653",
    skyBottom: "#d3a06a",
    sun: "#ffe0a4",
    ridges: ["#2c4747", "#243b3d", "#1b2e33"],
    platform: "#3b3f38",
    platformTop: "#e6c58d",
    platformMark: "#fbe8b6",
    platformSeam: "#59624e",
    cloth: "#b06b56",
    clothShadow: "#74463f",
    hazard: "#b7634c",
    checkpoint: "#ffdf96",
    exit: "#f4d08c",
    exitWindow: "#6f927f",
    stamp: "#ffd27d",
  },
  scenery: [
    {
      kind: "rect",
      x: 100,
      y: 100,
      w: 150,
      h: 112,
      color: "#314540",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 520,
      y: 112,
      w: 132,
      h: 100,
      color: "#3a4b43",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 940,
      y: 92,
      w: 160,
      h: 120,
      color: "#314540",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 1450,
      y: 104,
      w: 140,
      h: 108,
      color: "#3a4b43",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 1950,
      y: 96,
      w: 150,
      h: 116,
      color: "#314540",
      parallax: 0.2,
    },
  ],
  width: 2320,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 420, h: 22, solid: true },
    { x: 480, y: 248, w: 420, h: 22, solid: true },
    { x: 960, y: 248, w: 1360, h: 22, solid: true },
    // Approach catwalks hold the first two stamps.
    { x: 120, y: 200, w: 110, h: 12 },
    { x: 640, y: 200, w: 110, h: 12 },
    // Last stamp sits above the pre-boss recovery deck.
    { x: 1080, y: 200, w: 100, h: 12 },
    // Arena-side ledges give the boss fight a safe perch above the spill.
    { x: 1540, y: 200, w: 110, h: 12 },
    { x: 1300, y: 190, w: 90, h: 12 },
    { x: 2030, y: 190, w: 90, h: 12 },
  ],
  hazards: [
    { x: 420, w: 60 },
    { x: 900, w: 60 },
  ],
  checkpoints: [
    { id: "the-moldmaster-lantern-1", x: 520, y: 248 },
    { id: "the-moldmaster-lantern-2", x: 1020, y: 248 },
  ],
  stamps: [
    { id: "the-moldmaster-stamp-1", x: 175, y: 210 },
    { id: "the-moldmaster-stamp-2", x: 600, y: 210 },
    { id: "the-moldmaster-stamp-3", x: 1130, y: 166 },
  ],
  enemies: [
    { kind: "lollipop-sentry", x: 760, y: 248, range: 20 },
    { kind: "moldmaster", x: 1700, y: 248, range: 8 },
    { kind: "gumdrop-sentry", x: 2075, y: 190, range: 4 },
  ],
  powerUps: [{ kind: "guard", x: 1300, y: 174 }],
  completion: "guardians",
  exit: { x: 2210, y: 192, w: 36, h: 56 },
};
