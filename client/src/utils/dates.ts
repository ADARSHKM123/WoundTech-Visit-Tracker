const pageDateFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatPageDate(date: Date): string {
  return pageDateFormatter.format(date)
}
