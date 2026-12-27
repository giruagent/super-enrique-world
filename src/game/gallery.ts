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
  story: string;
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

const ENEMY_STORIES: Record<Enemy["kind"], string> = {
  reedling:
    "A reedling learned to guard the canal by listening for footsteps beneath the watergrass.",
  moth: "This moth circles the lanterns that once guided night crews safely between workshops.",
  shellbud:
    "A shellbud rolls toward every new sound, hoping the old relay bell will ring again.",
  tidekeeper:
    "The Tidekeeper tends the sea wall, waiting for the signal that calls the harbor home.",
  winder:
    "A loose spring from the clockworks gave this winder a tireless route around the yard.",
  drone:
    "The little drone still follows its last repair order: keep the roofline clear until dawn.",
  skitter:
    "A skitter scurries between warm gears, collecting the soft clicks of a sleeping workshop.",
  hopper:
    "This hopper leaps from beam to beam, chasing the bright dust left by the loom crew.",
  "licorice-roller":
    "The licorice roller guards the oven's cooling lane, leaving a glossy trail in its wake.",
  "sugar-hopper":
    "A sugar hopper bounces through the market rafters where the candy makers stored their bells.",
  "taffy-puller":
    "The taffy puller stretches a ribbon across the quay to mark the tide's turning hour.",
  "caramel-drip":
    "Caramel drips from this patient sentinel, sealing cracks in the old canal stones.",
  "marshmallow-bobber":
    "The marshmallow bobber floats above the ovens, keeping watch on every rising plume.",
  "licorice-eel":
    "A licorice eel slips through the syrup channel, following a current only it can feel.",
  "gumdrop-sentry":
    "The gumdrop sentry keeps the tower's upper walk bright with its polished candy shell.",
  "lollipop-sentry":
    "A lollipop sentry stands at the market bend, its striped staff marking the safe crossing.",
  "cotton-drifter":
    "The cotton drifter rides warm updrafts, carrying scraps of old festival songs.",
  "wafer-glider":
    "A wafer glider coasts between tower balconies, mapping the quietest path down.",
  "meringue-puffer":
    "The meringue puffer saves a cloud of sweetness for anyone who disturbs its bakery perch.",
  "jawbreaker-skipper":
    "A jawbreaker skipper bounces across the tiles, counting each tap like a drumbeat.",
  "sand-crab":
    "The sand crab tends a beachside cache, tucking each lost shell beneath a warm stone.",
  "gull-diver":
    "This gull dives wherever the surf flashes, mistaking relay sparks for silver fish.",
  "urchin-warden":
    "An urchin warden holds the tidepool gate until the water settles into its familiar pattern.",
  "jelly-drifter":
    "The jelly drifter follows the moonlit current, glowing when the shore surge turns.",
  "shell-spinner":
    "A shell spinner polishes the lighthouse stair, leaving a spiral in the salt dust.",
  "beetle-charger":
    "The beetle charger clears roots from the trail with the stubbornness of a tiny plow.",
  "frog-leaper":
    "A frog leaper practices the same broad jump each dusk, aiming for a leaf that keeps drifting away.",
  "vine-lash":
    "The vine lash guards a shrine path where the canopy once carried messages between villages.",
  "spore-moth":
    "A spore moth shakes pale lantern dust from its wings above the sunken steps.",
  "thorn-pod":
    "The thorn pod waits among the terrace vines, protecting a seed the forest has not forgotten.",
  "frost-hare":
    "A frost hare keeps a warm burrow beneath the pass and only leaves when the wind grows quiet.",
  "icicle-bat":
    "The icicle bat hangs beneath blue stone, listening for the mountain's slow thaw.",
  "snow-burrower":
    "A snow burrower tunnels toward the old trail markers, resurfacing wherever bells echo.",
  "rime-ram":
    "The rime ram stamps a safe path through powder for the smaller creatures behind it.",
  "blizzard-wisp":
    "A blizzard wisp gathers stray snowflakes into a pale light above the basin.",
  "ember-slug":
    "The ember slug leaves a glowing trail that helps lost caldera workers find dry ground.",
  "cinder-bat":
    "A cinder bat flits around the vents, cooling its wings whenever the geysers rest.",
  "magma-crab":
    "The magma crab stacks dark stones at the lava's edge, building a home that can endure the heat.",
  "ash-wisp":
    "An ash wisp carries the last warm sparks from a forge that fell silent years ago.",
  "obsidian-hound":
    "The obsidian hound patrols the slag path, guided by a scent only the hot stone remembers.",
  "void-mite":
    "A void mite collects pinpricks of starlight and hides them in cracks between floating decks.",
  "prism-ray":
    "The prism ray bends distant starlight into colors the Expanse has nearly forgotten.",
  "tentacle-grub":
    "A tentacle grub tends a quiet patch of space moss beneath the drifting platforms.",
  "gravity-jelly":
    "The gravity jelly pulses gently, keeping loose stones from wandering into the dark.",
  "alien-stalker":
    "The alien stalker traces the relay's path, curious about the signal that crosses worlds.",
  "lost-luggage":
    "A runaway case keeps rolling along the route it remembers from the lobby carousel.",
  "linen-wisp":
    "A folded sheet caught the night draft and learned to drift between laundry landings.",
  "bell-cart":
    "The brass bell cart rushes when the corridor is clear, then brakes for every guest.",
  "keyhole-mimic":
    "This old lock turns its key to warn passersby before showing its safe latch.",
  "sleepwalker-guest":
    "A sleepy guest wanders gently through the hotel, dreaming of the way home.",
  "bell-captain":
    "The Bell Captain keeps time for the ballroom, opening its crown after every measured chime.",
  "night-porter":
    "The Night Porter guards the quiet wing with a ring of keys and a patient routine.",
  "night-manager":
    "The Night Manager tends the unlisted floor, where each bell wave marks a chance to answer.",
  drumroll:
    "Drumroll used to lead the parade until the parade learned to follow its beat. It still makes one careful lap before settling for applause.",
  "pennant-kite":
    "A stray show pennant caught the warm air above the causeway. The little kite keeps circling until somebody brings the music back.",
  "springheel-seal":
    "Springheel practiced its bow so often that it became a hop. It waits for the floor to clear before trying again.",
  "paper-moon-moth":
    "Folded from a discarded moon backdrop, this moth drifted away during rehearsal. It follows the draft toward the brightest canvas.",
  "velvet-strongbox":
    "The Strongbox was built to hold the troupe's spare buttons, not its secrets. Its lid opens whenever the last rehearsal note lands just right.",
  "brass-ring-marshal":
    "The Ring Marshal keeps every act inside its painted circle. A cleanly crossed gust earns a chance to bow at the center.",
  "lanternwheel-keeper":
    "The Keeper turns the last lantern toward the road home. When its spokes fall into an open ring, the wheel can finally rest.",
  "frost-sentinel":
    "The Frost Sentinel guards the vault's last clear bell, waiting for a worthy answer.",
  "glacier-golem":
    "A glacier golem carries ancient ice through the vault, preserving every mark it has seen.",
  rimewarden:
    "The Rimewarden listens for the mountain bell and opens its crown only between tolls.",
  "forge-sentinel":
    "The Forge Sentinel protects the caldera's oldest anvil, still warm beneath its armor.",
  "slag-golem":
    "The Slag Golem was shaped from a cooled spill and remembers every hammer strike.",
  emberwright:
    "The Emberwright keeps a coal alive beneath the forge, saving it for the next signal crew.",
  "sentinel-drone":
    "The Sentinel Drone maps the Expanse one careful orbit at a time, never losing the relay's glow.",
  "hive-guardian":
    "The Hive Guardian shelters its drifting brood behind a shell lit by distant stars.",
  broodmind:
    "The Broodmind dreams in pulses that guide its scattered kin across the dark.",
  furnace:
    "The Copper Furnace guards the workshop flame that once warmed every night shift.",
  sentinel:
    "The Night Sentinel patrols the rooftops, keeping one bright window lit for returning crews.",
  colossus:
    "The Storm Colossus waits above the exchange, listening for thunder in the relay wire.",
  moldmaster:
    "The Moldmaster tends a living sugar garden, guarding its crown from careless hands.",
  saltwarden:
    "The Saltwarden keeps the lighthouse lamp burning through every restless tide.",
  strangler:
    "The Strangler coils around the shrine's last flowering fig, protecting its hidden seed.",
};

const POWER_STORIES: Record<PowerUp["kind"], string> = {
  guard:
    "A relay shield was built for couriers crossing the workshop's busiest night shift.",
  spring:
    "This spring coil once lifted repair kits to the high beams without waking the crew.",
  sail: "The silk sail came from an old glider rig, tuned to catch even the faintest updraft.",
  overdrive:
    "A workshop overdrive cell stores one bright burst for a runner in a tight spot.",
};

const enemyEntry = (kind: Enemy["kind"]): GalleryEntry => {
  const route = firstRouteForEnemy(kind);
  const name = bossName({ kind, x: 0, y: 0, range: 0 });
  return {
    id: `enemy:${kind}`,
    category: "enemy",
    kind,
    title: name ?? titleCase(kind),
    description: name ? "Campaign guardian." : "Campaign encounter.",
    story: ENEMY_STORIES[kind],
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
    story: POWER_STORIES[kind],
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
    story:
      "Enrique learned the relay paths from the night crew and now carries their signal toward home.",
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
