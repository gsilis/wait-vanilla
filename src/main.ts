import './style.css'
import './ui/window.css'
import './ui/interactive-area'
import './ui/ui-window'
import './ui/ui-window-manager'

const container = document.getElementById('container')

if (container) {
  container.innerHTML = `
    <interactive-area>
      <ui-window-manager>
        <ui-window heading="Generic Window" x="100px" y="200px" width="300px" height="150px">
          <article class="window-content">
            <p>Content Area</p>
          </article>
        </ui-window>
        <ui-window heading="Footerable Window">
          <article class="window-content">
            <p>Inner content</p>
          </article>
        </ui-window>
      </ui-window-manager>
    </interactive-area>
  `
}