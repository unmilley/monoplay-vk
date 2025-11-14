<template>
  <div>
    <section class="hero min-h-screen">
      <div class="hero-content text-center">
        <div class="max-w-md">
          <NuxtImg
            class="w-5/6 object-cover object-center rounded mx-auto"
            alt="hero"
            :loading="'lazy'"
            src="/images/Logo.png"
            placeholder="/images/Logo-small.png"
          />
          <!-- <NuxtPicture class="w-5/6 object-cover object-center rounded mx-auto" src="images/Logo.png" /> -->
          <h1 class="text-5xl font-bold">{{ greeting }}</h1>
          <p class="py-6" :class="{ invisible: !isAuth }">
            {{ user?.firstName }} {{ user?.lastName }}, рады приветствовать Вас в личном кабинете монополиста
          </p>

          <button type="button" class="btn btn-primary" @click.stop.prevent="push('/main')" :disabled="!isAuth">
            <span :class="{ invisible: !isAuth }">Продолжить</span>
            <span class="loading absolute" v-show="!isAuth"></span>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({ layout: 'empty' })

const { isAuth, user } = storeToRefs(useUser())

const { push } = useRouter()

const phrases = ['Hola', 'Zdrasti', 'Hello', 'Salut ', 'Shalom ', 'Salaam', 'Bonjour', 'Привет']
const greeting = computed(() => phrases[Math.floor(Math.random() * phrases.length)])

const tryParseRoom = () => {
  /* https://vk.com/app51825458#/room=52222&wow=123 */
  const { hash } = useRoute()
  const regex = /(?:\b|\W)room=(\d+)/
  const match = RegExp(regex).exec(hash)
  const room = { value: '' }

  if (match) room.value = match[1]
  if (room.value) {
    push(NUXT_LINKS.MAIN + `?room=${room.value}`)
  }
  // console.log('room: ', room.value)
}

onMounted(() => {
  tryParseRoom()
})
</script>
