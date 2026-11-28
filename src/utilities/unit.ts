export function px(val: number | string | void): string {
  let num = typeof val === 'string' ? parseFloat(val) : val
  num = num !== undefined && isNaN(num) ? 0 : num

  if (num === 0) {
    return `0`
  } else {
    return `${num}px`
  }
}

export function raw(val: any, defaultValue: number): number {
  const str = `${val}`
  const rawValue = str.replace(/px/, '')
  const parsed = parseFloat(rawValue)

  return isNaN(parsed) ? defaultValue : parsed
}