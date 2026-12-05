import type { Level, HotelClue } from "../model.ts";

const HOTEL_PALETTE = {
  skyTop: "#102c39",
  skyMiddle: "#1e4b54",
  skyBottom: "#94645c",
  sun: "#f3d99c",
  ridges: ["#1a3c45", "#17343e", "#112a35"] as [string, string, string],
  platform: "#46363a",
  platformTop: "#e8d8b5",
  platformMark: "#c5a768",
  platformSeam: "#705b54",
  cloth: "#7b3443",
  clothShadow: "#552634",
  hazard: "#13242d",
  checkpoint: "#f2d98f",
  exit: "#f3d68f",
  exitWindow: "#19444b",
  stamp: "#edc870",
};

function paletteForRoute(id: string): Level["palette"] {
  const skies: Record<string, [string, string, string]> = {
    "nightbell-grand-lobby": ["#102c39", "#1e4b54", "#94645c"],
    "nightbell-service-stairwell": ["#142b3a", "#25515a", "#82575a"],
    "nightbell-gilded-ballroom": ["#172d40", "#315660", "#9a625f"],
    "nightbell-quiet-wing": ["#102534", "#234750", "#76505a"],
    "nightbell-thirteenth-floor": ["#1a263b", "#34565b", "#8e615e"],
  };
  const [skyTop, skyMiddle, skyBottom] = skies[id]!;
  return { ...HOTEL_PALETTE, skyTop, skyMiddle, skyBottom };
}

export type HotelRouteSpec = {
  id: string;
  title: string;
  width: number;
  intro: string;
  clues: Omit<HotelClue, "id" | "x" | "y">[];
  clueXs: number[];
  floorSections?: readonly (readonly [number, number])[];
  stampRatios?: readonly number[];
  stampYs?: readonly number[];
  checkpointRatios?: readonly number[];
  powerRatio?: number;
  powerY?: number;
  clueYs?: readonly number[];
  setpiecePlatforms?: Level["platforms"];
  enemies: Level["enemies"];
  guardian?: Level["enemies"][number];
  beltDirection: 1 | -1;
  beltRatios?: number[];
  lifts?: NonNullable<Level["lifts"]>;
  power: NonNullable<Level["powerUps"]>[number]["kind"];
};

export function buildHotelRoute(spec: HotelRouteSpec): Level {
  const floorSections =
    spec.floorSections ??
    Array.from({ length: 6 }, (_, index) => {
      const start = Math.round((index * spec.width) / 6);
      const end =
        index === 5
          ? spec.width
          : Math.round(((index + 1) * spec.width) / 6) - 18;
      return [start, end] as const;
    });
  const platforms: Level["platforms"] = floorSections.map(([start, end]) => ({
    x: start,
    y: 248,
    w: end - start,
    h: 22,
    solid: true,
  }));
  const gapZones = floorSections.slice(0, -1).flatMap((section, index) => {
    const gapStart = section[1];
    const gapWidth = floorSections[index + 1]![0] - gapStart;
    return gapWidth > 0 ? [{ x: gapStart, w: gapWidth }] : [];
  });
  const clues = spec.clues.map((clue, index) => ({
    ...clue,
    id: `${spec.id}-clue-${index + 1}`,
    x: spec.clueXs[index]!,
    y: spec.clueYs?.[index] ?? 248,
  }));
  platforms.push(...(spec.setpiecePlatforms ?? []));
  const stamps = (spec.stampRatios ?? [0.22, 0.53, 0.78]).map(
    (ratio, index) => {
      const x = Math.round(spec.width * ratio);
      const y = spec.stampYs?.[index] ?? 184;
      platforms.push({ x: x - 65, y: y + 17, w: 130, h: 12 });
      return { id: `${spec.id}-stamp-${index + 1}`, x, y };
    },
  );
  const checkpoints = (spec.checkpointRatios ?? [0.31, 0.68]).map(
    (ratio, index) => ({
      id: `${spec.id}-relay-${index + 1}`,
      x: Math.round(spec.width * ratio),
      y: 248,
    }),
  );
  const beltRatios = spec.beltRatios ?? [0.2, 0.5, 0.8];
  const ordinaryEnemies = spec.enemies.map((enemy) => ({ ...enemy }));
  platforms.push(
    ...ordinaryEnemies.map((enemy) => ({
      x: enemy.x - enemy.range - 40,
      y: enemy.y,
      w: enemy.range * 2 + 80,
      h: 12,
    })),
  );
  const enemies = [
    ...ordinaryEnemies,
    ...(spec.guardian ? [spec.guardian] : []),
  ];
  return {
    id: spec.id,
    title: spec.title,
    intro: spec.intro,
    width: spec.width,
    spawn: { x: 40, y: 226 },
    palette: paletteForRoute(spec.id),
    scenery: [
      {
        kind: "rect",
        x: spec.width * 0.2,
        y: 104,
        w: 140,
        h: 66,
        color: "#5a3c43",
        parallax: 0.28,
      },
    ],
    platforms,
    hazards: gapZones,
    checkpoints,
    stamps,
    enemies,
    powerUps: [
      {
        kind: spec.power,
        x: Math.round(spec.width * (spec.powerRatio ?? 0.43)),
        y: spec.powerY ?? 180,
      },
    ],
    belts: beltRatios.map((ratio) => ({
      x: Math.round(spec.width * ratio),
      y: 242,
      w: 230,
      h: 6,
      direction: spec.beltDirection,
      speed: 36,
    })),
    lifts: spec.lifts ?? [],
    hotel: { clues },
    exit: { x: spec.width - 78, y: 190, w: 34, h: 58 },
  };
}
