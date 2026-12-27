import {
  TURNING_GARDENS,
  RAINBELL_CANOPY,
  RESERVOIR_APPROACH,
  THE_TIDEKEEPER,
} from "./glasswater-next.ts";
import { LANTERN_LANDING } from "./lantern-landing.ts";
import { STORM_CROWN } from "./storm-crown.ts";
import { EMBER_TERMINAL } from "./ember-terminal.ts";
import type { Level } from "../model.ts";
import { DYE_STEPS } from "./dye-steps.ts";
import { CANDY_MARKET } from "./candy-market.ts";
import { COOKIE_OVENS } from "./cookie-ovens.ts";
import { SYRUP_CANALS } from "./syrup-canals.ts";
import { SPUN_SUGAR_TOWER } from "./spun-sugar-tower.ts";
import { THE_MOLDMASTER } from "./the-moldmaster.ts";
import { FOAMSTEP_BEACH } from "./foamstep-beach.ts";
import { DRIFTWOOD_ROW } from "./driftwood-row.ts";
import { TIDEPOOL_TERRACE } from "./tidepool-terrace.ts";
import { SALTGLASS_LIGHTHOUSE } from "./saltglass-lighthouse.ts";
import { THE_SALTWARDEN } from "./the-saltwarden.ts";
import { ROOTFALL_TRAIL } from "./rootfall-trail.ts";
import { FERN_GULLY } from "./fern-gully.ts";
import { THORN_TERRACE } from "./thorn-terrace.ts";
import { SUNKEN_SHRINE } from "./sunken-shrine.ts";
import { THE_STRANGLER } from "./the-strangler.ts";
import { POWDER_PASS } from "./powder-pass.ts";
import { ICICLE_HOLLOW } from "./icicle-hollow.ts";
import { WHITEOUT_BASIN } from "./whiteout-basin.ts";
import { GLACIER_VAULT } from "./glacier-vault.ts";
import { THE_RIMEWARDEN } from "./the-rimewarden.ts";
import { CINDER_SLOPE } from "./cinder-slope.ts";
import { BASALT_GALLERIES } from "./basalt-galleries.ts";
import { FUMAROLE_FLATS } from "./fumarole-flats.ts";
import { SLAGWORKS } from "./slagworks.ts";
import { THE_EMBERWRIGHT } from "./the-emberwright.ts";
import { ION_RIDGE } from "./ion-ridge.ts";
import { ASTEROID_RUN } from "./asteroid-run.ts";
import { NEBULA_REEF } from "./nebula-reef.ts";
import { ORBITAL_WRECK } from "./orbital-wreck.ts";
import { THE_BROODMIND } from "./the-broodmind.ts";
import { THE_GRAND_LOBBY } from "./nightbell-grand-lobby.ts";
import { SERVICE_STAIRWELL } from "./nightbell-service-stairwell.ts";
import { THE_GILDED_BALLROOM } from "./nightbell-gilded-ballroom.ts";
import { THE_QUIET_WING } from "./nightbell-quiet-wing.ts";
import { THE_UNLISTED_THIRTEENTH_FLOOR } from "./nightbell-thirteenth-floor.ts";
import { LANTERNWHEEL_LEVELS } from "./lanternwheel.ts";

