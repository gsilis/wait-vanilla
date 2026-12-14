import type { ActionWindow } from "../interfaces/action-window"
import type { AlertWindow } from "../ui/alert-window"
import { locateNearestOfType } from "../utilities/locate-nearest-of-type"

export class DialogModule extends HTMLElement implements ActionWindow {
  #ancestorWindow?: AlertWindow

  constructor() {
    super()
  }

  onCancel(): boolean {
    throw new Error('Must be implemented by subclass')
  }

  onConfirm(): boolean {
    throw new Error('Must be implemented by subclass')
  }

  connectedCallback() {
    const dialog = locateNearestOfType<AlertWindow>('alert-window', this)
    // Need to figure out why this cannot find alert-window
    if (!dialog) return

    this.#ancestorWindow = dialog
    this.#ancestorWindow.addToStack(this)
  }

  disconnectedCallback() {
    if (!this.#ancestorWindow) return

    this.#ancestorWindow.removeFromStack(this)
  }
}