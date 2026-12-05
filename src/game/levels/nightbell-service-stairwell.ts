import { buildHotelRoute } from "./nightbell-shared.ts";

export const SERVICE_STAIRWELL = buildHotelRoute({
  id: "nightbell-service-stairwell",
  title: "Service Stairwell",
  width: 9250,

  intro:
    "Laundry moves between floors while the service lift pauses between numbers. Read the brass markings and speak with the crew.",
  clues: [
    {
      name: "Bellboy Asha",
      kind: "staff",
      text: "Take the lift that pauses between numbered floors. Its landing light is shaped like a small open hand.",
    },
    {
      name: "Mateo",
      kind: "staff",
      text: "The brass service symbols repeat beside the laundry chute. Follow the key mark, then the folded linen mark, to reach the hidden stair door.",
    },
  ],
  clueXs: [480, 3670],
  enemies: [
    { kind: "linen-wisp", x: 2700, y: 248, range: 38 },
    { kind: "bell-cart", x: 4200, y: 248, range: 36 },
    { kind: "linen-wisp", x: 6500, y: 248, range: 34 },
  ],
  beltDirection: -1,
  beltRatios: [0.19, 0.48],
  liftRatio: 0.3,
  power: "spring",
});
