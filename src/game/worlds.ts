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
    titles: [
      "Dye Steps",
      "Counterweight Yard",
      "Roofline Exchange",
      "Ember Terminal",
      "Storm Crown",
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
    titles: [
      "Lantern Landing",
      "Turning Gardens",
      "Rainbell Canopy",
      "Reservoir Approach",
      "The Tidekeeper",
    ],
  },
  {
    id: "candy-world",
    title: "Candy World",
    routes: [
      "candy-market",
      "cookie-ovens",
      "syrup-canals",
      "spun-sugar-tower",
      "the-moldmaster",
    ],
    titles: [
      "Candy Market",
      "Cookie Ovens",
      "Syrup Canals",
      "Spun Sugar Tower",
      "The Moldmaster",
    ],
  },
  {
    id: "sunspray-coast",
    title: "Sunspray Coast",
    routes: [
      "foamstep-beach",
      "driftwood-row",
      "tidepool-terrace",
      "saltglass-lighthouse",
      "the-saltwarden",
    ],
    titles: [
      "Foamstep Beach",
      "Driftwood Row",
      "Tidepool Terrace",
      "Saltglass Lighthouse",
      "The Saltwarden",
    ],
  },
  {
    id: "jade-canopy",
    title: "Jade Canopy",
    routes: [
      "rootfall-trail",
      "fern-gully",
      "thorn-terrace",
      "sunken-shrine",
      "the-strangler",
    ],
    titles: [
      "Rootfall Trail",
      "Fern Gully",
      "Thorn Terrace",
      "Sunken Shrine",
      "The Strangler",
    ],
  },
  {
    id: "frostfall-range",
    title: "Frostfall Range",
    routes: [
      "powder-pass",
      "icicle-hollow",
      "whiteout-basin",
      "glacier-vault",
      "the-rimewarden",
    ],
    titles: [
      "Powder Pass",
      "Icicle Hollow",
      "Whiteout Basin",
      "Glacier Vault",
      "The Rimewarden",
    ],
  },
  {
    id: "ember-caldera",
    title: "Ember Caldera",
    routes: [
      "cinder-slope",
      "basalt-galleries",
      "fumarole-flats",
      "slagworks",
      "the-emberwright",
    ],
    titles: [
      "Cinder Slope",
      "Basalt Galleries",
      "Fumarole Flats",
      "Slagworks",
      "The Emberwright",
    ],
  },
  {
    id: "starfall-expanse",
    title: "Starfall Expanse",
    routes: [
      "ion-ridge",
      "asteroid-run",
      "nebula-reef",
      "orbital-wreck",
      "the-broodmind",
    ],
    titles: [
      "Ion Ridge",
      "Asteroid Run",
      "Nebula Reef",
      "Orbital Wreck",
      "The Broodmind",
    ],
  },
  {
    id: "nightbell-hotel",
    title: "The Nightbell Hotel",
    routes: [
      "nightbell-grand-lobby",
      "nightbell-service-stairwell",
      "nightbell-gilded-ballroom",
      "nightbell-quiet-wing",
      "nightbell-thirteenth-floor",
    ],
    titles: [
      "The Grand Lobby",
      "Service Stairwell",
      "The Gilded Ballroom",
      "The Quiet Wing",
      "The Unlisted Thirteenth Floor",
    ],
  },
] as const;
export function worldForRoute(id: string) {
  return WORLDS.find((world) =>
    (world.routes as readonly string[]).includes(id),
  );
}
