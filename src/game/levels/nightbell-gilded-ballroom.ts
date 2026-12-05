import { buildHotelRoute } from "./nightbell-shared.ts";

export const THE_GILDED_BALLROOM = buildHotelRoute({
  id: "nightbell-gilded-ballroom",
  title: "The Gilded Ballroom",
  width: 9700,

  intro:
    "The ballroom turns on a quiet waltz. Read the bell cue, choose the lift landing, then answer the Captain's chime.",
  clues: [
    {
      name: "Mr. Vale",
      kind: "guest",
      text: "The ballroom bell marks the lift's safe landing on the third beat. Wait for the carpet to stop before crossing the moving cases.",
    },
    {
      name: "Bellboy Jules",
      kind: "staff",
      text: "The staff balcony is above the mirrored gallery. Take the low carpet if the bell has not sounded twice; the high balcony is safe after the second chime.",
    },
  ],
  clueXs: [520, 4230],
  enemies: [
    { kind: "sleepwalker-guest", x: 2600, y: 248, range: 30 },
    { kind: "bell-cart", x: 6200, y: 248, range: 34 },
  ],
  guardian: { kind: "bell-captain", x: 7940, y: 248, range: 1 },
  beltDirection: 1,
  beltRatios: [0.2, 0.48],
  liftRatio: 0.52,
  power: "spring",
});
