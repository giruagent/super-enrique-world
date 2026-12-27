import type { Level } from "../model.ts";

const palette: Level["palette"] = {
  skyTop: "#171b3b",
  skyMiddle: "#3d435d",
  skyBottom: "#c27b58",
  sun: "#f5cf83",
  ridges: ["#30334f", "#252941", "#1d2039"],
  platform: "#4b3a42",
  platformTop: "#f1dfbd",
  platformMark: "#d49b55",
  platformSeam: "#765650",
  cloth: "#b74743",
  clothShadow: "#71313b",
  hazard: "#20213b",
  checkpoint: "#ffe08b",
  exit: "#f6d98c",
  exitWindow: "#566d73",
  stamp: "#f4c66f",
};

const specs = [
  ["lanternwheel-calliope-causeway", "Calliope Causeway", 6700],
  ["lanternwheel-rigging-arcade", "Rigging Arcade", 6850],
  ["lanternwheel-mirror-midway", "Mirror Midway", 6950],
  ["lanternwheel-painted-bigtop", "Painted Big Top", 7150],
  ["lanternwheel-last-lantern", "The Last Lantern", 6800],
] as const;
const ordinary: Record<number, Level["enemies"]> = {
  0: [
    { kind: "drumroll", x: 1900, y: 185, range: 34 },
    { kind: "pennant-kite", x: 3700, y: 178, range: 58 },
  ],
  1: [
    { kind: "springheel-seal", x: 2550, y: 185, range: 34 },
    { kind: "drumroll", x: 5050, y: 185, range: 38 },
  ],
  2: [
    { kind: "paper-moon-moth", x: 2700, y: 180, range: 54 },
    { kind: "pennant-kite", x: 5650, y: 175, range: 48 },
  ],
  3: [
    { kind: "drumroll", x: 1150, y: 185, range: 34 },
    { kind: "springheel-seal", x: 3900, y: 185, range: 38 },
    { kind: "velvet-strongbox", x: 5000, y: 185, range: 1 },
  ],
  4: [
    { kind: "drumroll", x: 1100, y: 185, range: 32 },
    { kind: "pennant-kite", x: 2600, y: 178, range: 46 },
    { kind: "paper-moon-moth", x: 3700, y: 176, range: 42 },
    { kind: "velvet-strongbox", x: 5000, y: 185, range: 1 },
  ],
};

export const LANTERNWHEEL_LEVELS: Level[] = specs.map(
  ([id, title, width], index) => {
    const boss =
      index === 3
        ? {
            kind: "brass-ring-marshal" as const,
            x: width - 880,
            y: 248,
            range: 1,
          }
        : index === 4
          ? {
              kind: "lanternwheel-keeper" as const,
              x: width - 850,
              y: 248,
              range: 1,
            }
          : undefined;
    const gateGapStart = index < 3 ? width - 300 : undefined;
    const platforms: Level["platforms"] = gateGapStart
      ? [
          { x: 0, y: 248, w: gateGapStart, h: 22, solid: true },
          {
            x: gateGapStart + 66,
            y: 248,
            w: width - gateGapStart - 66,
            h: 22,
            solid: true,
          },
        ]
      : [{ x: 0, y: 248, w: width, h: 22, solid: true }];
    for (const enemy of ordinary[index]!) {
      if (enemy.kind === "pennant-kite" || enemy.kind === "paper-moon-moth")
        continue;
      platforms.push({
        x: enemy.x - enemy.range - 32,
        y: enemy.y,
        w: enemy.range * 2 + 64,
        h: 12,
      });
    }
    // Optional shelves are reachable from broad permanent decks and return to the same floor.
    const stamps = [0.19, 0.47, boss ? 0.62 : 0.78].map((ratio, i) => {
      const x = Math.round(width * ratio),
        y = 178;
      platforms.push({ x: x - 78, y: y + 17, w: 156, h: 12 });
      return { id: `${id}-stamp-${i + 1}`, x, y };
    });
    const checkpoints = [0.31, boss ? 0.65 : 0.69].map((ratio, i) => ({
      id: `${id}-relay-${i + 1}`,
      x: Math.round(width * ratio),
      y: 248,
    }));
    const lifts =
      index === 1 || index === 3 || index === 4
        ? [
            {
              x: Math.round(width * 0.4),
              y: 205,
              w: 82,
              h: 12,
              travelY: 54,
              period: 5.4,
            },
            {
              x: Math.round(width * 0.72),
              y: 205,
              w: 82,
              h: 12,
              travelY: 48,
              period: 5.8,
            },
          ]
        : [];
    return {
      id,
      title,
      width,
      intro: [
        "Read the pennants, then choose whether to cross the parade roller or wait on a fixed deck.",
        "Board a counterweighted lift when its padded platform reaches the landing.",
        "Follow the streamer marks through warm air and steer toward a broad landing.",
        "Combine the familiar rigging with a readable guardian warning and open crown.",
        "Rehearse the circus cues, then settle the wheel on a continuous dry arena.",
      ][index]!,
      palette: {
        ...palette,
        skyTop: ["#171b3b", "#1b2540", "#202240", "#291d3c", "#191b32"][index]!,
      },
      scenery: Array.from({ length: 12 }, (_, i) => ({
        kind: i % 3 === 0 ? ("hoist" as const) : ("loom" as const),
        x: 220 + i * (width / 12),
        y: 55 + (i % 2) * 27,
        w: 125,
        h: 100,
        color: i % 2 ? "#c54e48" : "#e7c982",
        parallax: 0.22 + (i % 3) * 0.1,
      })),
      spawn: { x: 38, y: 226 },
      platforms,
      hazards: gateGapStart ? [{ x: gateGapStart, w: 66 }] : [],
      checkpoints,
      stamps,
      enemies: [...ordinary[index]!, ...(boss ? [boss] : [])],
      powerUps:
        index === 1
          ? [{ kind: "spring", x: Math.round(width * 0.53), y: 228 }]
          : index === 2
            ? [{ kind: "sail", x: Math.round(width * 0.54), y: 220 }]
            : index === 3
              ? [{ kind: "guard", x: Math.round(width * 0.72), y: 228 }]
              : index === 4
                ? [{ kind: "guard", x: Math.round(width * 0.68), y: 228 }]
                : [],
      belts: [0.2, 0.34, 0.7].map((ratio, i) => ({
        x: Math.round(width * ratio),
        y: 242,
        w: 210,
        h: 6,
        direction: (i === 1 ? -1 : 1) as 1 | -1,
        speed: 38,
      })),
      lifts,
      updrafts:
        index >= 2
          ? [
              {
                x: Math.round(width * 0.42),
                y: 110,
                w: 180,
                h: 130,
                strength: 95,
              },
              {
                x: Math.round(width * 0.72),
                y: 108,
                w: 170,
                h: 132,
                strength: 105,
              },
            ]
          : [],
      ...(boss && { completion: "guardians" as const }),
      exit: { x: width - 72, y: 190, w: 34, h: 58 },
    };
  },
);
