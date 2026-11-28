import './style.css'
import './ui/window.css'
import './ui/interactive-area'
import './ui/ui-window'
import './ui/ui-window-manager'

const container = document.getElementById('container')

if (container) {
  container.innerHTML = `
    <div class="layout vertical">
      <interactive-area>
        <ui-window-manager>
          <ui-window heading="Generic Window" x="100px" y="200px" width="300px" height="150px">
            <article class="window-content">
              <p>Content Area</p>
            </article>
          </ui-window>
          <ui-window heading="Footerable Window" x="10" y="20">
            <article class="window-content">
              <p>Inner content</p>
            </article>
          </ui-window>
          <ui-window heading="Disabled Window" enabled="false" x="50px" y="300px">
            <article class="window-content">
              <p>Non Activated</p>
            </article>
          </ui-window>
        </ui-window-manager>
      </interactive-area>
      <div class="layout horizontal">
        <interactive-area>
          <ui-window-manager>
            <ui-window heading="Generic Window" x="100px" y="200px" width="300px" height="150px">
              <article class="window-content">
                <p>Content Area</p>
              </article>
            </ui-window>
            <ui-window heading="Footerable Window" x="10" y="20">
              <article class="window-content">
                <p>Inner content</p>
              </article>
            </ui-window>
            <ui-window heading="Disabled Window" enabled="false" x="50px" y="300px">
              <article class="window-content">
                <p>Non Activated</p>
              </article>
            </ui-window>
          </ui-window-manager>
        </interactive-area>
        <interactive-area>
          <ui-window-manager>
            <ui-window heading="Generic Window" x="100px" y="200px" width="300px" height="150px">
              <article class="window-content">
                <p>Content Area</p>
              </article>
            </ui-window>
            <ui-window heading="Footerable Window" x="10" y="20">
              <article class="window-content">
                <p>Inner content</p>
              </article>
            </ui-window>
            <ui-window heading="Disabled Window" enabled="false" x="50px" y="300px">
              <article class="window-content">
                <p>Non Activated</p>
              </article>
            </ui-window>
          </ui-window-manager>
        </interactive-area>
      </div>
    </div>
  `
}