import { PLAYER, rectanglesOverlap, type MotionState } from "./model.ts";

export const CANDY_ENEMY_KINDS = [
  "licorice-roller",
  "sugar-hopper",
  "taffy-puller",
  "caramel-drip",
  "marshmallow-bobber",
  "licorice-eel",
  "gumdrop-sentry",
  "lollipop-sentry",
  "cotton-drifter",
  "wafer-glider",
  "meringue-puffer",
  "jawbreaker-skipper",
] as const;
export const BEACH_ENEMY_KINDS = [
  "sand-crab",
  "gull-diver",
  "urchin-warden",
  "jelly-drifter",
  "shell-spinner",
] as const;
export const JUNGLE_ENEMY_KINDS = [
  "beetle-charger",
  "frog-leaper",
  "vine-lash",
  "spore-moth",
  "thorn-pod",
] as const;
export const SNOW_ENEMY_KINDS = [
  "frost-hare",
  "icicle-bat",
  "snow-burrower",
  "rime-ram",
  "blizzard-wisp",
] as const;
export const EMBER_ENEMY_KINDS = [
  "ember-slug",
  "cinder-bat",
  "magma-crab",
  "ash-wisp",
  "obsidian-hound",
] as const;
export const STAR_ENEMY_KINDS = [
  "void-mite",
  "prism-ray",
  "tentacle-grub",
  "gravity-jelly",
  "alien-stalker",
] as const;
export const HOTEL_ENEMY_KINDS = [
  "lost-luggage",
  "linen-wisp",
  "bell-cart",
  "keyhole-mimic",
  "sleepwalker-guest",
] as const;
export const CIRCUS_ENEMY_KINDS = [
  "drumroll",
  "pennant-kite",
  "springheel-seal",
  "paper-moon-moth",
  "velvet-strongbox",
] as const;
export const ENEMY_KINDS = [
  "reedling",
  "moth",
  "shellbud",
  "tidekeeper",
  "winder",
  "drone",
  "skitter",
  "hopper",
  ...CANDY_ENEMY_KINDS,
  ...BEACH_ENEMY_KINDS,
  ...JUNGLE_ENEMY_KINDS,
  ...SNOW_ENEMY_KINDS,
  ...EMBER_ENEMY_KINDS,
  ...STAR_ENEMY_KINDS,
  ...HOTEL_ENEMY_KINDS,
  ...CIRCUS_ENEMY_KINDS,
  "frost-sentinel",
  "glacier-golem",
  "rimewarden",
  "forge-sentinel",
  "slag-golem",
  "emberwright",
  "sentinel-drone",
  "hive-guardian",
  "broodmind",
  "bell-captain",
  "night-porter",
  "night-manager",
  "brass-ring-marshal",
  "lanternwheel-keeper",
  "furnace",
  "sentinel",
  "colossus",
  "moldmaster",
  "saltwarden",
  "strangler",
] as const;
export const POWER_KINDS = ["guard", "spring", "sail", "overdrive"] as const;

export type Enemy = {
  kind: (typeof ENEMY_KINDS)[number];
  x: number;
  y: number;
  range: number;
};
export type PowerUp = {
  kind: (typeof POWER_KINDS)[number];
  x: number;
  y: number;
};
export type BossSupply = {
  kind: "shield" | "pulse";
  index: number;
  x: number;
  y: number;
  expiresAt: number;
};
export const SPRING_SECONDS = 5;
export const POWER_RADIUS = 9;

export const BOSS_NAMES = {
  furnace: "Copper Furnace",
  sentinel: "Night Sentinel",
  colossus: "Storm Colossus",
  tidekeeper: "The Tidekeeper",
  moldmaster: "The Moldmaster",
  saltwarden: "The Saltwarden",
  strangler: "The Strangler",
  "frost-sentinel": "Frost Sentinel",
  "glacier-golem": "Glacier Golem",
  rimewarden: "The Rimewarden",
  "forge-sentinel": "Forge Sentinel",
  "slag-golem": "Slag Golem",
  emberwright: "The Emberwright",
  "sentinel-drone": "Sentinel Drone",
  "hive-guardian": "Hive Guardian",
  broodmind: "The Broodmind",
  "bell-captain": "The Bell Captain",
  "night-porter": "The Night Porter",
  "night-manager": "The Night Manager",
  "brass-ring-marshal": "The Brass Ring Marshal",
  "lanternwheel-keeper": "The Lanternwheel Keeper",
} as const;

export function bossName(enemy: Enemy) {
  return enemy.kind === "furnace" ||
    enemy.kind === "sentinel" ||
    enemy.kind === "colossus" ||
    enemy.kind === "tidekeeper" ||
    enemy.kind === "moldmaster" ||
    enemy.kind === "saltwarden" ||
    enemy.kind === "strangler" ||
    enemy.kind === "frost-sentinel" ||
    enemy.kind === "glacier-golem" ||
    enemy.kind === "rimewarden" ||
    enemy.kind === "forge-sentinel" ||
    enemy.kind === "slag-golem" ||
    enemy.kind === "emberwright" ||
    enemy.kind === "sentinel-drone" ||
    enemy.kind === "hive-guardian" ||
    enemy.kind === "broodmind" ||
    enemy.kind === "bell-captain" ||
    enemy.kind === "night-porter" ||
    enemy.kind === "night-manager" ||
    enemy.kind === "brass-ring-marshal" ||
    enemy.kind === "lanternwheel-keeper"
    ? BOSS_NAMES[enemy.kind]
    : undefined;
}

export function bossHealth(enemy: Enemy) {
  return enemy.kind === "colossus" ||
    enemy.kind === "tidekeeper" ||
    enemy.kind === "moldmaster" ||
    enemy.kind === "saltwarden" ||
    enemy.kind === "strangler" ||
    enemy.kind === "rimewarden" ||
    enemy.kind === "emberwright" ||
    enemy.kind === "broodmind" ||
    enemy.kind === "night-manager" ||
    enemy.kind === "lanternwheel-keeper"
    ? 6
    : 3;
}

export function isSixHitBoss(enemy: Enemy) {
  return bossHealth(enemy) === 6;
}

export const COLOSSUS_CYCLE = 3.5;
export const TIDEKEEPER_CYCLE = 5.4;
export const MOLDMASTER_CYCLE = 6;
export const SALTWARDEN_CYCLE = 6.4;
export const STRANGLER_CYCLE = 6;
export const FROST_SENTINEL_CYCLE = 4.4;
export const GLACIER_GOLEM_CYCLE = 5.0;
export const RIMEWARDEN_CYCLE = 6.6;
export const FORGE_SENTINEL_CYCLE = 4.6;
export const SLAG_GOLEM_CYCLE = 5.2;
export const EMBERWRIGHT_CYCLE = 6.8;
export const SENTINEL_DRONE_CYCLE = 4.8;
export const HIVE_GUARDIAN_CYCLE = 5.4;
export const BROODMIND_CYCLE = 7.0;
export const HOTEL_BOSS_CYCLE = 6.8;
export const HOTEL_GUARDIAN_CYCLE = 4.8;
export function hotelBossStage(hits = 0) {
  return hits < 2 ? 0 : hits < 4 ? 1 : 2;
}

export function hotelEnemyPhase(enemy: Enemy, time: number) {
  const phase = cycleTime(time, 4.2);
  if (enemy.kind === "lost-luggage") return phase < 2.7 ? "roll" : "latch";
  if (enemy.kind === "linen-wisp") return phase < 2.4 ? "folded" : "billow";
  if (enemy.kind === "bell-cart")
    return phase < 0.8 ? "brake-warning" : phase < 2.3 ? "push" : "braked";
  if (enemy.kind === "keyhole-mimic")
    return phase < 1.0 ? "key-turn" : phase < 2.7 ? "guarded" : "latch-open";
  if (enemy.kind === "sleepwalker-guest")
    return phase < 2.1 ? "stroll" : "drowse";
  return "still";
}

export function hotelEnemyMotion(enemy: Enemy, time: number) {
  const phase = cycleTime(time, 4.2);
  const direction = Math.floor(time / 4.2) % 2 === 0 ? 1 : -1;
  if (enemy.kind === "linen-wisp")
    return {
      offset: Math.sin(time * 1.1) * enemy.range,
      lift: 17 + Math.sin(time * 0.8) * 4,
      width: 24,
    };
  if (enemy.kind === "sleepwalker-guest")
    return { offset: Math.sin(time * 0.55) * enemy.range, lift: 0, width: 24 };
  if (enemy.kind === "bell-cart")
    return {
      offset:
        direction *
        (-enemy.range + 2 * enemy.range * smoothstep((phase - 0.8) / 1.5)),
      lift: 0,
      width: 30,
    };
  if (enemy.kind === "keyhole-mimic")
    return { offset: 0, lift: phase < 1 ? 2 : 0, width: 24 };
  return {
    offset:
      direction * (-enemy.range + 2 * enemy.range * Math.min(1, phase / 2.7)),
    lift: 0,
    width: 27,
  };
}

