import { defineStore } from 'pinia'

export const useRoom = defineStore('RoomPinia', () => {
  const { user } = storeToRefs(useUser())

  const room = ref<number | null>(null)
  const admin = ref<number | null>(null)
  const title = ref<string | null>(null)

  const isValidRoom = computed(() => user.value !== null && room.value !== null && user.value.room === room.value)

  const isAdmin = computed(() => Boolean(user.value && admin.value && admin.value === user.value.id))

  const setRoom = (_room: number) => {
    room.value = _room
  }

  const setFullRoom = (_room: number, _admin: number, _title: string) => {
    if (user.value) user.value.room = _room
    room.value = _room
    admin.value = _admin
    title.value = _title
  }
  const deleteRoom = () => {
    if (user.value) user.value.room = null
    room.value = null
    admin.value = null
    title.value = null
  }

  return { room, admin, title, isValidRoom, isAdmin, setRoom, setFullRoom, deleteRoom }
})
