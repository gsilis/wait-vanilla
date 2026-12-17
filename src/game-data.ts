export const GameDataPoint = {
  CLICKS: 'clicks'
}

class GameData {
  static gameData: GameData

  #clicks: number = 0
  #dispatcher: EventTarget

  private constructor() {
    this.#dispatcher = new EventTarget()
  }

  static getInstance(): GameData {
    if (!this.gameData) {
      this.gameData = new GameData()
    }

    return this.gameData
  }

  addEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options: EventListenerOptions | boolean = false) {
    this.#dispatcher.addEventListener(type, callback, options)
  }

  removeEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options: EventListenerOptions | boolean = false) {
    this.#dispatcher.removeEventListener(type, callback, options)
  }

  get clicks() { return this.#clicks }
  set clicks(val: number) {
    this.#clicks = val
    this.#dispatcher.dispatchEvent(new CustomEvent(GameDataPoint.CLICKS))
  }
}

export default GameData