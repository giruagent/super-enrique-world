# Cookie Ovens · quality iteration

Status: route implemented and replay-verified; browser and physical-device evidence is still being collected. This record applies the [creative level workflow](level-quality-workflow.md) to Candy World's second route.

## Baseline

Candy Market established gummy rebounds as the world's signature surface: launch from safe ground, steer to a visible landing, then read a candy patrol. Cookie Ovens keeps that vocabulary but changes the shape of the route from a market street into a two-tier oven gallery. Every mandatory launch is followed by one readable decision instead of a longer chain of identical pads. The high cooling racks are optional and always rejoin the low oven floor. A sugar hopper now patrols the spring rack at 1,520, adding upper-platform combat without changing the mandatory or all-stamp routes.

## Section scorecard

| Section       | Player decision                                                                                      | Introduction and escalation                                                                                             | Recovery                                                                                       | Optional reward                                                                                    |
| ------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Oven Mouth    | Ride the first gummy, land on the raised oven-mouth rack, then choose when to leave it for the floor | The first pad sits on broad ground with its landing visible; the next gap asks for a jump from the rack                 | Wide entrance floor plus the first lantern after the second gummy                              | First stamp on the rack above the pad; the shield-free low line remains valid                      |
| Cooling Racks | Jump a roller on the floor or climb three stepped racks at a deliberate rhythm                       | Rack steps are 38 pixels apart, taught in sequence with safe drops between each; the roller patrols below               | Wide oven floor, second lantern before the late hopper, and every rack drops back to the floor | Second stamp and molten overdrive on the high racks; the spring on the next rack offers a shortcut |
| Last Batch    | Chain a gummy over the final gap, then read two separate candy patrols before the signal exchange    | One hopper and one roller occupy different lanes with room to wait; the late rack detour rejoins through the last gummy | Fixed floor and the second lantern, with no patrol on the final landing                        | Third stamp on the rear cooling rack; the ordinary floor route still reaches the exit without it   |

## Enemy roles

- **Licorice roller:** winds up, rolls across a wide deck, then rests. The first roller patrols below the cooling racks so the player can watch it while choosing between the low and high lines. The final roller forces a committed jump after the hopper lane.
- **Sugar hopper:** compresses, double-hops, and recovers. Its first appearance is isolated on a wide deck after the second lantern, and the late hopper is separated from the roller so the two do not overlap.

Neither enemy appears on the landing used to teach the gummy, and both patrol full decks rather than edges.

## Power-up purposes

- **Molten overdrive** sits on the second cooling rack. It rewards the climb before the late hopper and roller and lets a player push through contact, but the low route never requires it.
- **Spring** sits on the higher rear rack, making the optional rack-to-rack approach more forgiving. It is not needed for any mandatory jump or stamp.

## Verification record

Measured on the implementing branch with the shared fixed-step simulation:

- `npm run level -- validate cookie-ovens` and `npm run level -- audit cookie-ovens` pass. The composition report records 18 platforms, elevations 134/172/184/210/248, four rebound pads, both candy enemy kinds, two checkpoints, three stamps, and the overdrive/spring power kinds.
- Mandatory replay: 1,200 frames, 0 stamps, 0 retries, no power-ups, both lanterns reached, clear event observed.
- All-stamp replay: 1,326 frames, 0 retries, exactly the three Cookie Ovens stamp IDs banked, overdrive collected on the optional rack, clear event observed.
- Holding Right alone retries before the second lantern and never clears. The route is not a one-direction corridor.
- Focused tests in `tests/cookie-ovens.test.ts` pin the validator contract, the mandatory route, the all-stamp route, the four-pad rhythm, and the optional power pickup. The shared campaign tests cover the sequential unlock after Candy Market.
- Production Pages playback in Chromium with `tests/browser/cookie-routes.mjs` reached the clear screen for both fixtures: mandatory 0 stamps/0 retries, all-stamp 3 stamps banked/0 retries. The worker-controlled offline reload passed in Chromium and WebKit via `npm run test:pwa`.
- Screenshots of the production start and a mid-route jump were inspected in desktop Chromium and emulated WebKit iPhone portrait and landscape. The brick wall, oven mouths, hanging rails, pale landing edge, and first gummy remained readable; HUD, touch controls, and the version label fit without page scrolling. These are emulator observations, not physical-device evidence.

## Open gates

- The deterministic CLI and scripted browser playback both clear, but real-time input mixtures and timing-jitter tolerance have not been measured for these fixtures. The three 38-pixel rack steps require full jumps; the low mandatory route is the friendlier baseline.
- Uncoached human playtesting on physical iPhone/iPad remains the decisive gate for enjoyment, pacing, and touch comfort.
- Candy World now publishes all five routes; see [Spun Sugar Tower](spun-sugar-tower-quality.md) and [The Moldmaster](the-moldmaster-quality.md).
