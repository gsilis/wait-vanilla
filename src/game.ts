import { CONFIRM_ALERT } from "./ui/alert-window"
import { InteractiveArea } from "./ui/interactive-area"
import { WindowFactory } from "./utilities/window-factory"
import type { UIWindowManager } from "./ui/ui-window-manager"

export class Game {
  #container: HTMLElement
  #interactiveArea: InteractiveArea
  #windowManager: UIWindowManager
  #windowFactory: WindowFactory

  constructor(container: HTMLElement) {
    this.#container = container
    this.#interactiveArea = document.createElement('interactive-area') as InteractiveArea
    this.#windowManager = document.createElement('ui-window-manager') as UIWindowManager
    this.#container.appendChild(this.#interactiveArea)
    this.#interactiveArea.appendChild(this.#windowManager)
    this.#windowFactory = new WindowFactory(20, 20, 10, 10)
  }

  run() {
    const message = this.#windowFactory.create('message-window', { message: 'Welcome to the thing!', confirm: 'Got It!' })
    const alert = this.#windowFactory.createAlertWith('match-game-module', { confirm: 'OK' })
    const clicker = this.#windowFactory.createAlertWith('clicker-module', { cancel: 'Cancel' })

    message.addEventListener(CONFIRM_ALERT, () => {
      console.log('DONE AND DONE')
    })
    alert.addEventListener(CONFIRM_ALERT, () => {
      alert.remove()
    })

    this.#windowManager.append(message)
    this.#windowManager.append(alert)
    this.#windowManager.append(clicker)
  }
}