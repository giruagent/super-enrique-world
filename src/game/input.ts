import type { InputState } from "./model.ts";

export type GameAction = "left" | "right" | "jump";
export type Direction = Exclude<GameAction, "jump">;

export class InputController {
  private readonly keyboard = new Map<string, GameAction>();
  private readonly pointers = new Map<number, GameAction | null>();
  private jumpPress: string | number | null = null;

  setKeyboard(action: GameAction, active: boolean, key: string = action) {
    if (active && !this.keyboard.has(key)) {
      if (action === "jump" && !this.isActive(action)) this.jumpPress = key;
      this.keyboard.set(key, action);
    } else if (!active) this.keyboard.delete(key);
  }

  pressPointer(action: GameAction, pointerId: number) {
    if (action === "jump" && !this.isActive(action)) this.jumpPress = pointerId;
    this.pointers.set(pointerId, action);
  }

  moveDirectionPointer(pointerId: number, direction: Direction | null) {
    const action = this.pointers.get(pointerId);
    if (action !== undefined && action !== "jump") {
      this.pointers.set(pointerId, direction);
    }
  }

  releasePointer(pointerId: number, cancelled = false) {
    const active = this.pointers.delete(pointerId);
    if (cancelled && active && this.jumpPress === pointerId) {
      this.jumpPress = null;
    }
  }

  private isActive(action: GameAction) {
    for (const held of this.keyboard.values()) if (held === action) return true;
    for (const held of this.pointers.values()) if (held === action) return true;
    return false;
  }

  read(): InputState {
    return {
      left: this.isActive("left"),
      right: this.isActive("right"),
      jump: this.isActive("jump"),
    };
  }

  consume(): InputState {
    const input = { ...this.read(), jumpPressed: this.jumpPress !== null };
    this.jumpPress = null;
    return input;
  }

  clear() {
    this.jumpPress = null;
    this.keyboard.clear();
    this.pointers.clear();
  }
}
