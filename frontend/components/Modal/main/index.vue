<template>
  <input type="checkbox" :aria-label="modal.type || 'modal'" checked class="modal-toggle" />
  <div class="modal" v-if="modal.data">
    <div class="modal-box max-w-xs min-h-[25rem]" v-if="user">
      <UiLinePledged v-show="modal.data.isPledged" />
      <h3 class="text-lg font-bold">{{ modal.data.name }}</h3>
      <p :key="modal.data.owner">Владелец: {{ owner }}</p>

      <div class="dropdown dropdown-bottom">
        <div tabindex="0" role="button" class="btn m-1 mb-0">Опции</div>
        <ul
          tabindex="0"
          class="dropdown-content z-50 menu p-1 shadow w-max max-w-[18rem] bg-base-100 rounded-lg border"
        >
          <ModalMainBuy :owner="owner" />
          <ModalMainPayments :rent="findRent" :owner="owner" @pay="pay($event)" />
          <ModalMainPledged :owner="owner" />
          <ModalMainProperty :owner="owner" :rents="rents" @change:rent="changeRent" />
          <LazyModalMainRedeem :owner="owner" />
        </ul>
      </div>
      <ModalMainList :rents="rents" :type="modal.type" :quantityRent="findRent" />
    </div>
    <div class="modal-backdrop backdrop-blur-[2px]" @click="closeModal"></div>
  </div>
</template>

<script setup lang="ts">
import type { Rent, RentTitle, Rents } from '@/types'

const { onPay } = useGame()
const { closeModal } = useModal()
const { modal } = storeToRefs(useModal())
const { $toast } = useNuxtApp()
const { gamers } = storeToRefs(useGamers())
const { user } = storeToRefs(useUser())
const { removeTemp } = useConfirm()

const owner = computed(() => {
  const userId = modal.value.data?.owner ?? 0
  if (userId === user.value?.id) return 'Вы' /* gamer.value?.name */
  return gamers.value.find(({ id }) => id === userId)?.name ?? 'отсутствует'
})

const rents = computed(() => {
  const rent = modal.value.data?.rent

  if (Array.isArray(rent) || !rent) return rent

  const sortedKeys = Object.keys(rent).sort((a, b) => a.localeCompare(b))
  const sortedObject: Rents | Record<string, Rent> = {}

  for (const key of sortedKeys as RentTitle[]) {
    sortedObject[key] = rent[key]
  }

  return sortedObject as Rents
})

onUnmounted(() => {
  removeTemp()
})

const pay = async (cost: number) => {
  if (!modal.value.data?.owner) return
  const owner = await onPay(modal.value.data.owner, cost)
  if (owner) $toast.success(`${owner} вскоре получит оплату`)
}

const findRent = computed((): number | string => {
  const { rent } = modal.value.data as any
  if (modal.value.type === 'streets') {
    let count = 0
    for (const el of Object.values(rent) as Rent[]) {
      if (el.bought) count = el.count
      else return count
    }
    return count
  }
  return rent[modal.value.count ? modal.value.count - 1 : 0]
})

const changeRent = (key: RentTitle, value: boolean) => {
  if (!modal.value.data || Array.isArray(modal.value.data.rent)) return
  modal.value.data.rent[key].bought = value
}
</script>
