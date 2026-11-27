import type { WindowID } from '../interfaces/window-config'
import { doCustomElement } from '../utilities/custom-elements'
import { findWindowManager } from '../utilities/find-window-manager'
import newWindowId from '../utilities/window-id-generator'
import type { UIWindowManager } from './ui-window-manager'

const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host {
      width: 100%;
      height: 100%;

      --title-base: #9c9c9c;
      --title-color-0: oklch(from var(--title-base) calc(l + 0.5) c h);
      --title-color-1: oklch(from var(--title-base) calc(l + 0.2) c h);
      --title-color-2: oklch(from var(--title-base) calc(l + 0.1) c h);
      --title-color-3: oklch(from var(--title-base) calc(l - 0.2) c h);
    }

    .ui-window {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-top-left-radius: 10px;
      border-top-right-radius: 10px;
      border-bottom-left-radius: 5px;
      border-bottom-right-radius: 5px;
      box-shadow: 0 10px 15px rgba(0,0,0,0.3);
      position: absolute;
      top: var(--y);
      left: var(--x);
      width: var(--width);
      height: var(--height);
    }

    header {
      flex: 24px 0;
      background: yellow;
      align-content: center;
      justify-items: flex-start;
      padding: 5px 10px;
      font-size: 12px;
      overflow-x: hidden;
      width: 100%;
      white-space: nowrap;
      font-family: sans-serif;
      background: linear-gradient(
        var(--title-color-0),
        var(--title-color-1) 50%,
        var(--title-color-2) 96%,
        var(--title-color-3)
      )
    }

    header h1 {
      color: red;
    }

    .ui-body {
      flex: 1 1;
      background: white;
      width: 100%;
    }

    .label {
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      user-select: none;
    }
  </style>
  <div class="ui-window">
    <header class="label"></header>
    <div class="ui-body">
      <slot></slot>
    </div>
  </div>
`

export class UIWindow extends HTMLElement {
  static observedAttributes = ['heading', 'x', 'y', 'width', 'height']

  root: ShadowRoot
  #windowID: WindowID
  #header?: HTMLElement
  #manager?: UIWindowManager | null
  #x: number = 0
  #y: number = 0
  #width: number = 100
  #height: number = 75

  constructor() {
    super()

    this.#windowID = newWindowId()
    this.root = this.attachShadow({ mode: 'open' })
    this.root.appendChild(template.content.cloneNode(true))
    const header = this.root.querySelector('header')

    if (header) this.#header = header
  }

  attributeChangedCallback(name: string, _: any, newValue: any) {
    switch (name) {
      case 'x':
        this.#x = newValue
        break
      case 'y':
        this.#y = newValue
        break
      case 'width':
        this.#width = newValue
        break
      case 'height':
        this.#height = newValue
        break
    }

    this.#render()
  }

  get windowID() { return this.#windowID }
  get heading() { return this.getAttribute('heading') ?? '' }
  set heading(val: string) {
    this.setAttribute('heading', val)
    this.#render()
  }
  get x() { return this.#x }
  set x(val: number) {
    this.#x = val
    this.#render()
  }
  get y() { return this.#y }
  set y(val: number) {
    this.#y = val
    this.#render()
  }
  get width() { return this.#width }
  set width(val: number) {
    this.#width = val
    this.#render()
  }
  get height() { return this.#height }
  set height(val: number) {
    this.#height = val
    this.#render()
  }

  connectedCallback() {
    this.#manager = findWindowManager(this)

    if (!this.#manager) {
      console.warn('UIWindow instance added without UIWindowManager present')
      return
    }

    this.#manager.addWindow(this)
    this.#render()
  }

  disconnectedCallback() {
    this.#manager?.removeWindow(this)
  }

  #render() {
    const title = this.getAttribute('heading')

    if (this.#header) {
      this.#header.innerHTML = title || ''
    }

    if (this.root) {
      (this.root.host as HTMLElement).style = `--x: ${this.#x}; --y: ${this.#y}; --width: ${this.#width}; --height: ${this.#height}`
    }
  }
}

doCustomElement('ui-window', UIWindow)