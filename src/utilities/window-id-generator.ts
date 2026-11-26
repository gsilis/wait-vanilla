function* generateWindowId(): Generator<number> {
  let id = 0
  while (true) {
    yield ++id
  }
}

export default generateWindowId()