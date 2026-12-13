export class WindowFactory {
  create(componentName: string, attrs: Record<string, any> = {}): HTMLElement {
    const element = document.createElement(componentName)

    Object.keys(attrs).forEach((key) => {
      element.setAttribute(key, attrs[key])
    })

    return element
  }
}