export function hotelEnemyStompGuarded(enemy: Enemy, time: number) {
  if (enemy.kind === "linen-wisp")
    return hotelEnemyPhase(enemy, time) !== "billow";
  if (enemy.kind === "bell-cart")
    return hotelEnemyPhase(enemy, time) !== "braked";
  if (enemy.kind === "keyhole-mimic")
    return hotelEnemyPhase(enemy, time) !== "latch-open";
  return false;
}

export function isHotelGuardian(enemy: Enemy) {
  return (
    enemy.kind === "bell-captain" ||
    enemy.kind === "night-porter" ||
    enemy.kind === "night-manager" ||
    enemy.kind === "brass-ring-marshal" ||
    enemy.kind === "lanternwheel-keeper"
  );
}

export function isCircusEnemy(enemy: Enemy) {
  return (
    (CIRCUS_ENEMY_KINDS as readonly string[]).includes(enemy.kind) ||
    enemy.kind === "brass-ring-marshal" ||
    enemy.kind === "lanternwheel-keeper"
  );
}
export function circusEnemyPhase(enemy: Enemy, time: number) {
  if (enemy.kind !== "velvet-strongbox") return "patrol";
  const phase = cycleTime(time, 3.6);
  return phase < 0.75 ? "latch-warning" : phase < 2.4 ? "guarded" : "open";
}
export function circusStompGuarded(enemy: Enemy, time: number) {
  return (
    enemy.kind === "velvet-strongbox" &&
    circusEnemyPhase(enemy, time) !== "open"
  );
}
export function circusBossCycle(enemy: Enemy) {
  return enemy.kind === "brass-ring-marshal" ? 5.2 : 5.8;
}
export function circusBossPhase(enemy: Enemy, time: number) {
  const phase = cycleTime(time, circusBossCycle(enemy));
  const openStart = enemy.kind === "brass-ring-marshal" ? 2.2 : 2.65;
  const openEnd = enemy.kind === "brass-ring-marshal" ? 4.6 : 4.25;
  return phase < 1.25
    ? "warning"
    : phase < openStart
      ? "gust"
      : phase < openEnd
        ? "open"
        : "recover";
}
export function circusBossWaves(enemy: Enemy, time: number, hits = 0) {
  if (
    enemy.kind !== "brass-ring-marshal" &&
    enemy.kind !== "lanternwheel-keeper"
  )
    return [];
  const period = circusBossCycle(enemy),
    cycle = Math.floor(time / period),
    phase = time - cycle * period;
  const start = 1.25,
    duration = 0.6;
  const starts =
    enemy.kind === "lanternwheel-keeper" && hits >= 2
      ? [start, start + 1.25]
      : [start];
  return starts.flatMap((at) =>
    phase >= at && phase < at + duration
      ? [
          {
            x:
              enemy.x +
              (cycle % 2 ? -1 : 1) * (40 + ((phase - at) / duration) * 230) -
              22,
            y: enemy.y - 10,
            w: 44,
            h: 9,
            direction: 1 as const,
            cycle,
          },
        ]
      : [],
  );
}
export function colossusMotion(time: number) {
  const cycle = Math.floor(time / COLOSSUS_CYCLE);
  const elapsed = time - cycle * COLOSSUS_CYCLE;
  const direction = cycle % 2 === 0 ? 1 : -1;
  const travel = Math.max(0, Math.min(1, (elapsed - 0.8) / 1.25));
  const eased = travel * travel * (3 - 2 * travel);
  return { position: direction * (eased * 2 - 1), direction, elapsed };
}

export function moldmasterStage(hits = 0) {
  return hits < 2 ? 0 : hits < 4 ? 1 : 2;
}

export function bossPhase(enemy: Enemy, time: number, hits = 0) {
  if (
    enemy.kind === "brass-ring-marshal" ||
    enemy.kind === "lanternwheel-keeper"
  )
    return circusBossPhase(enemy, time);
  if (enemy.kind === "bell-captain" || enemy.kind === "night-porter") {
    const phase = time % HOTEL_GUARDIAN_CYCLE;
    return phase < 0.9
      ? "warning"
      : phase < 2.7
        ? "charge"
        : phase < 4.2
          ? "open"
          : "recover";
  }
  if (enemy.kind === "night-manager") {
    const phase = time % HOTEL_BOSS_CYCLE;
    return phase < 1
      ? "warning"
      : phase < 3.2
        ? "charge"
        : phase < 5.0
          ? "open"
          : "recover";
  }
  if (enemy.kind === "forge-sentinel") {
    const phase = time % FORGE_SENTINEL_CYCLE;
    const chargeEnd = hits >= 2 ? 2.25 : 2.4;
    const openEnd = chargeEnd + (hits >= 2 ? 1.35 : 1.4);
    return phase < 0.8
      ? "warning"
      : phase < chargeEnd
        ? "charge"
        : phase < openEnd
          ? "open"
          : "recover";
  }
  if (enemy.kind === "slag-golem") {
    const phase = time % SLAG_GOLEM_CYCLE;
    const chargeEnd = hits >= 2 ? 2.75 : 2.9;
    const openEnd = chargeEnd + (hits >= 2 ? 1.35 : 1.4);
    return phase < 0.9
      ? "warning"
      : phase < chargeEnd
        ? "charge"
        : phase < openEnd
          ? "open"
          : "recover";
  }
  if (enemy.kind === "emberwright") {
    const phase = time % EMBERWRIGHT_CYCLE;
    const openSeconds = hits < 2 ? 2.2 : hits < 4 ? 2.0 : 1.8;
    return phase < 1.0
      ? "warning"
      : phase < 2.8
        ? "charge"
        : phase < 2.8 + openSeconds
          ? "open"
          : "recover";
  }
  if (enemy.kind === "sentinel-drone") {
    const phase = time % SENTINEL_DRONE_CYCLE;
    return phase < 0.9
      ? "warning"
      : phase < 2.6
        ? "charge"
        : phase < 4.0
          ? "open"
          : "recover";
  }
  if (enemy.kind === "hive-guardian") {
    const phase = time % HIVE_GUARDIAN_CYCLE;
    return phase < 1.0
      ? "warning"
      : phase < 3.1
        ? "charge"
        : phase < 4.5
          ? "open"
          : "recover";
  }
  if (enemy.kind === "broodmind") {
    const phase = time % BROODMIND_CYCLE;
    const openSeconds = hits < 2 ? 2.2 : hits < 4 ? 2.0 : 1.8;
    return phase < 1.0
      ? "warning"
      : phase < 2.8
        ? "charge"
        : phase < 2.8 + openSeconds
          ? "open"
          : "recover";
  }
  if (enemy.kind === "frost-sentinel") {
    const phase = time % FROST_SENTINEL_CYCLE;
    const chargeEnd = hits >= 2 ? 2.05 : 2.2;
    const openEnd = hits >= 2 ? 3.5 : 3.6;
    return phase < 0.7
      ? "warning"
      : phase < chargeEnd
        ? "charge"
        : phase < openEnd
          ? "open"
          : "recover";
  }
  if (enemy.kind === "glacier-golem") {
    const phase = time % GLACIER_GOLEM_CYCLE;
    const chargeEnd = hits >= 2 ? 2.7 : 2.8;
    const openEnd = hits >= 2 ? 3.95 : 4.1;
    return phase < 0.9
      ? "warning"
      : phase < chargeEnd
        ? "charge"
        : phase < openEnd
          ? "open"
          : "recover";
  }
  if (enemy.kind === "rimewarden") {
    const phase = time % RIMEWARDEN_CYCLE;
    const openSeconds = hits < 2 ? 2.2 : hits < 4 ? 2.0 : 1.7;
    return phase < 0.9
      ? "warning"
      : phase < 2.7
        ? "charge"
        : phase < 2.7 + openSeconds
          ? "open"
          : "recover";
  }
  if (enemy.kind === "saltwarden") {
    const stage = saltwardenStage(hits);
    const phase = time % SALTWARDEN_CYCLE;
    const openStart = 3.4;
    const openEnd = stage === 0 ? 5.4 : stage === 1 ? 5.2 : 4.9;
    return phase < 1
      ? "warning"
      : phase < openStart
        ? "charge"
        : phase < openEnd
          ? "open"
          : "recover";
  }
  if (enemy.kind === "strangler") {
    const phase = time % STRANGLER_CYCLE;
    const lash = hits < 2 ? 2.4 : 2.25;
    const openEnd = hits < 2 ? 4.4 : hits < 4 ? 4.25 : 4.05;
    return phase < 0.8
      ? "warning"
      : phase < lash
        ? "charge"
        : phase < openEnd
          ? "open"
          : "recover";
  }
  if (enemy.kind === "moldmaster") {
    const stage = moldmasterStage(hits);
    const phase = time % MOLDMASTER_CYCLE;
    if (stage === 0)
      return phase < 0.8
        ? "warning"
        : phase < 1.7
          ? "charge"
          : phase < 4.3
            ? "open"
            : "recover";
    if (stage === 1)
      return phase < 0.8
        ? "warning"
        : phase < 4
          ? "charge"
          : phase < 5.4
            ? "open"
            : "recover";
    return phase < 0.7
      ? "warning"
      : phase < 1.6
        ? "charge"
        : phase < 3.8
          ? "open"
          : "recover";
  }
  if (enemy.kind === "tidekeeper") {
    const phase = time % TIDEKEEPER_CYCLE;
    return phase < 1.15
      ? "warning"
      : phase < 2.25
        ? "charge"
        : phase < 4.35
          ? "open"
          : "recover";
  }
  if (enemy.kind !== "colossus") return "open";
  const { elapsed } = colossusMotion(time);
  return elapsed < 0.8
    ? "warning"
    : elapsed < 2.05
      ? "charge"
      : elapsed < 3.25
        ? "open"
        : "recover";
}

