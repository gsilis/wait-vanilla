import type { WindowID } from "../interfaces/window-config";
import type { UIWindow } from "../ui/ui-window";

export class WindowManager {
  windows: UIWindow[] = []

  add(uiWindow: UIWindow) {
    const windowIDs = this.windows.map(w => w.windowID)

    if (!windowIDs.includes(uiWindow.windowID)) {
      this.windows.push(uiWindow)
    }

    if (uiWindow.enabled) {
      this.activate(uiWindow.windowID)
    }
  }

  remove(uiWindow: UIWindow) {
    this.windows = this.windows.filter(w => w.windowID !== uiWindow.windowID)
  }

  activate(windowID: WindowID) {
    let foundIndex = -1
    this.windows.forEach((win, index) => {
      if (win.windowID === windowID) {
        foundIndex = index
      }
    })
    
    if (foundIndex > -1) {
      this.windows.push(...this.windows.splice(foundIndex, 1))
    }

    this.windows.forEach((win, index) => {
      win.z = index

      if (win.windowID === windowID) {
        if (win.enabled) {
          win.active = true
        }
      } else if (win.windowID !== windowID && win.active) {
        win.active = false
      }
    })
  }
}