export function locateNearestOfType<T extends HTMLElement>(nodeName: string, startingPoint: HTMLElement): T | null {
  let thisElement = startingPoint
  let looking = true

  while (looking) {
    if (thisElement && thisElement.nodeName === nodeName) {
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