export function hotelBossWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind === "bell-captain" || enemy.kind === "night-porter") {
    const period = HOTEL_GUARDIAN_CYCLE;
    const phase = cycleTime(time, period);
    if (phase < 2.25 || phase >= 2.87) return [];
    const cycle = Math.floor(time / period);
    const direction = cycle % 2 === 0 ? 1 : -1;
    const travel = ((phase - 2.25) / 0.62) * 210;
    return [
      {
        x: enemy.x + direction * (34 + travel) - 18,
        y: enemy.y - 10,
        w: 36,
        h: 8,
        direction,
        cycle,
      },
    ];
  }
  if (enemy.kind !== "night-manager") return [];
  const cycle = Math.floor(time / HOTEL_BOSS_CYCLE);
  const phase = time - cycle * HOTEL_BOSS_CYCLE;
  const stage = hotelBossStage(hits);
  const starts = stage < 2 ? [3.05] : [3.0, 4.0];
  return starts.flatMap((start, index) => {
    if (phase < start || phase >= start + 0.62) return [];
    const direction = (cycle + stage + index) % 2 === 0 ? 1 : -1;
    const travel = ((phase - start) / 0.62) * (stage === 2 ? 190 : 250);
    return [
      {
        x: enemy.x + direction * (44 + travel) - 24,
        y: enemy.y - 10,
        w: 48,
        h: 9,
        direction,
        cycle,
      },
    ];
  });
}

export function tidekeeperMotion(enemy: Enemy, time: number) {
  const cycle = Math.floor(time / TIDEKEEPER_CYCLE);
  const phase = time - cycle * TIDEKEEPER_CYCLE;
  const direction = cycle % 2 === 0 ? 1 : -1;
  const travel =
    phase < 1.15
      ? 0
      : phase < 2.25
        ? (phase - 1.15) / 1.1
        : phase < 4.35
          ? 1
          : 1 - (phase - 4.35) / (TIDEKEEPER_CYCLE - 4.35);
  const progress = Math.max(0, Math.min(1, travel));
  const eased = progress * progress * (3 - 2 * progress);
  return {
    x: enemy.x + direction * enemy.range * eased,
    direction,
    cycle,
    phase,
  };
}

export function moldmasterMotion(enemy: Enemy, time: number, hits = 0) {
  const cycle = Math.floor(time / MOLDMASTER_CYCLE);
  const phase = time - cycle * MOLDMASTER_CYCLE;
  const stage = moldmasterStage(hits);
  const side = cycle % 2 === 0 ? 1 : -1;
  const direction = side;
  const center = enemy.x;
  let x: number;
  let lift = 0;
  let airborne = false;
  if (stage === 0) {
    const lane = center + side * 160;
    if (phase < 0.8) {
      x = center;
    } else if (phase < 1.7) {
      const t = smoothStep((phase - 0.8) / 0.9);
      x = center + (lane - center) * t;
      lift = 112 * Math.sin(t * Math.PI);
      airborne = true;
    } else if (phase < 2) {
      x = lane;
    } else if (phase < 4.3) {
      const t = smoothStep((phase - 2) / 1.3);
      x = lane + (center - lane) * t;
    } else {
      x = center;
    }
  } else if (stage === 1) {
    const lane = center + side * (side > 0 ? 330 : -400);
    if (phase < 0.8) {
      x = center;
    } else if (phase < 1.8) {
      const t = smoothStep((phase - 0.8) / 1);
      x = center + (lane - center) * t;
      lift = 82 * t;
      airborne = true;
    } else if (phase < 3.2) {
      x = lane;
      lift = 82 + Math.sin((phase - 1.8) * 3) * 4;
      airborne = true;
    } else if (phase < 4) {
      const t = smoothStep((phase - 3.2) / 0.8);
      x = lane + (center - lane) * t;
      lift = 82 * (1 - t);
      airborne = true;
    } else {
      x = center;
    }
  } else {
    const lane = center + side * 240;
    if (phase < 0.7) {
      x = center;
    } else if (phase < 1.6) {
      const t = smoothStep((phase - 0.7) / 0.9);
      x = center + (lane - center) * t;
      lift = 122 * Math.sin(t * Math.PI);
      airborne = true;
    } else if (phase < 1.9) {
      x = lane;
    } else if (phase < 2.3) {
      const t = smoothStep((phase - 1.9) / 0.4);
      x = lane + (center - lane) * t;
    } else {
      x = center;
    }
  }
  return { x, lift, direction, cycle, phase, stage, airborne };
}

export function moldmasterWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "moldmaster") return [];
  const { cycle, phase, direction, x, stage, lift } = moldmasterMotion(
    enemy,
    time,
    hits,
  );
  if (stage === 1 || lift > 4) return [];
  const window =
    stage === 0 ? phase >= 1.7 && phase < 2.2 : phase >= 1.6 && phase < 2.1;
  if (!window) return [];
  const phaseProgress = stage === 0 ? (phase - 1.7) / 0.5 : (phase - 1.6) / 0.5;
  const travel = Math.max(0, phaseProgress) * 170;
  const directions = [direction];
  return directions.map((waveDirection) => ({
    x: x + waveDirection * (48 + travel) - 10,
    y: enemy.y - 18,
    w: 20,
    h: 12,
    direction: waveDirection,
    cycle,
  }));
}

export function moldmasterWave(enemy: Enemy, time: number, hits = 0) {
  return moldmasterWaves(enemy, time, hits)[0];
}

export function saltwardenStage(hits = 0) {
  return hits < 2 ? 0 : hits < 4 ? 1 : 2;
}

export function saltwardenMotion(enemy: Enemy, time: number) {
  const cycle = Math.floor(time / SALTWARDEN_CYCLE);
  const phase = time - cycle * SALTWARDEN_CYCLE;
  const direction = cycle % 2 === 0 ? 1 : -1;
  // Anchor at the centre, lunge out, hold, return, then open at the centre.
  const warning = 1;
  const out = warning + 1.2;
  const hold = out + 0.4;
  const back = hold + 0.8;
  let progress = 0;
  if (phase < warning) progress = 0;
  else if (phase < out)
    progress = smoothStep((phase - warning) / (out - warning));
  else if (phase < hold) progress = 1;
  else if (phase < back)
    progress = 1 - smoothStep((phase - hold) / (back - hold));
  return {
    x: enemy.x + direction * enemy.range * progress,
    direction,
    cycle,
    phase,
  };
}

/** Foam leaves the shell as it settles from the lunge; stage three adds a second sheet. */
export function saltwardenWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "saltwarden") return [];
  const stage = saltwardenStage(hits);
  const { cycle, phase, direction, x } = saltwardenMotion(enemy, time);
  const out = 2.2;
  const windows: { from: number; reverse: boolean }[] =
    stage === 2
      ? [
          { from: out, reverse: true },
          { from: out + 0.85, reverse: false },
        ]
      : [{ from: out, reverse: true }];
  const waves = [];
  for (const window of windows) {
    if (phase < window.from || phase >= window.from + 0.62) continue;
    const travel = ((phase - window.from) / 0.62) * 250;
    const heading = window.reverse ? -direction : direction;
    waves.push({
      x: x + heading * (44 + travel) - 30,
      y: enemy.y - 10,
      w: 60,
      h: 8,
      direction: heading,
      cycle,
    });
  }
  return waves;
}

export function saltwardenWave(enemy: Enemy, time: number, hits = 0) {
  return saltwardenWaves(enemy, time, hits)[0];
}

function guardianLunge(
  enemy: Enemy,
  time: number,
  cycleSeconds: number,
  warning: number,
  out: number,
) {
  const cycle = Math.floor(time / cycleSeconds);
  const phase = time - cycle * cycleSeconds;
  const direction = cycle % 2 === 0 ? 1 : -1;
  const hold = out + 0.4;
  const back = hold + 0.8;
  let progress = 0;
  if (phase < warning) progress = 0;
  else if (phase < out)
    progress = smoothStep((phase - warning) / (out - warning));
  else if (phase < hold) progress = 1;
  else if (phase < back)
    progress = 1 - smoothStep((phase - hold) / (back - hold));
  return {
    x: enemy.x + direction * enemy.range * progress,
    direction,
    cycle,
    phase,
  };
}

