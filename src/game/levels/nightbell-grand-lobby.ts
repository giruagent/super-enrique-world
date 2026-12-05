import { buildHotelRoute } from "./nightbell-shared.ts";

export const THE_GRAND_LOBBY = buildHotelRoute({
  id: "nightbell-grand-lobby",
  title: "The Grand Lobby",
  width: 9300,

  intro:
    "The directory stops at midnight. Speak with the night staff, watch the luggage belt, and find the unmarked way out.",
  clues: [
    {
      name: "Bellboy Pip",
      kind: "staff",
      text: "The directory lists every public floor, but the way out is an unmarked staff door. The silent bell above the carpet points toward it.",
    },
    {
      name: "Nia",
      kind: "guest",
      text: "I followed the floor directory in a circle. Ignore it and follow the two silent brass bells; they point to the same unmarked door.",
    },
  ],
  clueXs: [430, 1840],
  enemies: [
    { kind: "lost-luggage", x: 2700, y: 248, range: 34 },
    { kind: "linen-wisp", x: 4460, y: 248, range: 38 },
    { kind: "lost-luggage", x: 6800, y: 248, range: 28 },
  ],
  beltDirection: 1,
  beltRatios: [0.17, 0.61],
  liftRatio: 0.64,
  power: "guard",
});
