import type { Dimensions } from "./dimensions"
import type { Position } from "./position"

export type WindowID = number

export interface WindowConfig {
  windowID: WindowID | null
  title: string
  active: boolean
  enabled: boolean
  position: Position
  dimensions: Dimensions
  draggable: boolean
  resizable: boolean
}