import GameData, { GameDataPoint } from "../game-data";
import { doCustomElement } from "../utilities/custom-elements";
import { DialogModule } from "./dialog-module";

const template = document.createElement('template')
template.innerHTML = `
  <style>
    .mod {
      display: flex;
      height: 100%;
      flex-direction: column;
    }

    .count {
      font-size: 20px;
      margin: 15px 0;
      text-align: center;
    }
  </style>
  <div class="mod">
    <p class="count"></p>
    <button>Click</button>
  </div>
`

export class ClickerModule extends DialogModule {
  #button?: HTMLButtonElement
  #count?: HTMLParagraphElement
  #gameData: GameData

  constructor() {
    super()

    const root = this.attachShadow({ mode: 'open' })
    root.appendChild(template.content.cloneNode(true))
    this.#gameData = GameData.getInstance()
    this.#button = root.querySelector('button') as HTMLButtonElement
    this.#count = root.querySelector('.count') as HTMLParagraphElement

    this.#doUpdate()
  }

  connectedCallback(): void {
    if (this.#button) {
      this.#button.addEventListener('click', this.#onButtonClick)
    }

    this.#gameData.addEventListener(GameDataPoint.CLICKS, this.#doUpdate)
  }

  disconnectedCallback(): void {
    if (this.#button) {
      this.#button.removeEventListener('click', this.#onButtonClick)
    }

    this.#gameData.removeEventListener(GameDataPoint.CLICKS, this.#doUpdate)
  }

  #onButtonClick = () => {
    this.#gameData.clicks += 1
  }

  #doUpdate = () => {
    console.log(this.#count)
    if (this.#count) {
      this.#count.innerText = `${this.#gameData.clicks}`
    }
  }
}

doCustomElement('clicker-module', ClickerModule)