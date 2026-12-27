type Cue =
  | "jump"
  | "stamp"
  | "relay"
  | "stomp"
  | "power"
  | "hit"
  | "clear"
  | "sentinel-drone"
  | "hive-guardian"
  | "broodmind"
  | "bell-captain"
  | "night-porter"
  | "night-manager"
  | "brass-ring-marshal"
  | "lanternwheel-keeper";

const melodies = [
  [
    76, 0, 79, 81, 79, 76, 74, 0, 72, 0, 76, 79, 81, 79, 76, 0, 77, 0, 81, 84,
    81, 77, 76, 0, 74, 0, 77, 79, 76, 74, 72, 0, 84, 0, 83, 79, 81, 0, 76, 0,
    77, 81, 84, 0, 86, 84, 81, 0, 79, 0, 76, 79, 83, 0, 81, 79, 77, 0, 74, 77,
    79, 76, 74, 0, 72, 0, 76, 0, 79, 81, 84, 76, 77, 0, 81, 84, 88, 84, 81, 0,
    83, 0, 79, 0, 76, 79, 83, 0, 86, 0, 83, 81, 79, 77, 74, 0, 76, 0, 79, 84,
    81, 79, 76, 0, 72, 76, 79, 81, 84, 81, 79, 0, 77, 81, 84, 0, 81, 77, 76, 74,
    72, 0, 76, 0, 72, 0, 0, 0,
  ],
  [
    69, 0, 72, 0, 76, 72, 79, 0, 74, 0, 77, 0, 81, 77, 76, 0, 72, 0, 76, 79, 84,
    79, 76, 0, 71, 0, 74, 0, 77, 74, 76, 0,
  ],
  [
    79, 0, 84, 81, 79, 0, 76, 79, 77, 0, 81, 84, 86, 0, 84, 81, 76, 0, 79, 83,
    86, 83, 81, 0, 77, 0, 81, 79, 76, 74, 72, 0,
  ],
  [
    72, 0, 75, 79, 78, 0, 75, 72, 70, 0, 74, 77, 74, 0, 70, 0, 68, 0, 72, 75,
    77, 75, 72, 0, 67, 0, 71, 74, 77, 74, 71, 0,
  ],
  [
    60, 0, 67, 72, 74, 72, 67, 0, 63, 0, 70, 75, 77, 75, 70, 0, 65, 0, 72, 77,
    79, 77, 72, 0, 62, 0, 69, 74, 72, 69, 67, 0,
  ],
  [
    79, 0, 86, 83, 81, 0, 79, 74, 76, 0, 83, 81, 79, 0, 74, 0, 77, 0, 84, 81,
    79, 0, 76, 72, 74, 0, 81, 79, 76, 74, 72, 0,
  ],
  [
    74, 0, 78, 81, 83, 0, 81, 78, 76, 0, 79, 83, 86, 83, 79, 0, 71, 0, 74, 78,
    81, 0, 78, 74, 73, 0, 76, 79, 83, 79, 76, 0,
  ],
  [
    72, 0, 76, 79, 84, 0, 83, 79, 77, 0, 81, 84, 89, 84, 81, 0, 76, 0, 79, 84,
    88, 0, 84, 81, 79, 0, 83, 86, 91, 86, 83, 0,
  ],
  [
    69, 0, 76, 81, 84, 0, 81, 76, 74, 0, 77, 81, 86, 81, 77, 0, 72, 0, 77, 81,
    83, 0, 81, 77, 71, 0, 74, 79, 83, 79, 74, 0,
  ],
  [
    67, 0, 74, 79, 83, 0, 79, 74, 76, 0, 79, 84, 88, 84, 79, 0, 72, 0, 76, 81,
    84, 0, 81, 76, 69, 0, 76, 81, 86, 81, 76, 0,
  ],
  // Candy Market: syncopated counter melody over a four-bar bass loop.
  [
    77, 0, 81, 84, 0, 81, 79, 0, 74, 77, 0, 86, 84, 81, 0, 77, 0, 82, 79, 82,
    86, 0, 84, 82, 81, 0, 77, 79, 74, 0, 72, 0,
  ],
  // Cookie Ovens: stepwise oven-bell calls over a patient cocoa bass.
  [
    74, 0, 77, 81, 0, 79, 77, 0, 72, 0, 74, 77, 0, 81, 79, 0, 76, 0, 79, 83, 0,
    81, 79, 0, 74, 0, 77, 81, 0, 79, 74, 0,
  ],
  // Syrup Canals: a lilting dock call that drifts over a slow lock rhythm.
  [
    72, 0, 76, 79, 81, 0, 79, 76, 74, 0, 77, 81, 0, 79, 77, 0, 76, 0, 81, 84, 0,
    83, 81, 0, 79, 0, 76, 72, 0, 74, 77, 0,
  ],
  // Spun Sugar Tower: airy rising calls over a spinning waltz bass.
  [
    81, 0, 84, 88, 0, 86, 84, 0, 79, 0, 83, 86, 0, 88, 86, 0, 84, 0, 88, 91, 0,
    89, 88, 0, 83, 0, 86, 84, 0, 81, 79, 0,
  ],
  // The Moldmaster: low copper pulses under a six-beat gelatin theme.
  [
    67, 0, 70, 74, 0, 72, 70, 0, 65, 0, 69, 72, 0, 74, 70, 0, 63, 0, 67, 70, 0,
    72, 70, 0, 62, 0, 67, 70, 0, 69, 65, 0,
  ],
  // Foamstep Beach: open marimba calls over a walking shore bass.
  [
    76, 0, 79, 84, 0, 81, 79, 0, 76, 0, 72, 76, 0, 79, 81, 0, 84, 0, 83, 79, 0,
    76, 77, 0, 79, 0, 84, 0, 81, 79, 76, 0,
  ],
  // Driftwood Row: swaying ukulele strums with a tidal half-beat.
  [
    72, 0, 76, 81, 0, 79, 76, 0, 74, 0, 77, 81, 0, 79, 77, 0, 76, 0, 81, 84, 0,
    83, 79, 0, 77, 0, 81, 0, 76, 74, 72, 0,
  ],
  // Tidepool Terrace: patient pool bells that answer each other.
  [
    69, 0, 72, 76, 0, 74, 72, 0, 71, 0, 74, 79, 0, 77, 74, 0, 76, 0, 79, 83, 0,
    81, 79, 0, 74, 0, 77, 0, 72, 71, 69, 0,
  ],
  // Saltglass Lighthouse: climbing brass calls up the stair.
  [
    79, 0, 83, 86, 0, 84, 83, 0, 81, 0, 84, 88, 0, 86, 84, 0, 83, 0, 88, 91, 0,
    89, 86, 0, 84, 0, 88, 0, 83, 81, 79, 0,
  ],
  // The Saltwarden: shell-drum pulse under a low lamp theme.
  [
    67, 0, 71, 74, 0, 72, 71, 0, 69, 0, 72, 76, 0, 74, 72, 0, 71, 0, 74, 79, 0,
    77, 74, 0, 69, 0, 72, 0, 67, 69, 71, 0,
  ],
  // Rootfall Trail: marimba over a walking root bass.
  [
    74, 0, 77, 81, 0, 79, 77, 0, 74, 0, 69, 74, 0, 77, 79, 0, 81, 0, 84, 79, 0,
    77, 74, 0, 72, 0, 77, 0, 74, 72, 69, 0,
  ],
  // Fern Gully: wet, slow fern bells.
  [
    71, 0, 74, 79, 0, 77, 74, 0, 72, 0, 76, 79, 0, 77, 76, 0, 74, 0, 79, 83, 0,
    81, 79, 0, 76, 0, 79, 0, 74, 72, 71, 0,
  ],
  // Thorn Terrace: dry struck-wood rhythm.
  [
    76, 0, 79, 83, 0, 81, 79, 0, 77, 0, 81, 84, 0, 83, 81, 0, 79, 0, 84, 88, 0,
    86, 83, 0, 81, 0, 84, 0, 79, 77, 76, 0,
  ],
  // Sunken Shrine: hollow stone fifths under the canopy.
  [
    69, 0, 72, 76, 0, 74, 72, 0, 67, 0, 71, 74, 0, 72, 71, 0, 69, 0, 74, 79, 0,
    77, 74, 0, 71, 0, 74, 0, 69, 67, 64, 0,
  ],
  // The Strangler: slit-drum pulse under a low coil theme.
  [
    64, 0, 67, 71, 0, 69, 67, 0, 62, 0, 66, 69, 0, 67, 66, 0, 64, 0, 69, 72, 0,
    71, 69, 0, 66, 0, 69, 0, 64, 62, 59, 0,
  ],
  // Powder Pass: clear glass-bell arpeggios above the wind-packed trail.
  [
    74, 0, 78, 81, 86, 81, 78, 0, 81, 0, 85, 88, 85, 81, 78, 0, 79, 0, 83, 86,
    83, 79, 76, 0, 81, 0, 85, 88, 86, 83, 81, 0,
  ],
  // Icicle Hollow: an E-minor bell figure answered by a hollow harmonic turn.
  [
    76, 0, 79, 83, 88, 83, 79, 0, 72, 0, 76, 79, 84, 79, 76, 0, 74, 0, 81, 78,
    74, 0, 83, 0, 83, 0, 75, 78, 83, 78, 75, 0,
  ],
  // Whiteout Basin: sparse A-minor chimes with a low, steady gust bass.
  [
    81, 0, 84, 88, 84, 81, 79, 0, 77, 0, 81, 84, 81, 77, 76, 0, 79, 0, 83, 86,
    83, 79, 77, 0, 76, 0, 80, 83, 80, 76, 75, 0,
  ],
  // Glacier Vault: open G-major glass calls refracted through the vault.
  [
    79, 0, 83, 86, 88, 86, 83, 0, 76, 79, 0, 83, 88, 0, 83, 79, 77, 0, 81, 84,
    86, 84, 81, 0, 74, 0, 78, 81, 83, 81, 78, 0,
  ],
  // The Rimewarden: a slower C-minor toll with a harmonic-minor final bar.
  [
    72, 0, 75, 79, 84, 79, 75, 0, 80, 0, 72, 75, 80, 75, 72, 0, 82, 0, 74, 77,
    82, 77, 74, 0, 79, 0, 83, 86, 83, 79, 75, 0,
  ],
  // Cinder Slope: a low-brass call answered by two anvil strikes.
  [
    48, 0, 55, 60, 0, 58, 55, 0, 52, 0, 58, 63, 60, 58, 55, 0, 48, 55, 0, 60,
    63, 0, 62, 60, 58, 0, 55, 52, 0, 50, 48, 0,
  ],
  // Basalt Galleries: column-like fifths with a rising harmonic answer.
  [
    50, 0, 57, 62, 0, 60, 57, 0, 53, 0, 60, 65, 62, 60, 57, 0, 55, 57, 0, 62,
    65, 0, 64, 62, 60, 0, 57, 53, 0, 52, 50, 0,
  ],
  // Fumarole Flats: separated brass breaths and bright steam-like anvils.
  [
    53, 0, 60, 65, 0, 63, 60, 0, 56, 0, 63, 68, 65, 63, 60, 0, 58, 60, 0, 65,
    68, 0, 67, 65, 63, 0, 60, 56, 0, 55, 53, 0,
  ],
  // Slagworks: a clipped low-brass figure over the beltworks.
  [
    48, 0, 52, 57, 0, 55, 52, 0, 50, 0, 55, 59, 57, 55, 52, 0, 52, 55, 0, 59,
    62, 0, 60, 59, 57, 0, 55, 50, 0, 52, 48, 0,
  ],
  // The Emberwright: a unison forge call, iron answer and heavier final turn.
  [
    48, 0, 48, 55, 0, 52, 55, 0, 48, 0, 53, 60, 0, 58, 53, 0, 50, 0, 50, 57, 0,
    53, 57, 0, 51, 0, 55, 58, 60, 58, 55, 0,
  ],
  // Ion Ridge: a weightless theremin arc over a slow ion pulse.
  [
    76, 0, 83, 81, 79, 76, 74, 0, 72, 0, 79, 83, 86, 83, 79, 0, 77, 0, 81, 84,
    88, 84, 81, 0, 79, 81, 83, 79, 76, 74, 72, 0,
  ],
  // Asteroid Run: separated synth calls answer the rolling ochre bass.
  [
    72, 0, 79, 0, 76, 72, 70, 0, 67, 0, 74, 79, 82, 79, 74, 0, 70, 0, 77, 81,
    84, 81, 77, 0, 74, 76, 77, 74, 70, 67, 66, 0,
  ],
  // Nebula Reef: a suspended bioluminescent melody with a bright tide turn.
  [
    74, 0, 81, 78, 76, 74, 72, 0, 69, 0, 76, 81, 85, 81, 76, 0, 73, 0, 80, 83,
    88, 83, 80, 0, 78, 80, 81, 78, 74, 72, 69, 0,
  ],
  // Orbital Wreck: clipped cold-synth fifths drift through the broken ring.
  [
    67, 0, 74, 72, 70, 67, 65, 0, 62, 0, 69, 74, 77, 74, 69, 0, 65, 0, 72, 76,
    79, 76, 72, 0, 70, 72, 74, 70, 67, 65, 62, 0,
  ],
  // The Broodmind: a rising semitone motif strains against the hive pulse.
  [
    66, 0, 67, 73, 72, 66, 63, 0, 61, 0, 66, 70, 73, 70, 66, 0, 63, 0, 68, 72,
    75, 72, 68, 0, 67, 68, 70, 66, 63, 61, 60, 0,
  ],
  // Grand Lobby: a warm, measured midnight waltz.
  [
    72, 0, 76, 79, 0, 76, 74, 0, 69, 0, 74, 77, 0, 76, 74, 0, 72, 0, 77, 81, 0,
    79, 77, 0, 76, 0, 79, 84, 0, 79, 76, 0,
  ],
  // Service Stairwell: descending brass steps under a soft laundry pulse.
  [
    76, 0, 74, 72, 0, 69, 72, 0, 71, 0, 74, 77, 0, 74, 71, 0, 69, 0, 72, 76, 0,
    74, 72, 0, 67, 0, 71, 74, 0, 72, 69, 0,
  ],
  // Gilded Ballroom: a second offbeat pulse joins the hotel waltz.
  [
    79, 0, 84, 0, 83, 79, 76, 0, 74, 0, 79, 83, 0, 81, 79, 0, 77, 0, 81, 86, 0,
    84, 81, 0, 76, 0, 81, 84, 0, 83, 79, 0,
  ],
  // Quiet Wing: muted mirrored notes leave room between each phrase.
  [
    69, 0, 72, 0, 76, 0, 74, 0, 67, 0, 71, 0, 74, 0, 72, 0, 69, 0, 74, 0, 77, 0,
    76, 0, 65, 0, 69, 0, 72, 0, 69, 0,
  ],
  // Thirteenth Floor: the waltz resolves upward before the final bell.
  [
    60, 0, 67, 72, 0, 76, 79, 0, 77, 0, 81, 84, 0, 81, 79, 0, 76, 0, 79, 84, 0,
    88, 86, 0, 84, 0, 81, 79, 0, 76, 72, 0,
  ],
  // Lanternwheel Circus: five original calliope, hand drum, and plucked-wire motifs.
  [
    72, 0, 79, 0, 76, 79, 84, 0, 81, 0, 77, 81, 79, 0, 74, 0, 72, 76, 79, 0, 84,
    0, 81, 79, 76, 0, 72, 74, 77, 0, 76, 0,
  ],
  [
    67, 0, 74, 79, 0, 77, 74, 0, 71, 0, 76, 81, 0, 79, 76, 0, 72, 0, 76, 79, 0,
    84, 81, 0, 79, 0, 76, 74, 72, 0, 67, 0,
  ],
  [
    76, 0, 81, 84, 0, 79, 76, 0, 74, 0, 79, 83, 0, 81, 79, 0, 72, 0, 76, 81, 0,
    84, 86, 0, 83, 0, 79, 76, 74, 0, 72, 0,
  ],
  [
    79, 0, 84, 88, 0, 86, 84, 0, 77, 0, 81, 86, 0, 84, 81, 0, 76, 0, 81, 84, 0,
    88, 86, 0, 84, 0, 81, 79, 76, 0, 74, 0,
  ],
  [
    67, 0, 74, 79, 0, 84, 81, 0, 79, 0, 76, 81, 0, 84, 79, 0, 72, 0, 76, 79, 0,
    84, 88, 0, 86, 0, 84, 81, 79, 0, 72, 0,
  ],
] as const;
const bass = [
  [48, 45, 53, 55, 45, 53, 52, 55, 48, 53, 52, 55, 48, 45, 53, 48],
  [45, 50, 48, 43],
  [48, 53, 52, 55],
  [48, 46, 44, 43],
  [36, 39, 41, 38],
  [48, 52, 53, 50],
  [50, 54, 57, 52],
  [48, 55, 53, 50],
  [45, 52, 50, 47],
  [43, 50, 55, 48],
  [41, 50, 46, 48],
  [38, 41, 43, 38],
  [36, 40, 41, 43],
  [41, 45, 43, 48],
  [38, 41, 43, 36],
  [48, 53, 55, 50],
  [45, 50, 52, 48],
  [41, 46, 48, 43],
  [43, 48, 50, 45],
  [36, 41, 43, 38],
  [38, 45, 41, 43],
  [36, 43, 40, 41],
  [40, 47, 43, 45],
  [33, 40, 36, 38],
  [28, 35, 31, 33],
  [38, 45, 43, 45],
  [40, 36, 38, 35],
  [45, 41, 43, 40],
  [43, 40, 41, 38],
  [36, 32, 35, 31],
  [36, 40, 43, 38],
  [38, 41, 43, 36],
  [41, 44, 46, 39],
  [36, 38, 40, 35],
  [36, 41, 38, 43],
  [38, 45, 43, 41],
  [36, 43, 39, 34],
  [41, 45, 38, 40],
  [31, 38, 34, 36],
  [30, 31, 36, 27],
  [41, 48, 45, 43],
  [38, 45, 41, 36],
  [43, 50, 47, 43],
  [36, 43, 40, 38],
  [29, 36, 31, 36],
  [43, 50, 55, 53],
  [41, 48, 53, 50],
  [45, 52, 57, 53],
  [38, 45, 50, 46],
  [36, 43, 48, 43],
];
const cues: Record<Cue, number[]> = {
  jump: [64, 71],
  stamp: [79, 86, 91],
  relay: [60, 67, 72, 76],
  stomp: [53, 67],
  power: [65, 69, 72, 81],
  hit: [55, 49, 42],
  clear: [60, 64, 67, 72, 76, 79, 84],
  "sentinel-drone": [36, 36],
  "hive-guardian": [61, 49],
  broodmind: [58, 65, 70],
  "bell-captain": [72, 79, 84],
  "night-porter": [55, 62, 67],
  "night-manager": [48, 60, 72, 67],
  "brass-ring-marshal": [52, 64, 71, 76],
  "lanternwheel-keeper": [48, 60, 67, 72, 79],
};

