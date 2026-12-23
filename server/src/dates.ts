// JavaScript can turn February 30 into a day in March. Check the date stays the same.
export function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return false
  return date.getUTCFullYear() > 0 && date.toISOString().startsWith(value)
}
