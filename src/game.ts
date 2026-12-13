import { CONFIRM_ALERT, type AlertWindow } from "./ui/alert-window"
import { InteractiveArea } from "./ui/interactive-area"
import type { UIWindowManager } from "./ui/ui-window-manager"

export class Game {
  #container: HTMLElement
  #interactiveArea: InteractiveArea
  #windowManager: UIWindowManager

  constructor(container: HTMLElement) {
    this.#container = container
    this.#interactiveArea = document.createElement('interactive-area') as InteractiveArea
    this.#windowManager = document.createElement('ui-window-manager') as UIWindowManager
    this.#container.appendChild(this.#interactiveArea)
    this.#interactiveArea.appendChild(this.#windowManager)
  }

  run() {
    const alert = document.createElement('alert-window') as AlertWindow
    const body = document.createElement('p') as HTMLParagraphElement
    body.innerText = `Testing this thing!`
    alert.confirm = "OK"
    alert.addEventListener(CONFIRM_ALERT, () => {
      console.log('DONE')
    })

    alert.body = body
    this.#windowManager.append(alert)
  }
}