const COUNTERWEIGHT_YARD: Level = {
  id: "counterweight-yard",
  title: "Counterweight Yard",
  intro:
    "Watch for dipping latch drones above the old hoist yard. A spring coil gives you a higher jump for five seconds.",
  width: 2240,
  spawn: { x: 36, y: 204 },
  palette: {
    skyTop: "#182d38",
    skyMiddle: "#37616a",
    skyBottom: "#c38255",
    sun: "#f6cc87",
    ridges: ["#294b51", "#244149", "#1d343b"],
    platform: "#343d3b",
    platformTop: "#87906e",
    platformMark: "#d1a86e",
    platformSeam: "#48534b",
    cloth: "#766044",
    clothShadow: "#a38a5c",
    hazard: "#d47b55",
    checkpoint: "#f1cb7d",
    exit: "#efc985",
    exitWindow: "#557d72",
    stamp: "#f0bd6d",
  },
  scenery: [
    {
      kind: "hoist",
      x: 125,
      y: 166,
      w: 155,
      h: 105,
      color: "#c49364",
      parallax: 0.2,
    },
    {
      kind: "hoist",
      x: 685,
      y: 164,
      w: 140,
      h: 90,
      color: "#a47b67",
      parallax: 0.35,
    },
  ],
  platforms: [
    { x: 0, y: 230, w: 260, h: 40, solid: true },
    { x: 320, y: 210, w: 220, h: 60, solid: true },
    { x: 600, y: 185, w: 220, h: 85, solid: true },
    { x: 880, y: 215, w: 250, h: 55, solid: true },
    { x: 1190, y: 190, w: 220, h: 80, solid: true },
    { x: 1470, y: 165, w: 220, h: 105, solid: true },
    { x: 1750, y: 205, w: 220, h: 65, solid: true },
    { x: 2030, y: 220, w: 210, h: 50, solid: true },
    { x: 365, y: 180, w: 84, h: 12 },
    { x: 674, y: 124, w: 64, h: 12 },
    { x: 771, y: 148, w: 38, h: 12 },
    { x: 1245, y: 160, w: 78, h: 12 },
    { x: 1815, y: 175, w: 76, h: 12 },
  ],
  hazards: [
    { x: 260, w: 60 },
    { x: 540, w: 60 },
    { x: 820, w: 60 },
    { x: 1130, w: 60 },
    { x: 1410, w: 60 },
    { x: 1690, w: 60 },
    { x: 1970, w: 60 },
  ],
  checkpoints: [
    { id: "counterweight-yard-relay-1", x: 940, y: 215 },
    { id: "counterweight-yard-relay-2", x: 1540, y: 165 },
  ],
  stamps: [
    { id: "counterweight-yard-stamp-1", x: 405, y: 156 },
    { id: "counterweight-yard-stamp-2", x: 1284, y: 136 },
    { id: "counterweight-yard-stamp-3", x: 1852, y: 151 },
  ],
  enemies: [
    { kind: "drone", x: 460, y: 194, range: 39 },
    { kind: "winder", x: 1038, y: 215, range: 36 },
    { kind: "drone", x: 1594, y: 144, range: 33 },
    { kind: "winder", x: 1927, y: 205, range: 22 },
  ],
  powerUps: [{ kind: "spring", x: 670, y: 169 }],
  exit: { x: 2166, y: 164, w: 34, h: 56 },
};

const ROOFLINE_EXCHANGE: Level = {
  id: "roofline-exchange",
  title: "Roofline Exchange",
  intro:
    "The rooftop crews are out in force. Watch the patrols, use the spring coil to reach the high deck, and carry the signal to the mast.",
  width: 2240,
  spawn: { x: 36, y: 204 },
  palette: {
    skyTop: "#292544",
    skyMiddle: "#675477",
    skyBottom: "#dc9863",
    sun: "#f8d9a2",
    ridges: ["#51445e", "#403a55", "#302e47"],
    platform: "#393746",
    platformTop: "#9b7c79",
    platformMark: "#e0b988",
    platformSeam: "#514552",
    cloth: "#514766",
    clothShadow: "#89718b",
    hazard: "#d98565",
    checkpoint: "#f5d395",
    exit: "#f1d294",
    exitWindow: "#6a7f83",
    stamp: "#f4c784",
  },
  scenery: [
    {
      kind: "circle",
      x: 379,
      y: 47,
      w: 32,
      h: 32,
      color: "#f8d9a2",
      parallax: 0.08,
    },
    {
      kind: "rect",
      x: 42,
      y: 112,
      w: 38,
      h: 36,
      color: "#55465c",
      parallax: 0.22,
    },
    {
      kind: "rect",
      x: 89,
      y: 91,
      w: 53,
      h: 57,
      color: "#62516a",
      parallax: 0.22,
    },
    {
      kind: "line",
      x: 74,
      y: 107,
      w: 12,
      h: 4,
      color: "#e0b988",
      parallax: 0.22,
    },
    {
      kind: "rect",
      x: 188,
      y: 119,
      w: 63,
      h: 29,
      color: "#493e57",
      parallax: 0.31,
    },
    {
      kind: "line",
      x: 206,
      y: 128,
      w: 9,
      h: 4,
      color: "#dc9863",
      parallax: 0.31,
    },
  ],
  platforms: [
    { x: 0, y: 230, w: 230, h: 40, solid: true },
    { x: 290, y: 210, w: 220, h: 60, solid: true },
    { x: 565, y: 175, w: 205, h: 95, solid: true },
    { x: 830, y: 215, w: 250, h: 55, solid: true },
    { x: 1140, y: 190, w: 220, h: 80, solid: true },
    { x: 1420, y: 158, w: 230, h: 112, solid: true },
    { x: 1720, y: 205, w: 235, h: 65, solid: true },
    { x: 2025, y: 220, w: 215, h: 50, solid: true },
    { x: 330, y: 180, w: 78, h: 12 },
    { x: 890, y: 185, w: 86, h: 12 },
    { x: 1477, y: 89, w: 89, h: 12 },
    { x: 1580, y: 119, w: 50, h: 12 },
  ],
  hazards: [
    { x: 230, w: 60 },
    { x: 510, w: 55 },
    { x: 770, w: 60 },
    { x: 1080, w: 60 },
    { x: 1360, w: 60 },
    { x: 1650, w: 70 },
    { x: 1955, w: 70 },
  ],
  checkpoints: [
    { id: "roofline-exchange-relay-1", x: 900, y: 215 },
    { id: "roofline-exchange-relay-2", x: 1490, y: 158 },
  ],
  stamps: [
    { id: "roofline-exchange-stamp-1", x: 370, y: 156 },
    { id: "roofline-exchange-stamp-2", x: 930, y: 161 },
    { id: "roofline-exchange-stamp-3", x: 1522, y: 67 },
  ],
  enemies: [
    { kind: "drone", x: 380, y: 164, range: 42 },
    { kind: "winder", x: 667, y: 175, range: 46 },
    { kind: "drone", x: 1260, y: 171, range: 54 },
    { kind: "drone", x: 1593, y: 136, range: 28 },
    { kind: "winder", x: 1874, y: 205, range: 39 },
  ],
  powerUps: [
    { kind: "guard", x: 146, y: 214 },
    { kind: "spring", x: 1458, y: 142 },
  ],
  exit: { x: 2166, y: 164, w: 34, h: 56 },
};

