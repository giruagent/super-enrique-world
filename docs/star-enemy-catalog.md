# Star enemy catalog · Starfall Expanse

Reference for the five aliens, two three-hit semi-bosses and the six-hit finale added by world 8.
Every phase is a deterministic function of time; posture and silhouette carry the state, colour only
supports it.

## Ordinary kinds

| Kind            | Silhouette                         | Cycle | Phases                                         | Stomp window         | Reach |
| --------------- | ---------------------------------- | ----- | ---------------------------------------------- | -------------------- | ----- |
| `void-mite`     | Small dome, six legs, two antennae | 3.0   | crawl 1.8, hop 1.2                             | Always stompable     | 52 px |
| `prism-ray`     | Flat diamond ray, crystal fins     | 3.4   | glide 1.6, bank 0.6, dive 1.2                  | Glide or bank only   | 40 px |
| `tentacle-grub` | Rooted bulb with a coiled whip     | 3.6   | retracted 1.6, strike 1.2, recover 0.8         | Retracted or recover | 40 px |
| `gravity-jelly` | Translucent bell with a pod rim    | 3.2   | dim 1.8, bloom 1.4                             | Dim only             | 40 px |
| `alien-stalker` | Long-limbed hunter                 | 4.8   | stalk 1.2, pounce 1.8, settle 1.0, recover 0.8 | Always stompable     | 70 px |

`prism-ray` and `gravity-jelly` fly and need no deck under their patrol; the other three must stand
on a validated deck for their whole envelope.

## Semi-bosses

### Sentinel Drone (`sentinel-drone`, 3 hits)

Hovering ring with a central eye. Cycle 4.8 s — scan 0.9, beam 1.7 (guarded; one floor shockwave at
1.5), open 1.4, recover 0.8. From the second hit a second shockwave follows from the opposite side.
Reach 8 px.

### Hive Guardian (`hive-guardian`, 3 hits)

Chitin guard with a shield plate. Cycle 5.4 s — brace 1.0, slam 2.1 (guarded; two shockwaves),
open 1.4, recover 0.9. From the second hit a second wave at 1.9. Reach 8 px.

## Finale

### The Broodmind (`broodmind`, 6 hits)

Alien brain in a chitin cradle, 92×44 body with a crown ridge along the top edge. Cycle 7.0 s —
pulse 1.0, sweep 1.8, open, recover 1.0. The open window shortens as it takes damage: 2.2 s for hits
0–1, 2.0 s for hits 2–3, 1.8 s for hits 4–5. One shockwave at 1.5; from the fourth hit a second at
2.4 in the opposite direction. Reach 8 px. Two floats flank the arena above the shockwave line and
the crown is reachable from the arena floor, so the fight never depends on one exact ledge.

## Reading the encounter without colour

- The mite's antennae drop before the hop and its legs tuck at the apex.
- The ray's fins edge on for 0.6 s before the dive; they flare while gliding.
- The grub's whip coils tight before the strike and lies slack while retracted.
- The jelly's rim narrows and dims before the bloom and widens by 6 px while bloomed.
- The stalker compresses in `pounce` and leaves a dust ring in `settle`.
- Both semi-bosses and the Broodmind expose the crown only in the open window, which is the window
  the HUD meter counts.
