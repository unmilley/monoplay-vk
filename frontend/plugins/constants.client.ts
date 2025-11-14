export default defineNuxtPlugin((nuxtApp) => {
  const node: 'development' | 'production' = import.meta.env.VITE_NODE_ENV

  return { provide: { isDev: node === 'development' } }
})
