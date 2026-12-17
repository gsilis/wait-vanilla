import './style.css'
import './ui/window.css'
import './ui/interactive-area'
import './ui/ui-window'
import './ui/ui-window-manager'
import './ui/alert-window'
import './ui/primary-button'
import './ui/secondary-button'
import './ui/message-window'
import { Game } from './game'

// Game modules
import './games/match-game-module'
import './games/clicker-module'

const container = document.getElementById('container')
let game: Game

if (container) {
  container.innerHTML = `
    <div class="layout vertical">
    </div>
  `

  const element = container.querySelector<HTMLElement>('.layout')
  if (element) {
    game = new Game(element)
    game.run()
  }
}