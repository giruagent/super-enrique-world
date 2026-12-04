import {
  ENEMY_KINDS,
  POWER_KINDS,
  bossName,
  type Enemy,
  type PowerUp,
} from "./encounters.ts";
import { LEVELS, isLevelUnlocked } from "./levels/index.ts";

export type GalleryEntry = {
  id: string;
  category: "character" | "enemy" | "power-up";
  kind: string;
  title: string;
  description: string;
  unlockRouteId: string;
  unlockRouteTitle: string;
};

export type GalleryEntryState = GalleryEntry & { unlocked: boolean };

const firstRouteForEnemy = (kind: Enemy["kind"]) => {
  const route = LEVELS.find((level) =>
    level.enemies.some((enemy) => enemy.kind === kind),
  );
  if (!route) throw new Error(`Gallery enemy has no route: ${kind}`);
  return route;
};

const firstRouteForPower = (kind: PowerUp["kind"]) => {
  const route = LEVELS.find((level) =>
    level.powerUps.some((power) => power.kind === kind),
  );
  if (!route) throw new Error(`Gallery power-up has no route: ${kind}`);
  return route;
};

const titleCase = (value: string) =>
  value.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const enemyEntry = (kind: Enemy["kind"]): GalleryEntry => {
  const route = firstRouteForEnemy(kind);
  const name = bossName({ kind, x: 0, y: 0, range: 0 });
  return {
    id: `enemy:${kind}`,
    category: "enemy",
    kind,
    title: name ?? titleCase(kind),
    description: name ? "Campaign guardian." : "Campaign encounter.",
    unlockRouteId: route.id,
    unlockRouteTitle: route.title,
  };
};

const POWER_GUIDE: Record<
  PowerUp["kind"],
  { title: string; description: string }
> = {
  guard: {
    title: "Relay Shield",
    description: "Absorbs one enemy hit. Falls still send you back to a relay.",
  },
  spring: {
    title: "Spring Coil",
    description: "Boosts your jump for five seconds.",
  },
  sail: {
    title: "Silk Sail",
    description: "Slows your descent while you hold Jump for seven seconds.",
  },
  overdrive: {
    title: "Overdrive",
    description: "Blocks enemy-contact damage for five seconds.",
  },
};

const powerEntry = (kind: PowerUp["kind"]): GalleryEntry => {
  const route = firstRouteForPower(kind);
  const info = POWER_GUIDE[kind];
  return {
    id: `power-up:${kind}`,
    category: "power-up",
    kind,
    title: info.title,
    description: info.description,
    unlockRouteId: route.id,
    unlockRouteTitle: route.title,
  };
};

const openingRoute = LEVELS[0];
if (!openingRoute)
  throw new Error("Gallery requires a published opening route.");

export const GALLERY_CATALOG: readonly GalleryEntry[] = [
  {
    id: "enrique",
    category: "character",
    kind: "enrique",
    title: "Enrique",
    description: "The relay runner carrying the night delivery signal.",
    unlockRouteId: openingRoute.id,
    unlockRouteTitle: openingRoute.title,
  },
  ...ENEMY_KINDS.map(enemyEntry),
  ...POWER_KINDS.map(powerEntry),
];

/** Unlock gallery entries when their first route is available, never on replay alone. */
export function galleryEntriesForProgress(
  cleared: readonly string[],
  allUnlocked = false,
): GalleryEntryState[] {
  return GALLERY_CATALOG.map((entry) => ({
    ...entry,
    unlocked: allUnlocked || isLevelUnlocked(entry.unlockRouteId, cleared),
  }));
}
