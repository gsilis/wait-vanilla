import { doCustomElement } from "../utilities/custom-elements"
import type { UIWindow } from "./ui-window"

const template = document.createElement('template')
template.innerHTML = `
  <ui-window>
    <article class="window-content">
      <slot name="body"></slot>
    </article>
    <footer>
      The Footer
    </footer>
  </ui-window>
`

export class AlertWindow extends HTMLElement {
  #bodySlot: HTMLSlotElement
  #body?: HTMLElement
  #ui?: UIWindow

  constructor() {
    super()

    const root = this.attachShadow({ mode: 'open' })
    root.appendChild(template.content.cloneNode(true))
    this.#bodySlot = root.querySelector('slot[name=body]') as HTMLSlotElement
    this.#ui = root.querySelector('ui-window') as UIWindow
    this.#ui.setAttribute('width', '300')
    this.#ui.setAttribute('height', '200')
    this.#ui.setAttribute('movable', 'true')
    this.#ui.setAttribute('resizable', 'true')
  }

  get body(): HTMLElement | undefined {
    return this.#body
  }

  set body(value: HTMLElement) {
    this.#body?.remove()
    this.#body = value
    this.#body.slot = this.#bodySlot.name
    this.append(this.#body)
  }
}

doCustomElement('alert-window', AlertWindow)