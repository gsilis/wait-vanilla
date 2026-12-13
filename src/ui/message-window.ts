import { doCustomElement } from "../utilities/custom-elements";
import { AlertWindow } from "./alert-window";

export class MessageWindow extends AlertWindow {
  static observedAttributes = ['message', ...AlertWindow.observedAttributes]

  #message = ''

  get message() {
    return this.#message
  }

  set message(val: string) {
    this.#message = val
    this.#render()
  }

  attributeChangedCallback(name: string, old: any, value: string | null): void {
    super.attributeChangedCallback(name, old, value)

    switch (name) {
      case 'message':
        this.message = value || ''
        break
    }
  }

  #render = () => {
    const message = document.createElement('p')
    message.innerHTML = this.#message
    this.body = message
  }
}

doCustomElement('message-window', MessageWindow)