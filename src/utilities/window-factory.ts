import type { AlertWindow } from "../ui/alert-window"

export class WindowFactory {
  create(componentName: string, attrs: Record<string, any> = {}): HTMLElement {
    const element = document.createElement(componentName)

    Object.keys(attrs).forEach((key) => {
      element.setAttribute(key, attrs[key])
    })

    return element
  }

  createAlertWith(componentName: string, attrs: Record<string, any> = {}): AlertWindow {
    const component = this.create(componentName, attrs)
    const alert = this.create('alert-window', attrs) as AlertWindow

    alert.body = component
    return alert
  }
}