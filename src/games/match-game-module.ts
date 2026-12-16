import { doCustomElement } from "../utilities/custom-elements";
import { DialogModule } from "./dialog-module";

const template = document.createElement('template')
template.innerHTML = `
  <style>
    .bg { display: flex; flex-direction: row; height: 100%; background: red; }
  </style>
  <div class="bg">
  </div>
`

export class MatchGameModule extends DialogModule {
  constructor() {
    super()

    const root = this.attachShadow({ mode: 'open' })
    root.appendChild(template.content.cloneNode(true))
  }

  onCancel(): boolean {
    console.log('Overridden onCancel')
    return true
  }

  onConfirm(): boolean {
    console.log('Overridden onConfirm')
    return true
  }
}

doCustomElement('match-game-module', MatchGameModule)