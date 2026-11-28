import { InteractiveArea } from "../ui/interactive-area";

type PossibleInteractiveArea = InteractiveArea | null

export function findInteractiveArea(fromElement: HTMLElement): PossibleInteractiveArea {
  let manager: PossibleInteractiveArea = null
  let possibleMatch: HTMLElement | null = fromElement
  let running = true

  while (running && possibleMatch) {
    possibleMatch = possibleMatch.parentElement
    
    if (elementIsInteractiveArea(possibleMatch)) {
      running = false
      manager = possibleMatch
    }
  }

  return manager
}

function elementIsInteractiveArea(element: HTMLElement | null): element is InteractiveArea {
  return element instanceof InteractiveArea
}