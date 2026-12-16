export function locateNearestOfType<T extends HTMLElement>(nodeName: string, startingPoint: HTMLElement): T | null {
  let thisElement = startingPoint
  let looking = true

  while (looking) {
    const thisNodeName = nodeNameFor(thisElement)

    if (thisElement && thisNodeName === nodeName) {
      looking = false
    } else if (thisElement && thisElement.parentElement !== null) {
      thisElement = thisElement.parentElement
    } else if (thisElement && thisElement.parentElement === null && typeof thisElement.getRootNode === 'function') {
      thisElement = (thisElement.getRootNode() as ShadowRoot).host as HTMLElement
    } else {
      looking = false
    }
  }

  return thisElement as T
}

export function nodeNameFor(element?: Element): string {
  if (!element) return ''

  const name = element.nodeName || ''
  return name.toLowerCase()
}