export const LEVELS: readonly Level[] = [
  DYE_STEPS,
  COUNTERWEIGHT_YARD,
  ROOFLINE_EXCHANGE,
  EMBER_TERMINAL,
  STORM_CROWN,
  LANTERN_LANDING,
  TURNING_GARDENS,
  RAINBELL_CANOPY,
  RESERVOIR_APPROACH,
  THE_TIDEKEEPER,
  CANDY_MARKET,
  COOKIE_OVENS,
  SYRUP_CANALS,
  SPUN_SUGAR_TOWER,
  THE_MOLDMASTER,
  FOAMSTEP_BEACH,
  DRIFTWOOD_ROW,
  TIDEPOOL_TERRACE,
  SALTGLASS_LIGHTHOUSE,
  THE_SALTWARDEN,
  ROOTFALL_TRAIL,
  FERN_GULLY,
  THORN_TERRACE,
  SUNKEN_SHRINE,
  THE_STRANGLER,
  POWDER_PASS,
  ICICLE_HOLLOW,
  WHITEOUT_BASIN,
  GLACIER_VAULT,
  THE_RIMEWARDEN,
  CINDER_SLOPE,
  BASALT_GALLERIES,
  FUMAROLE_FLATS,
  SLAGWORKS,
  THE_EMBERWRIGHT,
  ION_RIDGE,
  ASTEROID_RUN,
  NEBULA_REEF,
  ORBITAL_WRECK,
  THE_BROODMIND,
  THE_GRAND_LOBBY,
  SERVICE_STAIRWELL,
  THE_GILDED_BALLROOM,
  THE_QUIET_WING,
  THE_UNLISTED_THIRTEENTH_FLOOR,
  ...LANTERNWHEEL_LEVELS,
];

export function getNextLevel(levelId: string): Level | undefined {
  const index = LEVELS.findIndex((level) => level.id === levelId);
  return index >= 0 ? LEVELS[index + 1] : undefined;
}

export function getUnlockPrerequisite(levelId: string): Level | undefined {
  const index = LEVELS.findIndex((level) => level.id === levelId);
  return index > 0 ? LEVELS[index - 1] : undefined;
}

export function isLevelUnlocked(
  levelId: string,
  cleared: readonly string[],
): boolean {
  const index = LEVELS.findIndex((level) => level.id === levelId);
  return index === 0 || (index > 0 && cleared.includes(LEVELS[index - 1]!.id));
}

export function unlockedLevels(cleared: readonly string[]): Level[] {
  return LEVELS.filter((level) => isLevelUnlocked(level.id, cleared));
}
