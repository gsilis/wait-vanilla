export function doCustomElement(name: string, fn: CustomElementConstructor) {
  if (!customElements.get(name)) {
    customElements.define(name, fn)
  }
}