const storageKey = "super-enrique-world.sound";

export class GameAudio {
  private context?: AudioContext;
  private music?: GainNode;
  private effects?: GainNode;
  private playing = false;
  private track = 0;
  private step = 0;
  private nextNote = 0;
  muted = false;

  constructor() {
    try {
      this.muted = localStorage.getItem(storageKey) === "off";
    } catch {
      // Sound remains available when storage is blocked.
    }
  }

  toggle() {
    this.muted = !this.muted;
    try {
      localStorage.setItem(storageKey, this.muted ? "off" : "on");
    } catch {
      // The current session still honors the setting.
    }
    this.applyLevels();
  }

  unlock() {
    if (this.muted || typeof AudioContext === "undefined") return;
    try {
      if (!this.context) {
        this.context = new AudioContext();
        this.music = this.context.createGain();
        this.effects = this.context.createGain();
        this.music.connect(this.context.destination);
        this.effects.connect(this.context.destination);
        this.applyLevels();
      }
      if (this.context.state !== "running") {
        void this.context.resume().catch(() => {});
      }
    } catch {
      // A browser can restrict audio while gameplay remains available.
    }
  }

  setPlaying(playing: boolean) {
    this.playing = playing;
    this.applyLevels();
  }

  selectTrack(index: number) {
    this.track = melodies[index] ? index : 0;
    this.step = 0;
    this.nextNote = (this.context?.currentTime ?? 0) + 0.1;
  }

