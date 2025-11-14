import { storeToRefs } from 'pinia'

export default defineNuxtRouteMiddleware((to, from) => {
  const { isValidRoom } = storeToRefs(useRoom())
  const { $toast } = useNuxtApp()

  if (!isValidRoom.value) {
    //setToast('error', 'Ошибка! 🐸', 'Для начала создайте или присоединитесь к комнате!', 5500)
    $toast.error('Для начала создайте или присоединитесь к комнате!')
    return navigateTo(NUXT_LINKS.MAIN)
  }
})
