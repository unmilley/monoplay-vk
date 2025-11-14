import { defineStore, storeToRefs } from 'pinia'

export const useDice = defineStore('DicePinia', () => {
  const { user } = storeToRefs(useUser())
  const { socket } = storeToRefs(useSocket())

  const users = ref(<number[]>[])

  const getSize = computed(() => users.value.length)
  const isYourDice = computed(() => users.value[0] === (user.value?.id ?? 0))

  const addDices = (data: number[]) => (users.value = data)
  const checkDice = (id: number) => users.value.includes(id)

  const addDice = async (id: number) => {
    if (checkDice(id)) return
    useNuxtApp().$toast(`Вы будете ходить ${getSize.value + 1}!`)
    socket.value?.emit('addDice', id)
  }

  const removeDice = async () => {
    await socket.value?.emitWithAck('removeDice')
  }

  const played = async () => {
    await socket.value?.emitWithAck('reloadDice')
  }

  const clearDice = () => {
    users.value = []
  }

  return { users, getSize, isYourDice, addDices, addDice, played, removeDice, checkDice, clearDice }
})
