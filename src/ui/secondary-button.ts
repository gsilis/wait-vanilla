import { doCustomElement } from "../utilities/custom-elements";

const template = document.createElement('template')
template.innerHTML = `
  <style>
    button {
      --color: white;
      --shadow-color: oklch(from var(--color) l 0.3 h);
      --base: #aaaaaa;
      --bg-0: var(--base);
      --bg-1: oklch(from var(--bg-0) calc(l - 0.1) c h);

      font-size: 14px;
      padding: 0.2em 0.8em;
      color: var(--color);
      text-shadow: 1px 2px 5px var(--shadow-color);
      background: linear-gradient(var(--bg-0), var(--bg-1));
      border-radius: 0.3em;
      border-color: var(--bg-0);
      user-select: none;
    }

    button:hover {
      --bg-1: oklch(from var(--bg-0) calc(l + 0.01) c h);
    }

    button:active {
      --bg-0: oklch(from var(--base) calc(l - 0.06) c h);
      --bg-1: oklch(from var(--base) calc(l - 0.1) c h);
    }
  </style>
  <button>
    <slot></slot>
  </button>
`

export class SecondaryButton extends HTMLElement {
  constructor() {
    super()

    const root = this.attachShadow({ mode: 'open' })
    root.appendChild(template.content.cloneNode(true))
  }
}

doCustomElement('secondary-button', SecondaryButton)