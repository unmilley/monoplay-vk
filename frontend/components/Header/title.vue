<template>
  <div class="navbar-center">
    <div class="tooltip tooltip-bottom" data-tip="Обновить" v-if="isRoom">
      <p class="btn btn-ghost normal-case text-sm" @click="updateRoom">
        <p v-if="loader" class="loading loading-infinity"></p>
        <span v-else>{{ whatIsPage }}</span>
      </p>
    </div>
    <div class="" v-else-if="whatIsPage">
      <p class="btn btn-ghost normal-case text-sm relative">{{ whatIsPage }}
        <span class="badge badge-primary badge-outline absolute -right-11 ">Beta</span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { set } from '@vueuse/core'
type MainTitles = 'Monoplay' |'Настройки' |'Помощь' 

const route = useRoute()
const { title } = storeToRefs(useRoom())
const { initRoom } = useGame()


const loader = ref(false)

const updateRoom = async () => {
  if (loader.value) return
  set(loader, true)
  await initRoom()
  setTimeout(()=>set(loader, false), Math.random() * 2000)
}

const whatIsPage = computed(() => {
  if (route.path === NUXT_LINKS.MAIN) return 'Monoplay'
  if (route.path === NUXT_LINKS.SETTINGS) return 'Настройки'
  if (route.path === NUXT_LINKS.HELP) return 'Помощь'
  if (route.path.includes(NUXT_LINKS.GAME)) return title.value
  return null
})

const isRoom = computed(() => whatIsPage.value === title.value)
</script>
