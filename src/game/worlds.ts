export const WORLDS = [
  {
    id: "workshop",
    title: "Workshop Districts",
    routes: [
      "dye-steps",
      "counterweight-yard",
      "roofline-exchange",
      "ember-terminal",
      "storm-crown",
    ],
  },
  {
    id: "glasswater",
    title: "Glasswater Conservatory",
    routes: [
      "lantern-landing",
      "turning-gardens",
      "rainbell-canopy",
      "reservoir-approach",
      "the-tidekeeper",
    ],
  },
] as const;
export function worldForRoute(id: string) {
  return WORLDS.find((world) =>
    (world.routes as readonly string[]).includes(id),
  );
}