export function snowGuardianMotion(enemy: Enemy, time: number) {
  return enemy.kind === "glacier-golem"
    ? guardianLunge(enemy, time, GLACIER_GOLEM_CYCLE, 0.9, 2.8)
    : guardianLunge(enemy, time, FROST_SENTINEL_CYCLE, 0.7, 2.2);
}

export function rimewardenMotion(enemy: Enemy, time: number) {
  return guardianLunge(enemy, time, RIMEWARDEN_CYCLE, 0.9, 2.7);
}

function snowFloorWaves(
  enemy: Enemy,
  motion: { x: number; direction: number; cycle: number; phase: number },
  windows: { from: number; reverse: boolean }[],
) {
  const waves = [];
  for (const window of windows) {
    if (motion.phase < window.from || motion.phase >= window.from + 0.62)
      continue;
    const travel = ((motion.phase - window.from) / 0.62) * 260;
    const heading = window.reverse ? -motion.direction : motion.direction;
    waves.push({
      x: motion.x + heading * (44 + travel) - 30,
      y: enemy.y - 10,
      w: 60,
      h: 8,
      direction: heading,
      cycle: motion.cycle,
    });
  }
  return waves;
}

export function snowGuardianWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "frost-sentinel" && enemy.kind !== "glacier-golem")
    return [];
  const motion = snowGuardianMotion(enemy, time);
  const windows =
    enemy.kind === "frost-sentinel"
      ? [
          { from: 1.0, reverse: true },
          ...(hits >= 2 ? [{ from: 1.55, reverse: false }] : []),
        ]
      : [
          { from: 1.2, reverse: true },
          ...(hits >= 2 ? [{ from: 2.0, reverse: false }] : []),
        ];
  return snowFloorWaves(enemy, motion, windows);
}

export function rimewardenWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "rimewarden") return [];
  const windows = [
    { from: 1.4, reverse: true },
    ...(hits >= 4 ? [{ from: 2.2, reverse: false }] : []),
  ];
  return snowFloorWaves(enemy, rimewardenMotion(enemy, time), windows);
}

export function emberGuardianMotion(enemy: Enemy, time: number, hits = 0) {
  return enemy.kind === "slag-golem"
    ? guardianLunge(enemy, time, SLAG_GOLEM_CYCLE, 0.9, hits >= 2 ? 2.75 : 2.9)
    : guardianLunge(
        enemy,
        time,
        FORGE_SENTINEL_CYCLE,
        0.8,
        hits >= 2 ? 2.25 : 2.4,
      );
}

export function emberwrightMotion(enemy: Enemy, time: number) {
  return guardianLunge(enemy, time, EMBERWRIGHT_CYCLE, 1.0, 2.8);
}

function emberFloorWaves(
  enemy: Enemy,
  motion: { x: number; direction: number; cycle: number; phase: number },
  windows: { from: number; reverse: boolean }[],
) {
  const waves = [];
  for (const window of windows) {
    if (motion.phase < window.from || motion.phase >= window.from + 0.7)
      continue;
    const travel = ((motion.phase - window.from) / 0.7) * 300;
    const heading = window.reverse ? -motion.direction : motion.direction;
    waves.push({
      x: motion.x + heading * (44 + travel) - 36,
      y: enemy.y - 12,
      w: 72,
      h: 10,
      direction: heading,
      cycle: motion.cycle,
    });
  }
  return waves;
}

export function emberGuardianWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "forge-sentinel" && enemy.kind !== "slag-golem") return [];
  const motion = emberGuardianMotion(enemy, time, hits);
  const windows =
    enemy.kind === "forge-sentinel"
      ? [
          { from: 1.0, reverse: true },
          ...(hits >= 2 ? [{ from: 1.6, reverse: false }] : []),
        ]
      : [
          { from: 1.2, reverse: true },
          ...(hits >= 2 ? [{ from: 1.9, reverse: false }] : []),
        ];
  return emberFloorWaves(enemy, motion, windows);
}

export function emberwrightWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "emberwright") return [];
  const windows = [
    { from: 1.5, reverse: true },
    ...(hits >= 4 ? [{ from: 2.4, reverse: false }] : []),
  ];
  return emberFloorWaves(enemy, emberwrightMotion(enemy, time), windows);
}

export function starGuardianMotion(enemy: Enemy, time: number, hits = 0) {
  void hits;
  return enemy.kind === "hive-guardian"
    ? guardianLunge(enemy, time, HIVE_GUARDIAN_CYCLE, 1.0, 3.1)
    : guardianLunge(enemy, time, SENTINEL_DRONE_CYCLE, 0.9, 2.6);
}

export function broodmindMotion(enemy: Enemy, time: number) {
  return guardianLunge(enemy, time, BROODMIND_CYCLE, 1.0, 2.8);
}

function starFloorWaves(
  enemy: Enemy,
  motion: { x: number; direction: number; cycle: number; phase: number },
  windows: { from: number; reverse: boolean }[],
) {
  const waves = [];
  for (const window of windows) {
    if (motion.phase < window.from || motion.phase >= window.from + 0.7)
      continue;
    const travel = ((motion.phase - window.from) / 0.7) * 300;
    const heading = window.reverse ? -motion.direction : motion.direction;
    waves.push({
      x: motion.x + heading * (44 + travel) - 36,
      y: enemy.y - 12,
      w: 72,
      h: 10,
      direction: heading,
      cycle: motion.cycle,
    });
  }
  return waves;
}

export function starGuardianWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "sentinel-drone" && enemy.kind !== "hive-guardian")
    return [];
  const motion = starGuardianMotion(enemy, time, hits);
  const windows =
    enemy.kind === "sentinel-drone"
      ? [
          { from: 1.5, reverse: true },
          ...(hits >= 2 ? [{ from: 2.1, reverse: false }] : []),
        ]
      : [
          { from: 1.5, reverse: true },
          ...(hits >= 2 ? [{ from: 2.2, reverse: false }] : []),
        ];
  return starFloorWaves(enemy, motion, windows);
}

export function broodmindWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "broodmind") return [];
  const windows = [
    { from: 1.5, reverse: true },
    ...(hits >= 4 ? [{ from: 2.4, reverse: false }] : []),
  ];
  return starFloorWaves(enemy, broodmindMotion(enemy, time), windows);
}

export function saltwardenStageName(hits = 0) {
  return hits < 2 ? 0 : hits < 4 ? 1 : 2;
}

export function stranglerMotion(enemy: Enemy, time: number) {
  const cycle = Math.floor(time / STRANGLER_CYCLE);
  const phase = time - cycle * STRANGLER_CYCLE;
  const direction = cycle % 2 === 0 ? 1 : -1;
  const coil = 0.8;
  const out = coil + 1.6;
  const hold = out + 0.4;
  const back = hold + 0.8;
  let progress = 0;
  if (phase < out)
    progress = phase < coil ? 0 : smoothStep((phase - coil) / (out - coil));
  else if (phase < hold) progress = 1;
  else if (phase < back)
    progress = 1 - smoothStep((phase - hold) / (back - hold));
  return {
    x: enemy.x + direction * enemy.range * progress,
    direction,
    cycle,
    phase,
  };
}

/** Vine sheets sweep the floor from the lash; the final stage returns one. */
export function stranglerWaves(enemy: Enemy, time: number, hits = 0) {
  if (enemy.kind !== "strangler") return [];
  const { cycle, phase, direction, x } = stranglerMotion(enemy, time);
  const windows =
    hits >= 4
      ? [
          { from: 0.8, reverse: false },
          { from: 1.6, reverse: true },
        ]
      : [{ from: 0.8, reverse: false }];
  const waves = [];
  for (const window of windows) {
    if (phase < window.from || phase >= window.from + 0.62) continue;
    const travel = ((phase - window.from) / 0.62) * 260;
    const heading = window.reverse ? -direction : direction;
    waves.push({
      x: x + heading * (44 + travel) - 30,
      y: enemy.y - 10,
      w: 60,
      h: 8,
      direction: heading,
      cycle,
    });
  }
  return waves;
}

export function stranglerWave(enemy: Enemy, time: number, hits = 0) {
  return stranglerWaves(enemy, time, hits)[0];
}

