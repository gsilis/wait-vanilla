export class TemporaryClassName {
  #element: HTMLElement
  #timers: number[] = []

  constructor(element: HTMLElement) {
    this.#element = element
  }

  display(className: string, duration: number) {
    this.#element.classList.add(className)

    const handle = setTimeout(() => {
      this.#remove(className, handle)
    }, duration)

    this.#timers.push(handle)
  }

  #remove(className: string, handle: number) {
    this.#element.classList.remove(className)
    this.#timers.splice(this.#timers.indexOf(handle), 1)
  }
}