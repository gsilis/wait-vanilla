import type { ActionWindow } from "../interfaces/action-window"
import type { StackCapable } from "../interfaces/stack-capable"
import { ActionStack } from "../utilities/action-stack"
import { doCustomElement } from "../utilities/custom-elements"
import { PrimaryButton } from "./primary-button"
import type { SecondaryButton } from "./secondary-button"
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
      padding: 13px 15px;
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
  <ui-window heading="Test">
    <article class="window-content">
      <slot name="body"></slot>
    </article>
    <footer>
      <primary-button>OK</primary-button>
      <secondary-button>Cancel</secondary-button>
    </footer>
  </ui-window>
`

export const CONFIRM_ALERT = 'confirm-alert'
export const CANCEL_ALERT = 'cancel-alert'

export class AlertWindow extends HTMLElement implements StackCapable {
  static observedAttributes = ['cancel', 'confirm']
  #cancel: string | null = ''
  #confirm: string | null = ''
  #bodySlot: HTMLSlotElement
  #body?: HTMLElement
  #ui?: UIWindow
  #primaryButton?: PrimaryButton
  #secondaryButton?: SecondaryButton
  #stack: ActionStack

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
    this.#stack = new ActionStack()

    if (!this.#ui) return
    this.#primaryButton = this.#ui.querySelector('primary-button') as PrimaryButton
    this.#secondaryButton = this.#ui.querySelector('secondary-button') as SecondaryButton
  }

  get cancel() {
    return this.#cancel
  }

  set cancel(val: string | null) {
    this.#cancel = val
  }

  get confirm() {
    return this.#confirm
  }

  set confirm(val: string | null) {
    this.#confirm = val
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

  connectedCallback() {
    this.#primaryButton?.addEventListener('click', this.#onConfirmClick)
    this.#secondaryButton?.addEventListener('click', this.#onCancelClick)
    this.#render()
  }

  disconnectedCallback() {
    this.#primaryButton?.removeEventListener('click', this.#onConfirmClick)
    this.#secondaryButton?.removeEventListener('click', this.#onCancelClick)
  }

  attributeChangedCallback(name: string, _: any, value: string | null) {
    switch (name) {
      case 'confirm':
        this.#confirm = value
        break
      case 'cancel':
        this.#cancel = value
        break
    }

    this.#render()
  }

  addToStack(item: ActionWindow) {
    return this.#stack.add(item)
  }

  removeFromStack(item: ActionWindow) {
    return this.#stack.remove(item)
  }

  #onConfirmClick = () => {
    if (this.#stack.confirm()) {
      this.dispatchEvent(new CustomEvent(CONFIRM_ALERT))
    }
  }

  #onCancelClick = () => {
    if (this.#stack.cancel()) {
      this.dispatchEvent(new CustomEvent(CANCEL_ALERT))
    }
  }

  #render() {
    const confirmVisible = this.#confirm && this.#secondaryButton ? 'inherit' : 'none'
    const cancelVisible = this.#cancel && this.#secondaryButton ? 'inherit' : 'none'
    
    if (this.#primaryButton) {
      this.#primaryButton.style.display = confirmVisible
      this.#primaryButton.innerHTML = this.#confirm || ''
    }

    if (this.#secondaryButton) {
      this.#secondaryButton.style.display = cancelVisible
      this.#secondaryButton.innerHTML = this.#cancel || ''
    }
  }

}

doCustomElement('alert-window', AlertWindow)