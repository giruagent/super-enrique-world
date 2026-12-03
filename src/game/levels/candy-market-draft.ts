import type { Level } from "../model.ts";

/** Development-only route; deliberately absent from the campaign catalog. */
export const CANDY_MARKET_DRAFT: Level = {
  id: "candy-market-draft",
  title: "Plaza & Calle de los Puestos · Draft",
  intro:
    "Land on the round gummy from above to bounce. Keep moving to the next marked landing; the continuous street is always safe. Two lanterns mark the route. The upper awning is an optional stamp detour.",
  palette: {
    skyTop: "#352849",
    skyMiddle: "#81506e",
    skyBottom: "#e49a72",
    sun: "#ffe0a0",
    ridges: ["#75465f", "#613e5a", "#493653"],
    platform: "#49364d",
    platformTop: "#f3c08a",
    platformMark: "#fff0bd",
    platformSeam: "#78516a",
    cloth: "#df7290",
    clothShadow: "#8e486b",
    hazard: "#c85e69",
    checkpoint: "#ffe09a",
    exit: "#f8d28c",
    exitWindow: "#6a9a86",
    stamp: "#ffd27d",
  },
  scenery: [
    {
      kind: "rect",
      x: 110,
      y: 145,
      w: 78,
      h: 66,
      color: "#704861",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 380,
      y: 122,
      w: 112,
      h: 90,
      color: "#65415d",
      parallax: 0.24,
    },
    {
      kind: "rect",
      x: 770,
      y: 138,
      w: 90,
      h: 74,
      color: "#75465f",
      parallax: 0.2,
    },
    {
      kind: "rect",
      x: 1110,
      y: 128,
      w: 130,
      h: 84,
      color: "#613e5a",
      parallax: 0.24,
    },
  ],
  width: 1460,
  spawn: { x: 42, y: 226 },
  platforms: [
    { x: 0, y: 248, w: 1460, h: 22, solid: true },
    // Round-top gummy pads: the shape and pale landing chevron mark rebound.
    { x: 220, y: 248, w: 60, h: 6, rebound: 335 },
    { x: 584, y: 248, w: 60, h: 6, rebound: 335 },
    { x: 958, y: 248, w: 60, h: 6, rebound: 335 },
    // Optional awning step: land safely, collect stamp, then drop back to street.
    { x: 680, y: 177, w: 92, h: 12 },
  ],
  hazards: [],
  checkpoints: [
    { id: "candy-market-lantern-1", x: 96, y: 248 },
    { id: "candy-market-lantern-2", x: 880, y: 248 },
  ],
  stamps: [
    { id: "candy-market-stamp-1", x: 338, y: 105 },
    { id: "candy-market-stamp-2", x: 720, y: 126 },
    { id: "candy-market-stamp-3", x: 1080, y: 105 },
  ],
  enemies: [],
  powerUps: [],
  exit: { x: 1380, y: 192, w: 36, h: 56 },
};
