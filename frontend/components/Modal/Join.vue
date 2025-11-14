<template>
  <input type="checkbox" aria-label="modalCreate" :checked="isOpen" class="modal-toggle" />
  <div class="modal" v-if="!loader">
    <div class="modal-box max-w-xs">
      <h3 class="text-lg font-bold">Поиск комнаты</h3>
      <form class="form-control w-full max-w-xs mt-4 space-y-4" @submit.prevent="submitHandler">
        <div class="form-control">
          <label class="label" for="formKey">
            <span class="label-text">Вам отправили ключ?</span>
          </label>
          <input
            ref="input"
            type="text"
            id="formKey"
            v-model.number.trim="key"
            placeholder="Введите ключ"
            autocomplete="off"
            required
            class="input input-bordered bg-base-100 input-warning text-base-content w-full max-w-xs"
          />
        </div>

        <button type="submit" class="btn btn-warning">Искать</button>
      </form>
    </div>
    <div class="modal-backdrop backdrop-blur-[2px]" @click="emit('close')"></div>
  </div>
  <div class="modal" v-else>
    <div class="modal-box max-w-xs">
      <h3 class="text-lg font-bold">Поиск комнаты</h3>
      <div class="flex items-center justify-center my-12">
        <UiLoader />
      </div>
    </div>
    <div class="modal-backdrop backdrop-blur-[2px]"></div>
  </div>
</template>

<script setup lang="ts">
const { room } = defineProps<{ isOpen: boolean; room: number }>()
const emit = defineEmits(['close'])
const { $toast } = useNuxtApp()

const { loadRoom } = useGame()

const loader = ref(false)
const key = ref<number>()
const input = ref<HTMLInputElement | null>(null)

onMounted(() => {
  if (room && input.value) {
    key.value = room
    input.value.value = room.toString()
  }
})

const submitHandler = async () => {
  const newKey = checkRoomId(key.value)
  if (!newKey) {
    $toast.error('Ключ не подошел!')
    key.value = undefined
    return
  }
  loader.value = true
  const data = await loadRoom(newKey)
  if (!data) {
    $toast.error('Ключ есть, но комната уже не существует 🐸')
    loader.value = false
    return
  }
  $toast.success(`Добро пожаловать в ${data}!`)
  emit('close')
  navigateTo(`/monopoly`)
}

const checkRoomId = (input?: string | number): number | false => {
  if (!input) return false
  if (typeof input === 'string') {
    const number = parseInt(/\d+/.exec(input)?.[0] ?? '')
    if (isNaN(number)) return false
    return number
  } else if (typeof input === 'number') return input
  else return false
}
</script>