/** Jungle phases: the lash arm, the pod petals and the frog arc carry the cues. */
export function jungleEnemyPhase(enemy: Enemy, time: number) {
  if (enemy.kind === "beetle-charger") {
    const phase = cycleTime(time, 3.2);
    return phase < 0.6 ? "brace" : phase < 1.6 ? "charge" : "pause";
  }
  if (enemy.kind === "frog-leaper") {
    const phase = cycleTime(time, 2.8);
    return phase < 0.5 ? "squat" : phase < 1.9 ? "leap" : "retreat";
  }
  if (enemy.kind === "vine-lash") {
    const phase = cycleTime(time, 3.4);
    return phase < 1.4
      ? "retracted"
      : phase < 1.8
        ? "extending"
        : phase < 2.8
          ? "lash"
          : "retracting";
  }
  if (enemy.kind === "thorn-pod") {
    const phase = cycleTime(time, 4);
    return phase < 2.2
      ? "closed"
      : phase < 2.5
        ? "opening"
        : phase < 3.3
          ? "open"
          : "closing";
  }
  if (enemy.kind === "spore-moth") {
    const phase = cycleTime(time, 3);
    return phase < 1.5 ? "drift" : "flutter";
  }
  return "patrol";
}

export function jungleEnemyMotion(enemy: Enemy, time: number) {
  if (enemy.kind === "beetle-charger") {
    const phase = cycleTime(time, 3.2);
    const direction = Math.floor(time / 3.2) % 2 === 0 ? 1 : -1;
    const progress =
      phase < 0.6
        ? 0.18 * (phase / 0.6)
        : 0.18 + 0.82 * smoothstep((phase - 0.6) / 1);
    return {
      offset:
        direction * (-enemy.range + 2 * enemy.range * Math.min(1, progress)),
      lift: 0,
      width: 26,
    };
  }
  if (enemy.kind === "frog-leaper") {
    const period = 2.8;
    const boundedTime = Math.max(0, time);
    const phase = cycleTime(boundedTime, period);
    const leap = phase >= 0.5 && phase < 1.9 ? (phase - 0.5) / 1.4 : 0;
    const arc = phase >= 0.5 && phase < 1.9 ? Math.sin(leap * Math.PI) : 0;
    const retreat = phase >= 1.9 ? (phase - 1.9) / 0.9 : 0;
    return {
      offset:
        phase < 1.9
          ? -enemy.range + 2 * enemy.range * leap
          : enemy.range - 2 * enemy.range * retreat,
      lift: 26 * arc,
      width: 24,
    };
  }
  if (enemy.kind === "spore-moth") {
    return {
      offset: Math.sin(time * 0.8) * enemy.range,
      lift: 16 + Math.sin(time * 1.3) * 3,
      width: 22,
    };
  }
  if (enemy.kind === "thorn-pod") return { offset: 0, lift: 0, width: 24 };
  return { offset: 0, lift: 0, width: 24 };
}

export function isJungleEnemy(enemy: Enemy) {
  return (JUNGLE_ENEMY_KINDS as readonly string[]).includes(enemy.kind);
}

export function jungleStompGuarded(enemy: Enemy, time: number) {
  if (enemy.kind === "vine-lash")
    return jungleEnemyPhase(enemy, time) !== "retracted";
  if (enemy.kind === "thorn-pod")
    return jungleEnemyPhase(enemy, time) !== "open";
  return false;
}

export function snowEnemyPhase(enemy: Enemy, time: number) {
  if (enemy.kind === "frost-hare") {
    const phase = cycleTime(time, 2.9);
    return phase < 0.5 ? "crouch" : phase < 1.9 ? "bound" : "retreat";
  }
  if (enemy.kind === "icicle-bat") {
    const phase = cycleTime(time, 3.8);
    return phase < 1.2
      ? "hang"
      : phase < 1.6
        ? "crack"
        : phase < 2.3
          ? "drop"
          : "climb";
  }
  if (enemy.kind === "snow-burrower") {
    const phase = cycleTime(time, 3.6);
    return phase < 1.6
      ? "settled"
      : phase < 2.1
        ? "rumble"
        : phase < 3.1
          ? "erupt"
          : "sink";
  }
  if (enemy.kind === "rime-ram") {
    const phase = cycleTime(time, 4.2);
    return phase < 0.9 ? "paw" : phase < 2.5 ? "charge" : "winded";
  }
  if (enemy.kind === "blizzard-wisp") {
    const phase = cycleTime(time, 3.0);
    return phase < 1.8 ? "calm" : "flare";
  }
  return "patrol";
}

export function snowEnemyMotion(enemy: Enemy, time: number) {
  if (enemy.kind === "frost-hare") {
    const period = 2.9;
    const phase = cycleTime(time, period);
    const boundProgress = Math.max(0, Math.min(1, (phase - 0.5) / 1.4));
    const retreatProgress = Math.max(
      0,
      Math.min(1, (phase - 1.9) / (period - 1.9)),
    );
    const bounding = phase >= 0.5 && phase < 1.9;
    const arc = bounding ? (phase - 0.5) / 0.7 : 0;
    const lift = bounding
      ? arc < 1
        ? 22 * Math.sin(arc * Math.PI)
        : 14 * Math.sin((arc - 1) * Math.PI)
      : 0;
    const offset =
      phase < 0.5
        ? -enemy.range
        : phase < 1.9
          ? -enemy.range + 2 * enemy.range * boundProgress
          : enemy.range - 2 * enemy.range * retreatProgress;
    return {
      offset,
      lift,
      width: 24,
    };
  }
  if (enemy.kind === "icicle-bat") {
    const phase = cycleTime(time, 3.8);
    const drop = smoothstep((phase - 1.6) / 0.7);
    const climb = smoothstep((phase - 2.3) / 1.5);
    const lift =
      phase < 1.6 ? 26 : phase < 2.3 ? 26 - 20 * drop : 6 + 20 * climb;
    return { offset: 0, lift, width: 22 };
  }
  if (enemy.kind === "snow-burrower") {
    const phase = cycleTime(time, 3.6);
    const erupt = smoothstep((phase - 2.1) / 1.0);
    const sink = smoothstep((phase - 3.1) / 0.5);
    const lift = phase < 2.1 ? 0 : phase < 3.1 ? 22 * erupt : 22 * (1 - sink);
    return { offset: 0, lift, width: 24 };
  }
  if (enemy.kind === "rime-ram") {
    const phase = cycleTime(time, 4.2);
    const direction = Math.floor(time / 4.2) % 2 === 0 ? 1 : -1;
    const progress = smoothstep((phase - 0.9) / 1.6);
    return {
      offset: direction * (-enemy.range + 2 * enemy.range * progress),
      lift: 0,
      width: 30,
    };
  }
  if (enemy.kind === "blizzard-wisp") {
    return {
      offset: Math.sin(time * 0.7) * enemy.range,
      lift: 14 + Math.sin(time * 1.1) * 3,
      width: 20,
    };
  }
  return { offset: 0, lift: 0, width: 20 };
}

export function isSnowEnemy(enemy: Enemy) {
  return (SNOW_ENEMY_KINDS as readonly string[]).includes(enemy.kind);
}

export function snowStompGuarded(enemy: Enemy, time: number) {
  const phase = snowEnemyPhase(enemy, time);
  if (enemy.kind === "icicle-bat") return phase !== "hang" && phase !== "climb";
  if (enemy.kind === "snow-burrower") return phase === "erupt";
  if (enemy.kind === "rime-ram") return phase === "charge";
  if (enemy.kind === "blizzard-wisp") return phase === "flare";
  return false;
}

export function emberEnemyPhase(enemy: Enemy, time: number) {
  if (enemy.kind === "ember-slug") {
    const phase = cycleTime(time, 3.4);
    return phase < 2.4 ? "glide" : "pulse";
  }
  if (enemy.kind === "cinder-bat") {
    const phase = cycleTime(time, 3.6);
    return phase < 1.0
      ? "hang"
      : phase < 1.4
        ? "crack"
        : phase < 2.6
          ? "swoop"
          : "climb";
  }
  if (enemy.kind === "magma-crab") {
    const phase = cycleTime(time, 3.8);
    return phase < 2.0 ? "closed" : phase < 2.8 ? "vent" : "open";
  }
  if (enemy.kind === "ash-wisp") {
    const phase = cycleTime(time, 2.8);
    return phase < 1.6 ? "calm" : "flare";
  }
  if (enemy.kind === "obsidian-hound") {
    const phase = cycleTime(time, 4.6);
    return phase < 0.8
      ? "crouch"
      : phase < 2.6
        ? "leap"
        : phase < 3.8
          ? "land"
          : "recover";
  }
  return "patrol";
}