  private applyLevels() {
    if (this.music && this.effects) {
      const now = this.music.context.currentTime;
      this.music.gain.setTargetAtTime(
        this.playing && !this.muted ? 0.52 : 0,
        now,
        0.015,
      );
      this.effects.gain.setTargetAtTime(this.muted ? 0 : 0.68, now, 0.015);
    }
  }

  private note(
    target: GainNode,
    pitch: number,
    start: number,
    duration: number,
    volume: number,
    voice: OscillatorType,
  ) {
    const context = target.context;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = voice;
    oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope).connect(target);
    oscillator.start(start);
    oscillator.stop(start + duration);
    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
    };
  }

  tick() {
    if (
      !this.playing ||
      this.muted ||
      !this.music ||
      this.context?.state !== "running"
    )
      return;
    const now = this.context.currentTime;
    const melody = melodies[this.track] ?? melodies[0];
    const roots = bass[this.track] ?? bass[0]!;
    const tempo = [
      112, 126, 136, 102, 118, 96, 116, 104, 98, 108, 110, 120, 114, 122, 94,
      118, 104, 112, 100, 92, 100, 108, 116, 92, 84, 108, 116, 102, 96, 104, 96,
      104, 116, 122, 108, 144, 132, 160, 124, 112, 104, 96, 112, 88, 80, 112,
      104, 96, 112, 88,
    ][this.track]!;
    // Ember and Starfall arrangements specify literal milliseconds per step;
    // earlier worlds retain the original tempo conversion unchanged.
    const interval = this.track >= 30 ? tempo / 1000 : 30 / tempo;
    if (this.nextNote < now) this.nextNote = now + 0.02;
    while (this.nextNote < now + 0.09) {
      const pitch = melody[this.step]!;
      const root = roots[Math.floor(this.step / 8)]!;
      if (pitch)
        this.note(
          this.music,
          pitch,
          this.nextNote,
          interval * 0.85,
          0.09,
          "triangle",
        );
      if (this.step % 4 === 0)
        this.note(this.music, root, this.nextNote, interval * 2, 0.12, "sine");
      if (this.step % 4 === 2)
        this.note(
          this.music,
          root + 19,
          this.nextNote,
          interval * 0.7,
          0.042,
          "triangle",
        );
      if (this.step % 2 === 0)
        this.note(
          this.music,
          this.step % 4 === 0 ? 38 : 51,
          this.nextNote,
          0.09,
          0.06,
          "sine",
        );
      this.nextNote += interval;
      this.step = (this.step + 1) % melody.length;
    }
  }

  play(cue: Cue) {
    if (this.muted || !this.effects || this.context?.state !== "running")
      return;
    const now = this.context.currentTime + 0.006;
    const spacing =
      cue === "clear"
        ? 0.085
        : cue === "broodmind"
          ? 0.09
          : cue === "sentinel-drone"
            ? 0.13
            : cue === "hive-guardian"
              ? 0.035
              : 0.048;
    const duration =
      cue === "clear"
        ? 0.34
        : cue === "sentinel-drone"
          ? 0.24
          : cue === "hive-guardian"
            ? 0.065
            : cue === "broodmind"
              ? 0.17
              : 0.11;
    cues[cue].forEach((pitch, index) =>
      this.note(
        this.effects!,
        pitch,
        now + index * spacing,
        duration,
        0.13,
        cue === "hive-guardian" ? "triangle" : "sine",
      ),
    );
  }
}
