import type { WindowID } from "../interfaces/window-config";
import { doCustomElement } from "../utilities/custom-elements";
import { WindowManager } from "../utilities/window-manager";
import type { UIWindow } from "./ui-window";

const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host {
      width: 100%;
      height: 100%;
    }

    div {
      width: 100%;
      height: 100%;
    }
  </style>
  <div>
    <slot></slot>
  </div>
`

export class UIWindowManager extends HTMLElement {
  #windowManager: WindowManager

  constructor() {
    super()

    this.#windowManager = new WindowManager()

    const root = this.attachShadow({ mode: 'open' })
    root.appendChild(template.content.cloneNode(true))
  }

  addWindow(uiWindow: UIWindow) {
    this.#windowManager.add(uiWindow)
  }

  removeWindow(uiWindow: UIWindow) {
    this.#windowManager.remove(uiWindow)
  }

  activate(windowID: WindowID) {
    this.#windowManager.activate(windowID)
  }
}

doCustomElement('ui-window-manager', UIWindowManager)