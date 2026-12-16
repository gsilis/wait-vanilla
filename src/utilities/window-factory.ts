import type { AlertWindow } from "../ui/alert-window"

export class WindowFactory {
  #x = 0
  #y = 0
  #xOffset: number
  #yOffset: number
  #xStep: number
  #yStep: number

  constructor(
    xOffset: number = 0,
    yOffset: number = 0,
    xStep: number = 0,
    yStep: number = 0
  ) {
    this.#xOffset = xOffset
    this.#yOffset = yOffset
    this.#xStep = xStep
    this.#yStep = yStep
  }

  create(componentName: string, attrs: Record<string, any> = {}): HTMLElement {
    this.#increment()
    
    return this.#configureElement(componentName, {
      ...this.#coords(),
      ...attrs,
    })
  }

  createAlertWith(componentName: string, attrs: Record<string, any> = {}): AlertWindow {
    this.#increment()

    const component = this.#configureElement(componentName, attrs)
    const alert = this.#configureElement('alert-window', {
      ...this.#coords(),
      ...attrs,
    }) as AlertWindow

    alert.body = component
    return alert
  }

  #configureElement(name: string, attrs: Record<string, any> = {}) {
    const element = document.createElement(name)

    Object.keys(attrs).forEach((key) => {
      element.setAttribute(key, attrs[key])
    })

    return element
  }

  #increment() {
    ++this.#x
    ++this.#y
  }

  #coords() {
    return {
      x: `${(this.#x * this.#xStep) + this.#xOffset}px`,
      y: `${(this.#y * this.#yStep) + this.#yOffset}px`
    }
  }
}