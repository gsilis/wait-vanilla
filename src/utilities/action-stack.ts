import type { ActionWindow } from "../interfaces/action-window";

export class ActionStack {
  #stack: ActionWindow[] = []

  add(item: ActionWindow) {
    this.#stack.push(item)
  }

  remove(item: ActionWindow) {
    const index = this.#stack.indexOf(item)
    if (index > -1) {
      this.#stack.splice(index, 1)
    }
  }

  confirm(): boolean {
    return this.#stack.every(s => s.onConfirm())
  }

  cancel(): boolean {
    return this.#stack.every(s => s.onCancel())
  }
}