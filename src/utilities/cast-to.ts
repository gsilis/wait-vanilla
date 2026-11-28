export function castToBoolean(value: any, defaultValue: boolean): boolean {
  const truthy = [true, 'true', 1, '1']
  const falsey = [false, 'false', 0, '0']

  if (truthy.includes(value)) {
    return true
  } else if (falsey.includes(value)) {
    return false
  } else {
    return defaultValue
  }
}