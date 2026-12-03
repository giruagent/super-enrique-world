import type { Level } from "../model.ts";

/**
 * Syrup Canals is Candy World's third route. It introduces the sticky canal
 * patrols: a taffy puller that stretches across a quay, a caramel drip that
 * becomes a puddle, a marshmallow bobber in the lock air, a licorice eel in a
 * gap, and a gumdrop sentry whose open lid is the only stomp window.
 */
export const SYRUP_CANALS: Level = {
  id: "syrup-canals",
  title: "Syrup Canals",
  intro:
    "Mind the stretching taffy and the caramel puddles. Cross the lock gates before the licorice eel rises, and wait for the gumdrop lid before you stomp.",
  palette: {
    skyTop: "#1d2b3a",
    skyMiddle: "#4e4b63",
    skyBottom: "#c98a62",
    sun: "#ffe3a6",
    ridges: ["#3c4158", "#30394c", "#252f40"],
    platform: "#463848",
    platformTop: "#f2c68c",
    platformMark: "#ffe8b4",
    platformSeam: "#735269",
    cloth: "#b96572",
    clothShadow: "#7f4458",
    hazard: "#b65c4e",
    checkpoint: "#ffe09a",
    exit: "#f7d28d",
    exitWindow: "#6f8f80",
    stamp: "#ffd27d",
  },
  scenery: [
    {
      kind: "rect",
      x: 90,
      y: 96,
      w: 148,
      h: 116,
      color: "#3b354e",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 470,
      y: 108,
      w: 132,
      h: 104,
      color: "#453a52",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 900,
      y: 88,
      w: 160,
      h: 124,
      color: "#3b354e",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 1370,
      y: 104,
      w: 140,
      h: 108,
      color: "#453a52",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 1810,
      y: 92,
      w: 154,
      h: 120,
      color: "#3b354e",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 2290,
      y: 106,
      w: 136,
      h: 106,
      color: "#453a52",
      parallax: 0.24,
    },
  ],
  width: 2620,
  spawn: { x: 42, y: 226 },
  platforms: [
    // Canal quays separated by short, readable syrup gaps.
    { x: 0, y: 248, w: 440, h: 22, solid: true },
    { x: 506, y: 248, w: 394, h: 22, solid: true },
    { x: 966, y: 248, w: 374, h: 22, solid: true },
    { x: 1406, y: 248, w: 374, h: 22, solid: true },
    { x: 1846, y: 248, w: 374, h: 22, solid: true },
    { x: 2286, y: 248, w: 334, h: 22, solid: true },
    // First catwalk teaches an optional jump and holds the first stamp.
    { x: 120, y: 200, w: 120, h: 12 },
    // A lock pad lifts the player to the upper lock walk.
    { x: 1180, y: 248, w: 56, h: 6, rebound: 335 },
    { x: 1240, y: 184, w: 100, h: 12 },
    // Final bottling line has a two-step upper dock.
    { x: 2050, y: 200, w: 100, h: 12 },
    { x: 2170, y: 152, w: 100, h: 12 },
    // Optional service balcony with a standing candy patrol.
    { x: 1440, y: 200, w: 110, h: 12 },
  ],
  hazards: [
    { x: 440, w: 66 },
    { x: 900, w: 66 },
    { x: 1340, w: 66 },
    { x: 1780, w: 66 },
    { x: 2220, w: 66 },
  ],
  checkpoints: [
    { id: "syrup-canals-lantern-1", x: 1000, y: 248 },
    { id: "syrup-canals-lantern-2", x: 1880, y: 248 },
  ],
  stamps: [
    { id: "syrup-canals-stamp-1", x: 180, y: 166 },
    { id: "syrup-canals-stamp-2", x: 1292, y: 142 },
    { id: "syrup-canals-stamp-3", x: 2215, y: 116 },
  ],
  enemies: [
    { kind: "gumdrop-sentry", x: 1495, y: 200, range: 8 },
    { kind: "taffy-puller", x: 300, y: 248, range: 8 },
    { kind: "caramel-drip", x: 650, y: 248, range: 8 },
    { kind: "licorice-eel", x: 932, y: 248, range: 20 },
    { kind: "gumdrop-sentry", x: 1080, y: 248, range: 20 },
    { kind: "marshmallow-bobber", x: 1600, y: 248, range: 28 },
    { kind: "licorice-eel", x: 1812, y: 248, range: 22 },
    { kind: "taffy-puller", x: 2040, y: 248, range: 8 },
    { kind: "caramel-drip", x: 2380, y: 248, range: 8 },
  ],
  powerUps: [
    { kind: "guard", x: 150, y: 184 },
    { kind: "spring", x: 2190, y: 130 },
  ],
  exit: { x: 2556, y: 192, w: 36, h: 56 },
};
