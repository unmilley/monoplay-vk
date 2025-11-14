import type { Gamer } from '@/types'
import { defineStore } from 'pinia'

export const useGamers = defineStore('GamersPinia', () => {
  const { user } = storeToRefs(useUser())
  const gamer = ref(<Gamer>{})
  const gamers = ref<Gamer[]>([])

  const setGamers = (data: Gamer[]) => {
    if (!user.value) return
    const userId = user.value.id

    const myGamerIndex = data.findIndex((g) => g.id === userId)
    if (myGamerIndex === -1) return

    gamer.value = data[myGamerIndex]
    data.splice(myGamerIndex, 1)

    gamers.value = data
  }

  const getGamerById = (id: number) => {
    return gamers.value.find(({ id: _id }) => _id === id) ?? gamers.value[0]
  }

  const clearGamers = () => {
    gamer.value = {} as Gamer
    gamers.value = []
  }

  return {
    gamer,
    gamers,
    setGamers,
    getGamerById,
    clearGamers,
  }
})
