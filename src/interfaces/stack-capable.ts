import type { ActionWindow } from "./action-window";

export interface StackCapable {
  addToStack(item: ActionWindow): void
  removeFromStack(item: ActionWindow): void
}