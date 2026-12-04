# Ember enemy catalog · Ember Caldera

Reference for the five ordinary kinds, two three-hit semi-bosses and the six-hit finale added by
world 7. Every phase is a deterministic function of time; silhouette and posture carry the state.

## Ordinary kinds

| Kind             | Silhouette                        | Cycle | Phases                                      | Stomp window             | Width |
| ---------------- | --------------------------------- | ----- | ------------------------------------------- | ------------------------ | ----- |
| `ember-slug`     | Low segmented body, two hot spots | 3.4   | glide 2.4, pulse 1.0                        | Always stompable         | 26    |
| `cinder-bat`     | Cracked coal body, blade wings    | 3.6   | hang 1.0, crack 0.4, swoop 1.2, climb 1.0   | Hanging or climbing only | 22    |
| `magma-crab`     | Wide shell with a glowing seam    | 3.8   | closed 2.0, vent 0.8, open 1.0              | Open shell only          | 28    |
| `ash-wisp`       | Drifting ash cone with a hot core | 2.8   | calm 1.6, flare 1.2                         | Calm only                | 20    |
| `obsidian-hound` | Angular glassy hound              | 4.6   | crouch 0.8, leap 1.8, land 1.2, recover 0.8 | Always stompable         | 30    |

Grounded kinds need a deck covering their patrol envelope; both flyers (`cinder-bat`, `ash-wisp`) do
not.

## Semi-bosses

### Forge Sentinel (`forge-sentinel`, 3 hits)

Iron watchman with a hammer. Cycle 4.6 s — wind 0.8, slam 1.6 (guarded; one floor shockwave leaves at
phase 1.0), open 1.4, recover 0.8. From the second hit a second shockwave follows at 1.6 from the
opposite side. Reach 8 px.

### Slag Golem (`slag-golem`, 3 hits)

Slag body in an iron cage. Cycle 5.2 s — brace 0.9, pour 2.0 (guarded; shockwave at 1.2), open 1.4,
recover 0.9. From the second hit a second shockwave at 1.9.

## Finale

### The Emberwright (`emberwright`, 6 hits)

Forge giant with an anvil crown (92×44 body, crown at the top edge). Cycle 6.8 s — wind 1.0, slam 1.8,
open, recover. Open window 2.2 s for hits 0–1, 2.0 s for hits 2–3, 1.8 s for hits 4–5. One shockwave
at 1.5; from the fourth hit a second at 2.4 from the opposite side. Reach 8 px.

The arena adds lava bands that rise on each slam in the later stages; the two flanking perches stay
above the shockwave line. The crown is reachable from the arena floor, so the fight never depends on
one exact ledge.

## Reading the encounter without colour

- The slug's two spots dim before it moves and brighten on the pulse.
- The bat's crown cracks for 0.4 s before the swoop; its wings fold into a blade while diving.
- The crab's shell seam glows before it vents; only the open seam is stompable.
- The wisp shrinks before it flares; the calm core is the only safe shape.
- The hound compresses before it leaps and lands with a dust ring.
- Both semi-bosses and the Emberwright expose the crown only during the open window, which is the
  window the HUD meter counts.
