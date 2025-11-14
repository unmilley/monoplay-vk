<template>
  <div>
    <!-- <Toaster position="top-center" :theme="'light'" :visibleToasts="3" richColors :duration="4000" /> -->
    <pre class="fixed top-0 left-0 z-[99999]" v-if="$isDev">{{ fps }}</pre>
    <NuxtLayout>
      <div>
        <NuxtPage
          :transition="{
            name: 'page',
            mode: 'out-in',
            appear: true,
          }"
        >
        </NuxtPage>
        <!-- <NuxtPage /> -->
      </div>
    </NuxtLayout>
  </div>
</template>
<script lang="ts" setup>
// import { Toaster } from 'vue-sonner'
const fps = useFps()
import bridge from '@vkontakte/vk-bridge'
import 'vue-toastification/dist/index.css'
useHead({
  titleTemplate: (titleChunk) => (titleChunk ? `Monoplay | ${titleChunk}` : 'Monoplay'),
})

const { isConnect } = storeToRefs(useSocket())
const { $toast, $isDev } = useNuxtApp()
const { initRoom } = useGame()

watch(
  () => isConnect.value,
  async (val) => {
    if (val) {
      $toast.success('Вы успешно подключились к серверу!')
      await initRoom()
    } else {
      $toast.error('К сожалению вы отключились от сервера. Пробуем переподключить!')
    }
  }
)

const router = useRouter()
router.beforeEach(async (to, from) => {
  if (to.query?.vk_app_id && from.fullPath === '/') {
    return { path: to.hash.replace('#', '') || '/', replace: true }
  }
})

router.afterEach((to, from) => {
  bridge.send('VKWebAppSetLocation', {
    location: to.fullPath,
    replace_state: true,
  })
})
bridge.subscribe((event) => {
  if (event.detail.type === 'VKWebAppChangeFragment') {
    router.replace(event.detail.data.location)
  }
})
</script>

<style>
::-webkit-scrollbar {
  width: 0;
}

.qwe {
  border: 1px solid salmon;
}
.qwe2 > * {
  border: 1px solid salmon;
}
.qwe3 * {
  border: 1px solid salmon;
}

.page-enter-active,
.page-leave-active {
  transition: all 0.2s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(0.05rem);
}
</style>
