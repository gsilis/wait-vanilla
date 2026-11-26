const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host, div.root {
      width: 100%;
      height: 100%;
    }

    .div.root {
      overflow: hidden;
      position: relative;
    }
  </style>
  <div class="root">
    <slot></slot>
  </div>
`

export class InteractiveArea extends HTMLElement {
  constructor() {
    super()
    const root = this.attachShadow({ mode: 'open' })
    root.appendChild(template.content.cloneNode(true))
  }
}

if (!customElements.get('interactive-area')) {
  customElements.define('interactive-area', InteractiveArea)
}