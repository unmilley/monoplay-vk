// import fs from 'fs'
// import path from 'path'

const devServer = {
  https: true,
  // https: {
  //   key: fs.readFileSync(path.resolve(__dirname, '.https/localhost-key.pem')).toString(),
  //   cert: fs.readFileSync(path.resolve(__dirname, '.https/localhost.pem')).toString(),
  // },
}

export default defineNuxtConfig({
  devtools: { enabled: false, timeline: { enabled: true } },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt', '@vueuse/nuxt', '@nuxt/image', 'nuxt-icon'],
  ssr: false,

  css: ['@/assets/css/boxicons.min.css'],

  tailwindcss: {
    cssPath: ['@/assets/css/tailwind.css', { injectPosition: 'first' }],
    configPath: '@/tailwind.config.ts',
    viewer: false,
  },

  image: {
    dir: 'public',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      link: [
        // { rel: 'stylesheet', href: 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon/favicon-16x16.png' },
        { rel: 'manifest', href: '/favicon/site.webmanifest' },
        { rel: 'mask-icon', href: '/favicon/safari-pinned-tab.svg', color: '#0f1215' },
        { rel: 'shortcut icon', href: '/favicon/favicon.ico' },
      ],
      meta: [
        { name: 'msapplication-TileColor', content: '#0f1215' },
        { name: 'msapplication-config', content: '/favicon/browserconfig.xml' },
        { name: 'theme-color', content: '#0f1215' },
        /* social media */
        { property: 'og:title', content: 'Monoplay' },
        { property: 'og:type', content: 'games.plays' },
        { property: 'og:description', content: 'Web application for convenient game of Monopoly.' },
        { property: 'og:url', content: 'https://monoplay-gg.web.app' },
        { property: 'og:image', content: './images/monoplay-preview.png' },
        { property: 'twitter:card', content: 'summary_large_image' },
        /* SEO */
        { name: 'title', content: 'Monoplay' },
        { name: 'description', content: 'Web application for convenient game of Monopoly.' },
        { name: 'keywords', content: 'monoplay,monopoly,board,room' },
        { name: 'robots', content: 'index, follow' },
        { name: 'language', content: 'Russian' },
        { 'http-equiv': 'Content-Type', content: 'text/html; charset=utf-8' },
        { 'http-equiv': 'Content-Security-Policy', content: 'upgrade-insecure-requests' },
        /* iOS */
        // { name: 'viewport', content: 'viewport-fit=cover' },
      ],
    },
  },
  runtimeConfig: {
    public: {
      nestUrl: '',
    },
  },

  imports: {
    dirs: ['stores'],
    presets: [{ from: '@/src/constants/routing', imports: ['NUXT_LINKS'] }],
  },
  experimental: {
    payloadExtraction: false,
    renderJsonPayloads: false,
  },
  extensions: ['.ts', '.vue', '.js'],
  build: {
    transpile: ['vue-toastification'],
  },
  vite: { build: { rollupOptions: { external: ['sharp'] } } },

  devServer: import.meta.env.NODE_ENV === 'development' ? { ...devServer } : {},
})
