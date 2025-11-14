import type { ConfirmState } from '@/types'
import { defineStore } from 'pinia'

export const useConfirm = defineStore('ConfirmPinia', () => {
  const temp = ref(<ConfirmState | {}>{})
  const confirms = ref(<ConfirmState[]>[])

  const confirmsCount = computed(() =>
    confirms.value.reduce((count, confirm) => (confirm.checked ? count : count + 1), 0)
  )

  const setTemp = (_temp: Partial<ConfirmState>) => {
    temp.value = _temp
  }

  const checkConfirm = (id: number) => {
    const idx = confirms.value.findIndex((el) => el.id === id)
    if (idx !== -1) confirms.value[idx].checked = true
  }

  const addConfirm = (data: ConfirmState[]) => {
    data.forEach((value) => {
      const checkId = confirms.value.findLast((el) => el.id === value.id)
      if (!checkId && !value.checked) {
        confirms.value.push(value)
        if (useRoute().path.includes('/monopoly')) useNuxtApp().$toast('<- У вас новое предложение обмена!')
      }
    })
  }

  const setConfirmation = (confirmation: ConfirmState[]) => {
    const { user } = storeToRefs(useUser())
    const userId = user.value?.id ?? 0

    const data = confirmation.filter(({ orderFor }) => orderFor.userId === userId)
    addConfirm(data)
  }

  const removeTemp = () => {
    temp.value = {}
  }

  const clearConfirm = () => {
    confirms.value = []
    removeTemp()
  }

  return {
    temp,
    confirms,
    confirmsCount,
    setTemp,
    addConfirm,
    removeTemp,
    clearConfirm,
    checkConfirm,
    setConfirmation,
  }
})
