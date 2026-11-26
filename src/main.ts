import './style.css'
import './ui/interactive-area'
import './ui/ui-window'

const container = document.getElementById('container')

if (container) {
  container.innerHTML = `
    <interactive-area>
      <ui-window>
        <h1 slot="title">Generic Window</h1>
        <p slot="content">Content Area</p>
      </ui-window>
      <ui-window>
        <h1 slot="title">Footerable Window</h1>
        <p slot="content">Content Area</p>
        <footer slot="footer">Footer</footer>
      </ui-window>
    </interactive-area>
  `
}