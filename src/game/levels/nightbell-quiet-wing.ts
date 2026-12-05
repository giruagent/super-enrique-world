import { buildHotelRoute } from "./nightbell-shared.ts";

export const THE_QUIET_WING = buildHotelRoute({
  id: "nightbell-quiet-wing",
  title: "The Quiet Wing",
  width: 9570,

  intro:
    "Room numbers skip in the mirrored corridor. Follow the lift and luggage belt without waking the quiet wing.",
  clues: [
    {
      name: "Sera",
      kind: "guest",
      text: "The room numbers jump from 1208 to 1210. The missing number is not a room; it marks the unlisted staff landing.",
    },
    {
      name: "Bellboy Ren",
      kind: "staff",
      text: "At the lift junction, face the brass keyhole and wait for its latch to open. The door with no plaque is just beyond that landing.",
    },
  ],
  clueXs: [500, 2940],
  enemies: [
    { kind: "linen-wisp", x: 2600, y: 248, range: 38 },
    { kind: "keyhole-mimic", x: 6200, y: 248, range: 26 },
  ],
  guardian: { kind: "night-porter", x: 6900, y: 248, range: 1 },
  beltDirection: -1,
  beltRatios: [0.34, 0.6],
  liftRatio: 0.3,
  power: "overdrive",
});
