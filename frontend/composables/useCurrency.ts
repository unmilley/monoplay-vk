export const useCurrency = (value: string | number) => {
  return computed(() => {
    if (isNaN(value as any)) return value.toString()

    const number = typeof value === 'number' ? value : parseInt(value)

    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      compactDisplay: 'short',
    }).format(number)
  }).value
}
