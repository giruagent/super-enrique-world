import type { Level, LevelPalette } from "../model.ts";
import { LANTERN_LANDING } from "./lantern-landing.ts";

function palette(overrides: Partial<LevelPalette>): LevelPalette {
  return { ...LANTERN_LANDING.palette, ...overrides };
}

function route(id: string, title: string, shift: number, intro: string): Level {
  const base = structuredClone(LANTERN_LANDING);
  return {
    ...base,
    id,
    title,
    intro,
    width: 1900,
    spawn: { x: 34, y: 208 },
    platforms: base.platforms.map((p) => ({
      ...p,
      x: Math.min(1850, p.x + shift),
    })),
    ferries: undefined,
    hazards: [
      { x: 330, w: 48 },
      { x: 690, w: 50 },
      { x: 1040, w: 48 },
      { x: 1390, w: 50 },
    ],
    checkpoints: [
      { id: id + "-relay-1", x: 400, y: 218 },
      { id: id + "-relay-2", x: 1450, y: 220 },
    ],
    stamps: [
      { id: id + "-stamp-1", x: 520, y: 170 },
      { id: id + "-stamp-2", x: 950, y: 151 },
      { id: id + "-stamp-3", x: 1570, y: 145 },
    ],
    enemies: [],
    powerUps: [{ kind: "sail", x: 600, y: 196 }],
    exit: { x: 1820, y: 147, w: 42, h: 73 },
  };
}
export const TURNING_GARDENS: Level = {
  ...route(
    "turning-gardens",
    "Turning Gardens",
    0,
    "World 2 · Ride the irrigation lifts. Shellbuds close their shells before walking.",
  ),
  lifts: [
    { x: 810, y: 220, w: 76, h: 12, travelY: 74, period: 8 },
    { x: 1290, y: 220, w: 76, h: 12, travelY: 58, period: 7 },
  ],
  enemies: [
    { kind: "shellbud", x: 520, y: 218, range: 28 },
    { kind: "reedling", x: 1580, y: 220, range: 34 },
  ],
  checkpoints: [
    { id: "turning-gardens-relay-1", x: 400, y: 218 },
    { id: "turning-gardens-relay-2", x: 1450, y: 220 },
  ],
  palette: palette({
    skyTop: "#173c38",
    skyMiddle: "#527b5f",
    skyBottom: "#d6c78c",
    sun: "#ffdb99",
    ridges: ["#315a47", "#244c43", "#1b3d3b"],
    platform: "#547061",
    platformTop: "#e6e3bc",
    platformMark: "#cfbd81",
    platformSeam: "#334a41",
  }),
};
export const RAINBELL_CANOPY: Level = {
  ...route(
    "rainbell-canopy",
    "Rainbell Canopy",
    20,
    "World 2 · Pale streams mark updrafts. Hold Jump in a stream to glide to the next safe ledge.",
  ),
  platforms: [
    { x: 0, y: 230, w: 390, h: 40, solid: true },
    { x: 450, y: 200, w: 210, h: 50, solid: true },
    { x: 730, y: 175, w: 210, h: 38 },
    { x: 1010, y: 205, w: 240, h: 45, solid: true },
    { x: 1320, y: 175, w: 180, h: 38 },
    { x: 1560, y: 220, w: 340, h: 50, solid: true },
  ],
  hazards: [
    { x: 390, w: 60 },
    { x: 660, w: 70 },
    { x: 940, w: 70 },
    { x: 1250, w: 70 },
    { x: 1500, w: 60 },
  ],
  updrafts: [
    { x: 400, y: 110, w: 55, h: 125, strength: 180 },
    { x: 950, y: 100, w: 60, h: 130, strength: 190 },
    { x: 1510, y: 90, w: 55, h: 140, strength: 180 },
  ],
  enemies: [
    { kind: "moth", x: 830, y: 160, range: 34 },
    { kind: "moth", x: 1390, y: 158, range: 32 },
  ],
  checkpoints: [
    { id: "rainbell-canopy-relay-1", x: 500, y: 200 },
    { id: "rainbell-canopy-relay-2", x: 1600, y: 220 },
  ],
  palette: palette({
    skyTop: "#1e2847",
    skyMiddle: "#525677",
    skyBottom: "#c48c9f",
    sun: "#ffe4c1",
    ridges: ["#3d4f66", "#323e58", "#28334b"],
    platform: "#575a72",
    platformTop: "#e9d7bd",
    platformMark: "#d4aeca",
    platformSeam: "#3c4057",
    hazard: "#9fd9d4",
  }),
};
export const RESERVOIR_APPROACH: Level = {
  ...route(
    "reservoir-approach",
    "Reservoir Approach",
    0,
    "World 2 · Ferries, lifts, and updrafts return in separate rooms. Every room has a safe landing.",
  ),
  lifts: [{ x: 790, y: 224, w: 76, h: 12, travelY: 54, period: 7 }],
  ferries: [{ x: 1120, y: 194, w: 74, h: 12, travel: 190, period: 7.5 }],
  updrafts: [{ x: 390, y: 112, w: 52, h: 118, strength: 170 }],
  platforms: [
    ...LANTERN_LANDING.platforms,
    { x: 430, y: 188, w: 130, h: 12 },
    { x: 830, y: 188, w: 135, h: 12 },
    { x: 1490, y: 178, w: 150, h: 12 },
  ],
  stamps: [
    { id: "reservoir-approach-stamp-1", x: 520, y: 157 },
    { id: "reservoir-approach-stamp-2", x: 930, y: 157 },
    { id: "reservoir-approach-stamp-3", x: 1570, y: 147 },
  ],
  enemies: [
    { kind: "reedling", x: 560, y: 218, range: 32 },
    { kind: "moth", x: 1480, y: 160, range: 30 },
    { kind: "shellbud", x: 1670, y: 220, range: 24 },
  ],
  palette: palette({
    skyTop: "#0c2b48",
    skyMiddle: "#23556c",
    skyBottom: "#82a9a8",
    sun: "#eff2c2",
    ridges: ["#254b5c", "#1c4054", "#163347"],
    platform: "#496d75",
    platformTop: "#e2e9cb",
    platformMark: "#a5d2c1",
    platformSeam: "#2e4c5b",
    hazard: "#71ced1",
  }),
};
export const THE_TIDEKEEPER: Level = {
  ...route(
    "the-tidekeeper",
    "The Tidekeeper",
    0,
    "World 2 · Read the water marks, evade the attack, then stomp the open glass crown.",
  ),
  completion: "exit",
  platforms: [
    { x: 0, y: 230, w: 500, h: 40, solid: true },
    { x: 500, y: 230, w: 1400, h: 40, solid: true },
    { x: 680, y: 190, w: 80, h: 10 },
    { x: 1620, y: 190, w: 90, h: 10 },
  ],
  hazards: [],
  lifts: undefined,
  updrafts: undefined,
  ferries: undefined,
  checkpoints: [
    { id: "the-tidekeeper-relay-1", x: 400, y: 230 },
    { id: "the-tidekeeper-relay-2", x: 720, y: 230 },
  ],
  stamps: [
    { id: "the-tidekeeper-stamp-1", x: 720, y: 164 },
    { id: "the-tidekeeper-stamp-2", x: 1540, y: 165 },
    { id: "the-tidekeeper-stamp-3", x: 1660, y: 148 },
  ],
  enemies: [{ kind: "tidekeeper", x: 1120, y: 230, range: 170 }],
  powerUps: [{ kind: "guard", x: 800, y: 214 }],
  exit: { x: 1810, y: 157, w: 42, h: 73 },
  palette: palette({
    skyTop: "#111e40",
    skyMiddle: "#263f68",
    skyBottom: "#54747b",
    sun: "#d9f4db",
    ridges: ["#293d61", "#203555", "#172b49"],
    platform: "#485a70",
    platformTop: "#e3d8b3",
    platformMark: "#d8ae78",
    platformSeam: "#303e59",
    hazard: "#79e3d7",
    checkpoint: "#ffd18d",
    exit: "#b4efc5",
  }),
};
