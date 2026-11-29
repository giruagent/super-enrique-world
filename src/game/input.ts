import type { InputState } from "./model.ts";

export type GameAction = keyof InputState;

export class InputController {
  private readonly keyboard = new Set<GameAction>();
  private readonly pointers = new Map<GameAction, Set<number>>();

  setKeyboard(action: GameAction, active: boolean) {
    if (active) this.keyboard.add(action);
    else this.keyboard.delete(action);
  }

  pressPointer(action: GameAction, pointerId: number) {
    const active = this.pointers.get(action) ?? new Set<number>();
    active.add(pointerId);
    this.pointers.set(action, active);
  }

  releasePointer(action: GameAction, pointerId: number) {
    const active = this.pointers.get(action);
    active?.delete(pointerId);
    if (active?.size === 0) this.pointers.delete(action);
  }

  read(): InputState {
    const active = (action: GameAction) =>
      this.keyboard.has(action) || (this.pointers.get(action)?.size ?? 0) > 0;
    return {
      left: active("left"),
      right: active("right"),
      jump: active("jump"),
    };
  }

  clear() {
    this.keyboard.clear();
    this.pointers.clear();
  }
}
