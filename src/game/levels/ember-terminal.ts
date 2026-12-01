import type { Level } from "../model.ts";
import { DYE_STEPS } from "./dye-steps.ts";

export const EMBER_TERMINAL: Level = {
  id: "ember-terminal",
  completion: "guardians",
  title: "Ember Terminal",
  intro:
    "Defeat both guardians with three stomps each. The second guardian’s defeat launches the signal and completes the route. Guardian damage holds after a retry.",
  width: 1730,
  spawn: { x: 34, y: 208 },
  palette: {
    ...DYE_STEPS.palette,
    skyTop: "#28162f",
    skyMiddle: "#582b4e",
    skyBottom: "#b86952",
    ridges: ["#633753", "#452b49", "#302037"],
    platform: "#3d253c",
    platformTop: "#c38869",
    exit: "#ffe1a0",
  },
  scenery: [
    {
      kind: "loom",
      x: 28,
      y: 230,
      w: 126,
      h: 74,
      color: "#6d3e53",
      parallax: 1,
    },
    {
      kind: "loom",
      x: 510,
      y: 215,
      w: 128,
      h: 94,
      color: "#623554",
      parallax: 1,
    },
    {
      kind: "loom",
      x: 1430,
      y: 230,
      w: 132,
      h: 74,
      color: "#634252",
      parallax: 1,
    },
  ],
  platforms: [
    { x: 0, y: 230, w: 290, h: 40, solid: true },
    { x: 337, y: 215, w: 440, h: 55, solid: true },
    { x: 829, y: 230, w: 901, h: 40, solid: true },
    { x: 395, y: 182, w: 64, h: 10 },
    { x: 723, y: 175, w: 46, h: 10 },
    { x: 1255, y: 178, w: 75, h: 10 },
  ],
  hazards: [
    { x: 290, w: 47 },
    { x: 777, w: 52 },
  ],
  checkpoints: [
    { id: "ember-terminal-loading-relay", x: 375, y: 215 },
    { id: "ember-terminal-arena-relay", x: 885, y: 230 },
  ],
  stamps: [
    { id: "ember-terminal-stamp-1", x: 425, y: 158 },
    { id: "ember-terminal-stamp-2", x: 749, y: 151 },
    { id: "ember-terminal-stamp-3", x: 1293, y: 154 },
  ],
  enemies: [
    { kind: "skitter", x: 200, y: 230, range: 34 },
    { kind: "hopper", x: 580, y: 215, range: 49 },
    { kind: "furnace", x: 1100, y: 230, range: 28 },
    { kind: "sentinel", x: 1360, y: 230, range: 30 },
  ],
  powerUps: [
    { kind: "sail", x: 248, y: 200 },
    { kind: "overdrive", x: 493, y: 199 },
    { kind: "guard", x: 916, y: 214 },
  ],
  exit: { x: 1420, y: 157, w: 42, h: 73 },
};
