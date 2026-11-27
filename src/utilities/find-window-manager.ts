import { UIWindowManager } from "../ui/ui-window-manager";

type PossibleWindowManager = UIWindowManager | null

export function findWindowManager(fromElement: HTMLElement): PossibleWindowManager {
  let manager: PossibleWindowManager = null
  let possibleMatch: HTMLElement | null = fromElement
  let running = true

  while (running && possibleMatch) {
    possibleMatch = possibleMatch.parentElement
    
    if (elementIsUIWindowManager(possibleMatch)) {
      running = false
      manager = possibleMatch
    }
  }

  return manager
}

function elementIsUIWindowManager(element: HTMLElement | null): element is UIWindowManager {
  return element instanceof UIWindowManager
}