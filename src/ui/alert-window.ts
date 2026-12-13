import { doCustomElement } from "../utilities/custom-elements"
import type { UIWindow } from "./ui-window"

const template = document.createElement('template')
template.innerHTML = `
  <style>
    ui-window {
      display: flex;

      --base-color: var(--title-color-1);
      --border-1: var(--base-color);
      --bg-0: oklch(from var(--base-color) calc(l + (1 - l) * 0.7) c h);
      --bg-1: oklch(from var(--base-color) calc(l + (1 - l) * 0.5) c h);
    }

    article {
      flex: 1;
      padding: 15px;
      font-size: 14px;
      color: oklch(from black calc(l + 0.25) c h);
    }

    footer {
      flex: 40px 0;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      flex-direction: row-reverse;
      background: linear-gradient(var(--bg-0), var(--bg-1));
      border-top: 1px solid var(--border-1);
      gap: 10px;
      padding: 0 10px;
    }
  </style>
  <ui-window>
    <article class="window-content">
      <slot name="body"></slot>
    </article>
    <footer>
      <primary-button>OK</primary-button>
      <secondary-button>Cancel</secondary-button>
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