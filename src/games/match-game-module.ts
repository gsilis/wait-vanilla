import { doCustomElement } from "../utilities/custom-elements";
import { DialogModule } from "./dialog-module";

export class MatchGameModule extends DialogModule {
  onCancel(): boolean {
    console.log('Overridden onCancel')
    return true
  }

  onConfirm(): boolean {
    console.log('Overridden onConfirm')
    return true
  }
}

doCustomElement('match-game-module', MatchGameModule)