export function emberEnemyMotion(enemy: Enemy, time: number) {
  if (enemy.kind === "ember-slug") {
    const phase = cycleTime(time, 3.4);
    const glide = Math.max(0, Math.min(1, phase / 2.4));
    return {
      offset: -enemy.range + 2 * enemy.range * glide,
      lift: 0,
      width: 26,
    };
  }
  if (enemy.kind === "cinder-bat") {
    const phase = cycleTime(time, 3.6);
    const swoop = smoothstep((phase - 1.4) / 1.2);
    const climb = smoothstep((phase - 2.6) / 1.0);
    const lift =
      phase < 1.4 ? 24 : phase < 2.6 ? 24 - 18 * swoop : 6 + 18 * climb;
    const offset =
      phase >= 1.4 && phase < 2.6
        ? Math.sin(((phase - 1.4) / 1.2) * Math.PI * 2) * (enemy.range / 2)
        : 0;
    return { offset, lift, width: 22 };
  }
  if (enemy.kind === "magma-crab") {
    const phase = cycleTime(time, 3.8);
    return { offset: 0, lift: phase >= 2.0 && phase < 2.8 ? 2 : 0, width: 28 };
  }
  if (enemy.kind === "ash-wisp") {
    return {
      offset: Math.sin(time * 0.9) * enemy.range,
      lift: 16 + Math.sin(time * 1.3) * 3,
      width: 20,
    };
  }
  if (enemy.kind === "obsidian-hound") {
    const phase = cycleTime(time, 4.6);
    const leap = Math.max(0, Math.min(1, (phase - 0.8) / 1.8));
    const arc = phase >= 0.8 && phase < 2.6 ? Math.sin(leap * Math.PI) : 0;
    return {
      offset: -enemy.range + 2 * enemy.range * leap,
      lift: 26 * arc,
      width: 30,
    };
  }
  return { offset: 0, lift: 0, width: 20 };
}

export function isEmberEnemy(enemy: Enemy) {
  return (EMBER_ENEMY_KINDS as readonly string[]).includes(enemy.kind);
}

export function emberStompGuarded(enemy: Enemy, time: number) {
  const phase = emberEnemyPhase(enemy, time);
  if (enemy.kind === "cinder-bat") return phase !== "hang" && phase !== "climb";
  if (enemy.kind === "magma-crab") return phase !== "open";
  if (enemy.kind === "ash-wisp") return phase === "flare";
  return false;
}

export function starEnemyPhase(enemy: Enemy, time: number): string {
  if (enemy.kind === "void-mite") {
    const phase = cycleTime(time, 3.0);
    return phase < 1.8 ? "crawl" : "hop";
  }
  if (enemy.kind === "prism-ray") {
    const phase = cycleTime(time, 3.4);
    return phase < 1.6 ? "glide" : phase < 2.2 ? "bank" : "dive";
  }
  if (enemy.kind === "tentacle-grub") {
    const phase = cycleTime(time, 3.6);
    return phase < 1.6 ? "retracted" : phase < 2.8 ? "strike" : "recover";
  }
  if (enemy.kind === "gravity-jelly") {
    const phase = cycleTime(time, 3.2);
    return phase < 1.8 ? "dim" : "bloom";
  }
  if (enemy.kind === "alien-stalker") {
    const phase = cycleTime(time, 4.8);
    return phase < 1.2
      ? "stalk"
      : phase < 3.0
        ? "pounce"
        : phase < 4.0
          ? "settle"
          : "recover";
  }
  return "patrol";
}

export function starEnemyMotion(
  enemy: Enemy,
  time: number,
): { offset: number; lift: number; width?: number; dip?: number } {
  if (enemy.kind === "void-mite") {
    const phase = cycleTime(time, 3.0);
    const crawl = Math.min(1, phase / 1.8);
    const hopping = phase >= 1.8;
    const hop = hopping ? (phase - 1.8) / 1.2 : 0;
    return {
      offset: -enemy.range + 2 * enemy.range * crawl,
      lift: hopping ? 18 * Math.sin(hop * Math.PI) : 0,
      width: 22,
    };
  }
  if (enemy.kind === "prism-ray") {
    const phase = cycleTime(time, 3.4);
    return {
      offset: Math.sin((phase / 3.4) * Math.PI * 2) * Math.min(enemy.range, 26),
      lift: phase < 1.6 ? 0 : phase < 2.2 ? 10 : -14,
      width: 30,
    };
  }
  if (enemy.kind === "tentacle-grub") {
    return { offset: 0, lift: 0, width: 26 };
  }
  if (enemy.kind === "gravity-jelly") {
    const phase = cycleTime(time, 3.2);
    return {
      offset: 0,
      lift: 20 * Math.sin((phase / 3.2) * Math.PI * 2),
      width: 24,
    };
  }
  if (enemy.kind === "alien-stalker") {
    const phase = cycleTime(time, 4.8);
    const direction = Math.floor(time / 4.8) % 2 === 0 ? 1 : -1;
    const reach = Math.min(enemy.range, 40);
    const pounce = smoothstep((phase - 1.2) / 1.8);
    const arc = phase >= 1.2 && phase < 3.0 ? Math.sin(pounce * Math.PI) : 0;
    return {
      offset: direction * (-reach + 2 * reach * pounce),
      lift: 26 * arc,
      width: 30,
    };
  }
  return { offset: 0, lift: 0, width: 20 };
}

export function isStarEnemy(enemy: Enemy) {
  return (STAR_ENEMY_KINDS as readonly string[]).includes(enemy.kind);
}

export function starStompGuarded(enemy: Enemy, time: number): boolean {
  const phase = starEnemyPhase(enemy, time);
  if (enemy.kind === "prism-ray") return phase === "dive";
  if (enemy.kind === "tentacle-grub") return phase === "strike";
  if (enemy.kind === "gravity-jelly") return phase === "bloom";
  return false;
}

export function isHotelEnemy(enemy: Enemy) {
  return (HOTEL_ENEMY_KINDS as readonly string[]).includes(enemy.kind);
}

/** Beach patrol phases: shape and posture carry the state, colour only supports it. */
export function beachEnemyPhase(enemy: Enemy, time: number) {
  if (enemy.kind === "sand-crab") {
    const phase = cycleTime(time, 3);
    return phase < 0.55 ? "brace" : phase < 2 ? "scuttle" : "pause";
  }
  if (enemy.kind === "gull-diver") {
    const phase = cycleTime(time, 4.6);
    return phase < 1.9
      ? "glide"
      : phase < 2.3
        ? "fold"
        : phase < 3.1
          ? "dive"
          : "climb";
  }
  if (enemy.kind === "urchin-warden") {
    const phase = cycleTime(time, 3.6);
    return phase < 1.3
      ? "armed"
      : phase < 1.7
        ? "retracting"
        : phase < 2.9
          ? "retracted"
          : "extending";
  }
  if (enemy.kind === "jelly-drifter") {
    const phase = cycleTime(time, 3.2);
    return phase < 0.7
      ? "drift"
      : phase < 1.3
        ? "compress"
        : phase < 2.3
          ? "compressed"
          : "expand";
  }
  if (enemy.kind === "shell-spinner") {
    const phase = cycleTime(time, 3.8);
    return phase < 2 ? "roll" : phase < 2.8 ? "spin" : "retract";
  }
  return "patrol";
}

export function beachEnemyMotion(enemy: Enemy, time: number) {
  if (enemy.kind === "sand-crab") {
    const phase = cycleTime(time, 3);
    const direction = Math.floor(time / 3) % 2 === 0 ? 1 : -1;
    const progress = smoothstep((phase - 0.55) / 1.45);
    return {
      offset: direction * (-enemy.range + 2 * enemy.range * progress),
      lift: 0,
      width: 24,
    };
  }
  if (enemy.kind === "gull-diver") {
    const phase = cycleTime(time, 4.6);
    const glide = phase < 1.9 ? Math.sin((phase / 1.9) * Math.PI) : 0;
    const dive =
      phase < 2.3 ? 0 : phase < 3.1 ? smoothstep((phase - 2.3) / 0.8) : 1;
    const climb = phase < 3.1 ? 1 : 1 - smoothstep((phase - 3.1) / 1.5);
    return {
      offset: glide * enemy.range,
      lift: 18 * (1 - dive * climb),
      width: 24,
    };
  }
  if (enemy.kind === "shell-spinner") {
    const phase = cycleTime(time, 3.8);
    const direction = Math.floor(time / 3.8) % 2 === 0 ? 1 : -1;
    const progress = smoothstep(phase / 2);
    return {
      offset: direction * (-enemy.range + 2 * enemy.range * progress),
      lift: 0,
      width: 22,
    };
  }
  if (enemy.kind === "jelly-drifter") {
    return {
      offset: Math.sin(time * 0.7) * enemy.range,
      lift: 14 + Math.sin(time * 1.1) * 3,
      width: 20,
    };
  }
  if (enemy.kind === "urchin-warden") {
    return { offset: 0, lift: 0, width: 22 };
  }
  return { offset: 0, lift: 0, width: 20 };
}

export function isBeachEnemy(enemy: Enemy) {
  return (BEACH_ENEMY_KINDS as readonly string[]).includes(enemy.kind);
}

export function beachStompGuarded(enemy: Enemy, time: number) {
  if (enemy.kind === "urchin-warden")
    return beachEnemyPhase(enemy, time) !== "retracted";
  if (enemy.kind === "jelly-drifter")
    return beachEnemyPhase(enemy, time) !== "compressed";
  if (enemy.kind === "shell-spinner")
    return beachEnemyPhase(enemy, time) !== "spin";
  return false;
}

export function bossGuarded(enemy: Enemy, time: number, hits = 0) {
  return (
    bossName(enemy) !== undefined && bossPhase(enemy, time, hits) !== "open"
  );
}

