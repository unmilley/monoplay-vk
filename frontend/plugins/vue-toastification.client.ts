import Toast, { POSITION, useToast, type PluginOptions } from 'vue-toastification'

export default defineNuxtPlugin((nuxtApp) => {
  const options: PluginOptions = {
    transition: 'Vue-Toastification__fade',
    maxToasts: 3,
    newestOnTop: true,
    filterBeforeCreate: (toast, toasts) => (toasts.filter((t) => t.type === toast.type).length !== 0 ? false : toast),
    timeout: 4000,
    position: POSITION.TOP_CENTER,
    closeOnClick: false,
    pauseOnFocusLoss: false,
    pauseOnHover: false,
    draggable: true,
    draggablePercent: 0.6,
    showCloseButtonOnHover: false,
    hideProgressBar: false,
    closeButton: false,
    icon: true,
    rtl: false,
    bodyClassName: 'cursor-pointer',
  }

  nuxtApp.vueApp.use(Toast, options)

  const toast = useToast()
  return { provide: { toast } }
})
