import type { Level } from "../model.ts";
import { EMBER_TERMINAL } from "./ember-terminal.ts";

export const STORM_CROWN: Level = {
  ...EMBER_TERMINAL,
  id: "storm-crown",
  completion: "exit",
  title: "Storm Crown",
  intro:
    "The Storm Colossus guards the final signal. Amber means prepare, red means charge, mint means jump onto its crown. Land six stomps. Damage holds after a retry.",
  width: 1720,
  spawn: { x: 34, y: 208 },
  palette: {
    ...EMBER_TERMINAL.palette,
    skyTop: "#131e38",
    skyMiddle: "#384366",
    skyBottom: "#9684a4",
    ridges: ["#454b70", "#303958", "#232d48"],
  },
  scenery: EMBER_TERMINAL.scenery.map((shape) =>
    shape.x === 510 ? { ...shape, x: 425 } : shape,
  ),
  platforms: [
    { x: 0, y: 230, w: 310, h: 40, solid: true },
    { x: 350, y: 210, w: 250, h: 60, solid: true },
    { x: 650, y: 230, w: 1070, h: 40, solid: true },
    { x: 720, y: 195, w: 70, h: 10 },
    { x: 1510, y: 195, w: 70, h: 10 },
  ],
  hazards: [
    { x: 310, w: 40 },
    { x: 600, w: 50 },
  ],
  checkpoints: [
    { id: "storm-crown-entry", x: 395, y: 210 },
    { id: "storm-crown-arena", x: 695, y: 230 },
  ],
  stamps: [
    { id: "storm-crown-stamp-1", x: 475, y: 171 },
    { id: "storm-crown-stamp-2", x: 755, y: 172 },
    { id: "storm-crown-stamp-3", x: 1545, y: 172 },
  ],
  enemies: [{ kind: "colossus", x: 1130, y: 230, range: 110 }],
  powerUps: [{ kind: "guard", x: 826, y: 214 }],
  exit: { x: 1640, y: 157, w: 42, h: 73 },
};