export function tidekeeperWave(enemy: Enemy, time: number) {
  if (enemy.kind !== "tidekeeper") return undefined;
  const { cycle, phase, direction, x } = tidekeeperMotion(enemy, time);
  if (phase < 1.15 || phase >= 2.25) return undefined;
  const travel = (phase - 1.15) * 360;
  return {
    x: x + direction * (44 + travel) - 9,
    y: enemy.y - 16,
    w: 18,
    h: 10,
    direction,
    cycle,
  };
}

export function shellbudOpen(enemy: Enemy, time: number) {
  if (enemy.kind !== "shellbud") return false;
  const phase = (((time + enemy.x / 100) % 3.4) + 3.4) % 3.4;
  return phase < 1.6;
}

function licoriceLeg(time: number) {
  const roundTrip = ((time % 6.4) + 6.4) % 6.4;
  const returning = roundTrip >= 3.2;
  return {
    phase: returning ? roundTrip - 3.2 : roundTrip,
    direction: returning ? -1 : 1,
  };
}

export function isCandyEnemy(enemy: Enemy) {
  return (CANDY_ENEMY_KINDS as readonly string[]).includes(enemy.kind);
}

export function isFlyingEnemy(enemy: Enemy) {
  return (
    enemy.kind === "drone" ||
    enemy.kind === "moth" ||
    enemy.kind === "marshmallow-bobber" ||
    enemy.kind === "licorice-eel" ||
    enemy.kind === "cotton-drifter" ||
    enemy.kind === "wafer-glider" ||
    enemy.kind === "gull-diver" ||
    enemy.kind === "jelly-drifter" ||
    enemy.kind === "pennant-kite" ||
    enemy.kind === "paper-moon-moth" ||
    enemy.kind === "spore-moth" ||
    enemy.kind === "icicle-bat" ||
    enemy.kind === "blizzard-wisp" ||
    enemy.kind === "cinder-bat" ||
    enemy.kind === "ash-wisp" ||
    enemy.kind === "prism-ray" ||
    enemy.kind === "gravity-jelly" ||
    enemy.kind === "linen-wisp"
  );
}

function cycleTime(time: number, period: number) {
  return ((time % period) + period) % period;
}

function smoothstep(progress: number) {
  const t = Math.max(0, Math.min(1, progress));
  return t * t * (3 - 2 * t);
}

function smoothStep(progress: number) {
  return smoothstep(progress);
}

export function candyEnemyPhase(enemy: Enemy, time: number) {
  if (enemy.kind === "licorice-roller") {
    const { phase } = licoriceLeg(time);
    return phase < 0.7 ? "windup" : phase < 2.1 ? "roll" : "rest";
  }
  if (enemy.kind === "sugar-hopper") {
    const phase = cycleTime(time, 2.8);
    return phase < 0.45 ? "compress" : phase < 1.55 ? "double-hop" : "recover";
  }
  if (enemy.kind === "taffy-puller") {
    const phase = cycleTime(time, 3.2);
    return phase < 0.6
      ? "tense"
      : phase < 2
        ? "stretch"
        : phase < 2.4
          ? "hold"
          : "retract";
  }
  if (enemy.kind === "caramel-drip") {
    const phase = cycleTime(time, 3);
    return phase < 1
      ? "hang"
      : phase < 1.8
        ? "fall"
        : phase < 2.4
          ? "puddle"
          : "rise";
  }
  if (enemy.kind === "marshmallow-bobber") {
    return Math.sin(time * 1.3) > 0 ? "float" : "sink";
  }
  if (enemy.kind === "licorice-eel") {
    const phase = cycleTime(time, 4.2);
    return phase < 1
      ? "surface"
      : phase < 2.2
        ? "arc"
        : phase < 3
          ? "dive"
          : "hidden";
  }
  if (enemy.kind === "gumdrop-sentry") {
    const phase = cycleTime(time, 3);
    return phase < 1.2
      ? "closed"
      : phase < 2.2
        ? "opening"
        : phase < 2.6
          ? "open"
          : "closing";
  }
  if (enemy.kind === "lollipop-sentry") {
    const phase = cycleTime(time, 2.6);
    return phase < 1
      ? "face"
      : phase < 1.3
        ? "turn"
        : phase < 2
          ? "edge"
          : "return";
  }
  if (enemy.kind === "cotton-drifter") {
    return Math.cos(time * 0.55) > 0.55 ? "pause" : "drift";
  }
  if (enemy.kind === "wafer-glider") {
    return Math.sin(time * 1.5) > 0.8 ? "fold" : "glide";
  }
  if (enemy.kind === "meringue-puffer") {
    const phase = cycleTime(time, 3.4);
    return phase < 0.8
      ? "rest"
      : phase < 1.4
        ? "inflate"
        : phase < 2.4
          ? "puffed"
          : "deflate";
  }
  if (enemy.kind === "jawbreaker-skipper") {
    const phase = cycleTime(time, 2.2);
    return phase < 0.4 ? "wind" : phase < 1.5 ? "bounce" : "rest";
  }
  return "patrol";
}

export function candyEnemyMotion(enemy: Enemy, time: number) {
  if (enemy.kind === "licorice-roller") {
    const { phase, direction } = licoriceLeg(time);
    const progress = Math.max(0, Math.min(1, (phase - 0.7) / 1.4));
    return {
      offset: direction * (-enemy.range + 2 * enemy.range * progress),
      lift: 0,
      width: 20,
    };
  }
  if (enemy.kind === "sugar-hopper") {
    const phase = cycleTime(time, 2.8);
    const hop = phase >= 0.45 && phase < 1.55 ? phase - 0.45 : 0;
    const lift =
      hop < 0.55
        ? 22 * Math.sin((hop / 0.55) * Math.PI)
        : 18 * Math.sin(((hop - 0.55) / 0.55) * Math.PI);
    return {
      offset: Math.sin(time * 1.3) * enemy.range,
      lift: Math.max(0, lift),
      width: 20,
    };
  }
  if (enemy.kind === "taffy-puller") {
    const phase = cycleTime(time, 3.2);
    const stretch =
      phase < 0.6
        ? 0
        : phase < 2
          ? smoothstep((phase - 0.6) / 1.4)
          : phase < 2.4
            ? 1
            : 1 - smoothstep((phase - 2.4) / 0.8);
    return {
      offset: Math.sin(time * 0.9) * enemy.range * 0.25,
      lift: 0,
      width: 20 + 24 * stretch,
    };
  }
  if (enemy.kind === "caramel-drip") {
    const phase = cycleTime(time, 3);
    const lift =
      phase < 1
        ? 24
        : phase < 1.8
          ? 24 * (1 - smoothstep((phase - 1) / 0.8))
          : phase < 2.4
            ? 0
            : 24 * smoothstep((phase - 2.4) / 0.6);
    return { offset: 0, lift, width: 20 };
  }
  if (enemy.kind === "marshmallow-bobber") {
    return {
      offset: Math.sin(time * 0.7) * enemy.range,
      lift: 12 + Math.sin(time * 1.3) * 5,
      width: 20,
    };
  }
  if (enemy.kind === "licorice-eel") {
    const phase = cycleTime(time, 4.2);
    const arc =
      phase < 1
        ? 0
        : phase < 2.2
          ? Math.sin(((phase - 1) / 1.2) * Math.PI)
          : phase < 3
            ? Math.max(0, 1 - (phase - 2.2) / 0.8)
            : 0;
    return {
      offset: Math.sin(time * 0.8) * enemy.range,
      lift: 4 + 16 * arc,
      width: 20,
    };
  }
  if (enemy.kind === "meringue-puffer") {
    const phase = cycleTime(time, 3.4);
    const puff =
      phase < 0.8
        ? 0
        : phase < 1.4
          ? smoothstep((phase - 0.8) / 0.6)
          : phase < 2.4
            ? 1
            : 1 - smoothstep((phase - 2.4) / 1);
    return {
      offset: Math.sin(time) * enemy.range,
      lift: 0,
      width: 20 + 10 * puff,
    };
  }
  if (enemy.kind === "jawbreaker-skipper") {
    const phase = cycleTime(time, 2.2);
    const hop = phase >= 0.4 && phase < 1.5 ? (phase - 0.4) / 1.1 : 0;
    return {
      offset: Math.sin(time * 1.9) * enemy.range,
      lift: 16 * Math.sin(hop * Math.PI),
      width: 20,
    };
  }
  return {
    offset:
      enemy.kind === "cotton-drifter"
        ? Math.sin(time * 0.55) * enemy.range
        : Math.sin(time * 1.75) * enemy.range,
    lift:
      enemy.kind === "cotton-drifter"
        ? 9 + Math.sin(time * 0.9) * 3
        : enemy.kind === "wafer-glider"
          ? 7 + Math.sin(time * 1.2) * 3
          : 0,
    width: 20,
  };
}

