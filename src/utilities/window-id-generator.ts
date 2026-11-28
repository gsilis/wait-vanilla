import type { WindowID } from "../interfaces/window-config"

function* generateWindowId(): Generator<number> {
  let id = 0
  while (true) {
    yield ++id
  }
}

const generator = generateWindowId()

export default function(): WindowID {
  const ID = generator.next().value

  if (typeof ID === 'number') {
    return ID
  } else {
    return 0
  }
}