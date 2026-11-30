import type { InputState } from "./model.ts";

export type GameAction = "left" | "right" | "jump";

export class InputController {
  private readonly keyboard = new Map<string, GameAction>();
  private jumpPressed = false;
  private readonly pointers = new Map<GameAction, Set<number>>();

  setKeyboard(action: GameAction, active: boolean, key: string = action) {
    if (active && !this.keyboard.has(key)) {
      if (action === "jump" && !this.isActive(action)) this.jumpPressed = true;
      this.keyboard.set(key, action);
    } else if (!active) this.keyboard.delete(key);
  }

  pressPointer(action: GameAction, pointerId: number) {
    if (action === "jump" && !this.isActive(action)) this.jumpPressed = true;
    const active = this.pointers.get(action) ?? new Set<number>();
    active.add(pointerId);
    this.pointers.set(action, active);
  }

  releasePointer(action: GameAction, pointerId: number) {
    const active = this.pointers.get(action);
    active?.delete(pointerId);
    if (active?.size === 0) this.pointers.delete(action);
  }

  private isActive(action: GameAction) {
    for (const held of this.keyboard.values()) if (held === action) return true;
    return (this.pointers.get(action)?.size ?? 0) > 0;
  }

  read(): InputState {
    return {
      left: this.isActive("left"),
      right: this.isActive("right"),
      jump: this.isActive("jump"),
    };
  }

  consume(): InputState {
    const input = { ...this.read(), jumpPressed: this.jumpPressed };
    this.jumpPressed = false;
    return input;
  }

  clear() {
    this.jumpPressed = false;
    this.keyboard.clear();
    this.pointers.clear();
  }
}
