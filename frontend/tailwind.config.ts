import daisyui from 'daisyui'
import type { Config } from 'tailwindcss'

const theme = {
  ...require('daisyui/src/theming/themes')['dark'],
  primary: 'oklch(0.612200 0.231000 22.610000)',
  'base-100': '#0F1215',
  success: 'oklch(0.773300 0.153000 163.100000)',
  warning: 'oklch(0.833000 0.164000 83.420000)',
}

const config: Config = {
  content: ['./components/**/*.vue', './layouts/**/*.vue', './pages/**/*.vue', './app.vue', './error.vue'],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [{ dark: { ...theme }, light: { ...theme } }],
    darkTheme: 'dark',
    base: true,
    styled: true,
    utils: true,
    logs: false,
  },
}

export default config
