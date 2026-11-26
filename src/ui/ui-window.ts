const template = document.createElement('template')
template.innerHTML = `
  <style>
    .ui-window {
      position: absolute;
      display: flex;
      flex-direction: column;
    }

    header {
      flex: 40px 0;
      background: yellow;
      align-items: center;
      justify-content: flex-start;
      padding: 5px 15px;
      font-size: 10px;
    }

    header h1 {
      color: red;
    }

    .ui-body {
      flex: 1 1;
      background: green;
    }

    footer {
      flex: 50px 0;
      background: red;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-end;
      padding: 5px 15px;
    }
  </style>
  <div class="ui-window">
    <header>
      <slot name="title">Untitled</slot>
    </header>
    <div class="ui-body">
      <slot name="content"></slot>
    </div>
    <footer>
      <slot name="footer"></slot>
    </footer>
  </div>
`

export class UIWindow extends HTMLElement {
  #footer?: HTMLElement

  constructor() {
    super()
    const root = this.attachShadow({ mode: 'open' })
    root.appendChild(template.content.cloneNode(true))
    const footer = root.querySelector('footer')

    if (footer) this.#footer = footer
  }
}

if (!customElements.get('ui-window')) {
  customElements.define('ui-window', UIWindow)
}