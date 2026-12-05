# Snow enemy catalog · Frostfall Range

Reference for the five ordinary kinds, two three-hit semi-bosses and the six-hit finale added by
world 6. Every phase is a deterministic function of time, so a replay exercises the same encounter.
Silhouette and posture carry the state; colour only supports it. All artwork is original and
procedural.

## Ordinary kinds

| Kind            | Silhouette                                  | Cycle | Phases (s)                                   | Stomp window                   | Contact | Width |
| --------------- | ------------------------------------------- | ----- | -------------------------------------------- | ------------------------------ | ------- | ----- |
| `frost-hare`    | Long-eared hare, heavy haunches, pale chest | 2.9   | crouch 0.5, bound 1.4, retreat 1.0           | Always stompable               | Damages | 24    |
| `icicle-bat`    | Hanging bat with a spiked ice crown         | 3.8   | hang 1.2, crack 0.4, drop 0.7, climb 1.5     | While hanging or climbing only | Damages | 22    |
| `snow-burrower` | Flat mound that becomes a spike column      | 3.6   | settled 1.6, rumble 0.5, erupt 1.0, sink 0.5 | While settled only             | Damages | 24    |
| `rime-ram`      | Broad ram, low head, ice horns              | 4.2   | paw 0.9, charge 1.6, winded 1.7              | While winded only              | Damages | 30    |
| `blizzard-wisp` | Swirl with a bright calm core               | 3.0   | calm 1.8, flare 1.2                          | While calm only                | Damages | 20    |

Placement order: the hare is the first contact in Powder Pass; the bat and burrower arrive in Icicle
Hollow; the ram and wisp arrive in Whiteout Basin, once the gust and the ice are already taught.
Grounded kinds need a deck covering their full patrol envelope.

## Semi-bosses

### Frost Sentinel (`frost-sentinel`, 3 hits)

A tall ice watchman with a lantern chest. Cycle 4.4 s — brace 0.7, sweep 1.5, open 1.4, recover 0.8.
One snow sheet leaves the floor at phase 1.0; from the second hit a second sheet follows at 1.55 from
the opposite side. Patrol reach 8 px, so the crown never slides out from under a bouncing player.

### Glacier Golem (`glacier-golem`, 3 hits)

A boulder body inside an ice shell. Cycle 5.0 s — brace 0.9, slam 1.9, open 1.3, recover 0.9. One
sheet at 1.2; from the second hit a second sheet at 2.0. Patrol reach 8 px.

## Finale

### The Rimewarden (`rimewarden`, 6 hits)

Bell-ice giant with a crown of hanging icicles (88×42 px body, crown at the top edge). Cycle 6.6 s — toll 0.9, sweep 1.8, open, recover.
The open window is 2.2 s for hits 0–1, 2.0 s for hits 2–3 and 1.7 s for hits 4–5. One rime sheet at
phase 1.4; from the fourth hit a second sheet follows at 2.2 from the opposite side. Both sheets are
individually jumpable and never overlap the open crown. Patrol reach 8 px.

## Reading the encounter without colour

- The hare crouches for half a second, bounds across the patrol in two arcs, then turns to trot back
  to its takeoff point; the return is continuous at both phase and cycle boundaries.
- The bat's crown cracks (a widening gap and a shiver) for 0.4 s before the drop.
- The burrower's rumble shakes the mound and raises dust for half a second before the spike column.
- The ram paws the ground with a lowered head during its whole wind-up; it is winded and low after
  the charge.
- The wisp shrinks before it flares; the calm core is the only stompable state.
- Both semi-bosses and the Rimewarden lower the body and expose the crown only during the open
  window, which is the same window the HUD boss meter counts.
