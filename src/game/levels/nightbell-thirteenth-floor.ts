import { buildHotelRoute } from "./nightbell-shared.ts";

export const THE_UNLISTED_THIRTEENTH_FLOOR = buildHotelRoute({
  id: "nightbell-thirteenth-floor",
  title: "The Unlisted Thirteenth Floor",
  width: 8700,
  floorSections: [
    [0, 1432],
    [1450, 2882],
    [2900, 3100],
    [3100, 8700],
  ],
  intro:
    "The clockwork roof holds one last hidden landing. Speak with all three night workers, then face the Night Manager on open ground.",
  clues: [
    {
      name: "Night Clerk",
      kind: "staff",
      text: "The reception bell has no clapper. Follow its shadow to the numberless corridor and ask the guest there about the waltz.",
    },
    {
      name: "Ada",
      kind: "guest",
      text: "The bell rhythm is three slow beats, then a pause. The lift stops on the silent beat, one floor above the listed top.",
    },
    {
      name: "Bellboy Jules",
      kind: "staff",
      text: "Ride the lift to the landing with no floor number. The hidden door appears only after every person on this floor has been heard.",
    },
  ],
  clueXs: [680, 2040, 2910],
  stampRatios: [0.22, 0.3431, 0.78],
  stampYs: [184, 160, 184],
  clueYs: [248, 248, 215],
  setpiecePlatforms: [{ x: 2840, y: 215, w: 160, h: 12, solid: true }],
  enemies: [
    { kind: "bell-cart", x: 2300, y: 248, range: 34 },
    { kind: "lost-luggage", x: 4200, y: 248, range: 28 },
  ],
  guardian: { kind: "night-manager", x: 5600, y: 248, range: 1 },
  beltDirection: 1,
  beltRatios: [0.19, 0.32],
  liftRatio: 0.31,
  power: "sail",
});
