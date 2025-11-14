import { interpolate, oklch, wcagContrast, type Color, type Oklch } from 'culori'

export const useCulori = () => {
  const cutNumber = (number: number | undefined) => (number ? +number.toFixed(6) : 0)

  const isDark = (color: string | Color) => wcagContrast(color, 'black') < wcagContrast(color, 'white')

  const colorObjToString = (input: Oklch) => {
    const { l, c, h } = input
    return `${cutNumber(l)} ${cutNumber(c)} ${cutNumber(h)}`
  }

  const colorToOklch = (color: Color) => colorObjToString(oklch(color))

  const generateForegroundColorFrom = (input: string | Color) => {
    const result = interpolate([input, isDark(input) ? 'white' : 'black'], 'oklch')(0.8)
    return colorObjToString(result)
  }

  const generateColors = (color: string) => {
    const primary = colorToOklch(color as any)
    const text = generateForegroundColorFrom(color)
    return [primary, text]
  }

  return { cutNumber, isDark, colorObjToString, colorToOklch, generateForegroundColorFrom, generateColors }
}