export function candyStompGuarded(enemy: Enemy, time: number) {
  if (enemy.kind === "gumdrop-sentry")
    return candyEnemyPhase(enemy, time) !== "open";
  if (enemy.kind === "lollipop-sentry")
    return candyEnemyPhase(enemy, time) !== "face";
  if (enemy.kind === "meringue-puffer")
    return candyEnemyPhase(enemy, time) !== "rest";
  return false;
}

export function enemyBounds(enemy: Enemy, time: number, hits = 0) {
  const boss = bossName(enemy);
  const drone = enemy.kind === "drone";
  const candyMotion = isCandyEnemy(enemy)
    ? candyEnemyMotion(enemy, time)
    : undefined;
  const beachMotion = isBeachEnemy(enemy)
    ? beachEnemyMotion(enemy, time)
    : undefined;
  const jungleMotion = isJungleEnemy(enemy)
    ? jungleEnemyMotion(enemy, time)
    : undefined;
  const snowMotion = isSnowEnemy(enemy)
    ? snowEnemyMotion(enemy, time)
    : undefined;
  const emberMotion = isEmberEnemy(enemy)
    ? emberEnemyMotion(enemy, time)
    : undefined;
  const starMotion = isStarEnemy(enemy)
    ? starEnemyMotion(enemy, time)
    : undefined;
  const hotelMotion = isHotelEnemy(enemy)
    ? hotelEnemyMotion(enemy, time)
    : undefined;
  const moldMotion =
    enemy.kind === "moldmaster"
      ? moldmasterMotion(enemy, time, hits)
      : undefined;
  const w =
    enemy.kind === "colossus"
      ? 76
      : enemy.kind === "emberwright" ||
          enemy.kind === "broodmind" ||
          enemy.kind === "night-manager"
        ? 92
        : enemy.kind === "bell-captain" || enemy.kind === "night-porter"
          ? 52
          : enemy.kind === "tidekeeper" ||
              enemy.kind === "moldmaster" ||
              enemy.kind === "saltwarden" ||
              enemy.kind === "strangler" ||
              enemy.kind === "rimewarden"
            ? 88
            : enemy.kind === "frost-sentinel"
              ? 40
              : enemy.kind === "glacier-golem"
                ? 46
                : enemy.kind === "forge-sentinel" ||
                    enemy.kind === "sentinel-drone"
                  ? 44
                  : enemy.kind === "slag-golem" ||
                      enemy.kind === "hive-guardian"
                    ? 48
                    : boss
                      ? 36
                      : (candyMotion?.width ??
                        beachMotion?.width ??
                        jungleMotion?.width ??
                        snowMotion?.width ??
                        emberMotion?.width ??
                        starMotion?.width ??
                        hotelMotion?.width ??
                        20);
  const h =
    enemy.kind === "colossus"
      ? 46
      : enemy.kind === "night-manager" ||
          enemy.kind === "tidekeeper" ||
          enemy.kind === "moldmaster"
        ? 52
        : enemy.kind === "saltwarden" || enemy.kind === "strangler"
          ? 56
          : enemy.kind === "rimewarden"
            ? 42
            : enemy.kind === "frost-sentinel"
              ? 34
              : enemy.kind === "glacier-golem"
                ? 36
                : enemy.kind === "forge-sentinel" ||
                    enemy.kind === "sentinel-drone"
                  ? 38
                  : enemy.kind === "slag-golem" ||
                      enemy.kind === "hive-guardian"
                    ? 40
                    : enemy.kind === "emberwright" || enemy.kind === "broodmind"
                      ? 44
                      : boss
                        ? 26
                        : 14;
  const speed =
    enemy.kind === "skitter" ? 3.6 : drone ? 2.15 : boss ? 1.25 : 1.75;
  const phase = time * speed;
  const shellPhase = (((time + enemy.x / 100) % 3.4) + 3.4) % 3.4;
  const lift =
    candyMotion?.lift ??
    beachMotion?.lift ??
    jungleMotion?.lift ??
    snowMotion?.lift ??
    emberMotion?.lift ??
    starMotion?.lift ??
    hotelMotion?.lift ??
    (enemy.kind === "hopper"
      ? 21 * Math.max(0, Math.sin(phase * 2))
      : drone || enemy.kind === "moth"
        ? -Math.sin(phase * 2) * 7
        : 0);
  return {
    x:
      enemy.kind === "colossus"
        ? enemy.x + colossusMotion(time).position * enemy.range - w / 2
        : enemy.kind === "shellbud"
          ? shellPhase < 1.9
            ? enemy.x
            : enemy.x +
              Math.sin(((shellPhase - 1.9) / 1.5) * Math.PI) * enemy.range
          : enemy.kind === "tidekeeper"
            ? tidekeeperMotion(enemy, time).x - w / 2
            : enemy.kind === "saltwarden"
              ? saltwardenMotion(enemy, time).x - w / 2
              : enemy.kind === "strangler"
                ? stranglerMotion(enemy, time).x - w / 2
                : enemy.kind === "rimewarden"
                  ? rimewardenMotion(enemy, time).x - w / 2
                  : enemy.kind === "frost-sentinel" ||
                      enemy.kind === "glacier-golem"
                    ? snowGuardianMotion(enemy, time).x - w / 2
                    : enemy.kind === "emberwright"
                      ? emberwrightMotion(enemy, time).x - w / 2
                      : enemy.kind === "broodmind"
                        ? broodmindMotion(enemy, time).x - w / 2
                        : enemy.kind === "forge-sentinel" ||
                            enemy.kind === "slag-golem"
                          ? emberGuardianMotion(enemy, time, hits).x - w / 2
                          : enemy.kind === "sentinel-drone" ||
                              enemy.kind === "hive-guardian"
                            ? starGuardianMotion(enemy, time, hits).x - w / 2
                            : enemy.kind === "moldmaster"
                              ? moldMotion!.x - w / 2
                              : candyMotion
                                ? enemy.x + candyMotion.offset - w / 2
                                : beachMotion
                                  ? enemy.x + beachMotion.offset - w / 2
                                  : jungleMotion
                                    ? enemy.x + jungleMotion.offset - w / 2
                                    : snowMotion
                                      ? enemy.x + snowMotion.offset - w / 2
                                      : emberMotion
                                        ? enemy.x + emberMotion.offset - w / 2
                                        : hotelMotion
                                          ? enemy.x + hotelMotion.offset - w / 2
                                          : starMotion
                                            ? enemy.x +
                                              starMotion.offset -
                                              w / 2
                                            : enemy.x +
                                              (enemy.kind === "reedling" ||
                                              enemy.kind === "moth"
                                                ? Math.max(
                                                    -1,
                                                    Math.min(
                                                      1,
                                                      Math.sin(time * 1.05) *
                                                        1.3,
                                                    ),
                                                  )
                                                : Math.sin(phase)) *
                                                enemy.range -
                                              w / 2,
    y: enemy.y - h - lift - (moldMotion?.lift ?? 0),
    w,
    h,
  };
}

/** Maximum left and right reach across one behavior cycle, used by level validation. */
export function enemyPatrolReach(enemy: Enemy) {
  let left = 0;
  let right = 0;
  for (let frame = 0; frame <= 600; frame++) {
    const bounds = enemyBounds(enemy, frame / 60);
    left = Math.max(left, enemy.x - bounds.x);
    right = Math.max(right, bounds.x + bounds.w - enemy.x);
  }
  return { left: Math.ceil(left), right: Math.ceil(right) };
}

export function powerTouches(
  player: MotionState,
  power: Pick<PowerUp, "x" | "y">,
) {
  return rectanglesOverlap(
    { x: player.x, y: player.y, w: PLAYER.width, h: PLAYER.height },
    {
      x: power.x - POWER_RADIUS,
      y: power.y - POWER_RADIUS,
      w: POWER_RADIUS * 2,
      h: POWER_RADIUS * 2,
    },
  );
}

export function enemyContact(
  previous: MotionState,
  player: MotionState,
  enemy: Enemy,
  previousTime: number,
  time: number,
  hits = 0,
) {
  const body = enemyBounds(enemy, time, hits);
  const oldBody = enemyBounds(enemy, previousTime, hits);
  const bottom = player.y + PLAYER.height;
  const previousBottom = previous.y + PLAYER.height;
  const stomp =
    player.y > previous.y &&
    previousBottom <= oldBody.y + 2 &&
    bottom >= body.y &&
    player.x + PLAYER.width > body.x + 1 &&
    player.x < body.x + body.w - 1;
  if (stomp) return "stomp";
  return rectanglesOverlap(
    { x: player.x, y: player.y, w: PLAYER.width, h: PLAYER.height },
    body,
  )
    ? "hit"
    : null;
}

export function stompBounce(
  player: MotionState,
  enemy: Enemy,
  time: number,
  hits = 0,
) {
  return {
    ...player,
    y: enemyBounds(enemy, time, hits).y - PLAYER.height,
    vy: -174,
    grounded: false,
    coyote: 0,
  };
}
