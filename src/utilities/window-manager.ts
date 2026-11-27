import type { UIWindow } from "../ui/ui-window";

export class WindowManager {
  windows: UIWindow[] = []

  add(uiWindow: UIWindow) {
    const windowIDs = this.windows.map(w => w.windowID)

    if (!windowIDs.includes(uiWindow.windowID)) {
      this.windows.push(uiWindow)
    }
  }

  remove(uiWindow: UIWindow) {
    this.windows = this.windows.filter(w => w.windowID !== uiWindow.windowID)
  }
}