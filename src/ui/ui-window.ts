import type { WindowID } from '../interfaces/window-config'
import { castToBoolean } from '../utilities/cast-to'
import { doCustomElement } from '../utilities/custom-elements'
import { findInteractiveArea } from '../utilities/find-interactive-area'
import { findWindowManager } from '../utilities/find-window-manager'
import { TemporaryClassName } from '../utilities/temporary-classname'
import { px, raw } from '../utilities/unit'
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
      border: 1px solid var(--title-color-1);
      border-top-left-radius: 10px;
      border-top-right-radius: 10px;
      border-bottom-left-radius: 5px;
      border-bottom-right-radius: 5px;
      box-shadow: 0 6px 40px rgba(0,0,0,0.18);
      position: absolute;
      z-index: var(--z, 0);
      top: var(--y);
      left: var(--x);
      width: var(--width);
      height: var(--height);
    }

    .ui-window.fullscreening {
      transition: width 200ms ease, height 200ms ease;
    }

    .ui-window.moving {
      transition: top 200ms ease, left 200ms ease;
    }

    .ui-window.fullscreening.moving {
      transition: width 200ms ease, height 200ms ease, top 200ms ease, left 200ms ease;
    }

    .ui-window.full-screen {
      border-radius: 0;
    }

    .ui-window.active {
      box-shadow: 0 10px 50px rgba(0,0,0,0.3);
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
      background: var(--title-color-1);
      color: var(--title-color-3);
    }

    .ui-window header {
      box-sizing: border-box;
    }

    .ui-window.active header {
      color: oklch(from black calc(l + 0.3) c h);
      background: linear-gradient(
        var(--title-color-0),
        var(--title-color-1) 50%,
        var(--title-color-2) 96%,
        var(--title-color-3)
      );
    }

    header h1 {
      color: red;
    }

    .ui-body {
      flex: 1 1;
      background: white;
      width: 100%;
      display: flex;
      flex-direction: column;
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

type UICoordinate = { x: number, y: number }

export class UIWindow extends HTMLElement {
  static observedAttributes = ['heading', 'x', 'y', 'width', 'height', 'active', 'enabled', 'movable', 'resizable']

  #root: ShadowRoot
  #windowID: WindowID
  #uiWindow?: HTMLDivElement
  #header?: HTMLElement
  #manager?: UIWindowManager | null
  #active = false
  #enabled = true
  #movable = true
  #previousRect: DOMRect | null = null
  #areaOffset: UICoordinate | null = null
  #resizable = false
  #dragging = false
  #resizing = null
  #fullScreen = false
  #dragOffset: UICoordinate | null = null
  #x = 0
  #y = 0
  #z = 0
  #width = 100
  #height = 75

  #tempClasses: TemporaryClassName

  constructor() {
    super()

    this.#windowID = newWindowId()
    this.#root = this.attachShadow({ mode: 'open' })
    this.#root.appendChild(template.content.cloneNode(true))
    const uiWindow = this.#root.querySelector<HTMLDivElement>('div.ui-window')
    const header = this.#root.querySelector('header')

    if (header) this.#header = header
    if (uiWindow) this.#uiWindow = uiWindow
    this.#tempClasses = new TemporaryClassName(this.#uiWindow || this)
  }

  attributeChangedCallback(name: string, _: any, newValue: any) {
    switch (name) {
      case 'x':
        this.#x = newValue
        break
      case 'y':
        this.#y = newValue
        break
      case 'z':
        this.#z = newValue
        break
      case 'width':
        this.#width = newValue
        break
      case 'height':
        this.#height = newValue
        break
      case 'active':
        this.#active = castToBoolean(newValue, true)
        break
      case 'enabled':
        this.#enabled = castToBoolean(newValue, true)
        break
      case 'movable':
        this.#movable = castToBoolean(newValue, true)
        break
      case 'resizable':
        this.#resizable = castToBoolean(newValue, true)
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
  get z() { return this.#z }
  set z(val: number) {
    this.#z = val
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
  get active() { return this.#active }
  set active(val: boolean) {
    this.#active = val

    if (val) {
      this.#uiWindow?.classList.add('active')
    } else {
      this.#uiWindow?.classList.remove('active')
    }

    this.#render()
  }
  get enabled() { return this.#enabled }
  set enabled(val: boolean) {
    this.#enabled = val
    if (this.#active && val === false) {
      this.#active = false
      this.#uiWindow?.classList.remove('active')
    }
    this.#render()
  }

  connectedCallback() {
    this.#manager = findWindowManager(this.#realParentNode())

    if (!this.#manager) {
      console.warn('UIWindow instance added without UIWindowManager present')
      return
    } else if (!this.#header) {
      console.error('UIWindow instance does not have a header element')
      return
    }

    this.#header.addEventListener('pointerdown', this.onPointerDown)
    this.#header.addEventListener('dblclick', this.onDoubleClick)
    this.#uiWindow?.addEventListener('pointerdown', this.onWindowFocus)
    this.#manager.addWindow(this)
    this.#render()    
  }

  disconnectedCallback() {
    this.#manager?.removeWindow(this)
    this.#header?.removeEventListener('pointerdown', this.onPointerDown)
    this.#header?.removeEventListener('dblclick', this.onDoubleClick)
    this.#uiWindow?.removeEventListener('pointerdown', this.onWindowFocus)
  }

  onPointerDown = (event: PointerEvent) => {
    if (!this.#manager) return

    if (this.enabled) {
      this.#manager.activate(this.#windowID)
    }

    if (this.#header) {
      const { x: headerX, y: headerY } = this.#header.getBoundingClientRect()
      this.#dragOffset = { x: event.clientX - headerX, y: event.clientY - headerY }
    }

    globalThis.addEventListener('pointerup', this.onPointerUp)
    if (this.#movable) {
      this.#dragging = true
      globalThis.addEventListener('pointermove', this.onPointerMove)
    }

    const area = findInteractiveArea(this.#realParentNode())

    if (area) {
      const areaDimensions = area.getBoundingClientRect()
      this.#areaOffset = new DOMRect(areaDimensions.x, areaDimensions.y, 0, 0)
    }
  }

  onPointerUp = () => {
    globalThis.removeEventListener('pointerup', this.onPointerUp)
    globalThis.removeEventListener('pointermove', this.onPointerMove)

    this.#dragging = false
    this.#resizing = null
    this.#dragOffset = null
  }

  /* expect this to only trigger when the mouse is down and this element is active */
  onPointerMove = (event: PointerEvent) => {
    const { clientX, clientY } = event
    const { x: offsetX, y: offsetY } = this.#dragOffset || { x: 0, y: 0 }
    const { x: areaOffsetX, y: areaOffsetY } = this.#areaOffset || { x: 0, y: 0 }

    if (this.#fullScreen) {
      this.#fullScreen = false
      this.#uiWindow?.classList.remove('full-screen')
      
      if (this.#header && this.#previousRect) {
        const headerRect = this.#header.getBoundingClientRect()
        const halfHeight = headerRect.height / 2
        const halfWidth = this.#previousRect.width / 2

        this.#tempClasses.display('fullscreening', 200)
        this.width = this.#previousRect.width
        this.height = this.#previousRect.height
        this.#dragOffset = { x: halfWidth, y: halfHeight }
        this.x = clientX - halfWidth - areaOffsetX
        this.y = clientY - halfHeight - areaOffsetY
      }
    } else {
      this.x = clientX - offsetX - areaOffsetX
      this.y = clientY - offsetY - areaOffsetY
    }
  }

  onDoubleClick = (event: MouseEvent) => {
    this.#fullScreen = !this.#fullScreen
    this.#tempClasses.display('fullscreening', 200)
    this.#tempClasses.display('moving', 200)

    if (this.#fullScreen) {
      const area = findInteractiveArea(this.#realParentNode())

      if (area) {
        this.#previousRect = new DOMRect(raw(this.x, 0), raw(this.y, 0), raw(this.width, 100), raw(this.height, 100))
        this.x = 0
        this.y = 0
        this.width = area.width
        this.height = area.height
      }

      this.#uiWindow?.classList?.add('full-screen')
      this.#fullScreen = true
    } else if (this.#previousRect) {
      this.x = this.#previousRect.x
      this.y = this.#previousRect.y
      this.width = this.#previousRect.width
      this.height = this.#previousRect.height
      this.#previousRect = null
      this.#areaOffset = null
      this.#uiWindow?.classList?.remove('full-screen')
      this.#fullScreen = false
    } else {
      this.x = 20
      this.y = 20
      this.width = 200
      this.height = 150
      this.#uiWindow?.classList?.remove('full-screen')
      this.#fullScreen = false
    }

    this.#render()
  }

  onWindowFocus = () => {
    if (this.#enabled && this.#manager) this.#manager.activate(this.#windowID)
  }

  #realParentNode() {
    return (this.getRootNode() as ShadowRoot).host as HTMLElement
  }

  #render() {
    const title = this.getAttribute('heading')

    if (this.#header) {
      this.#header.innerHTML = title || ''
    }

    if (this.#root) {
      (this.#root.host as HTMLElement).style = `--x: ${px(this.#x)}; --y: ${px(this.#y)}; --z: ${this.#z}; --width: ${px(this.#width)}; --height: ${px(this.#height)}`
    }
  }
}

doCustomElement('ui-window', UIWindow)