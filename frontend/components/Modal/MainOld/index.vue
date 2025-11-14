<template>
  <input type="checkbox" :aria-label="modal.type || 'modal'" checked class="modal-toggle" />
  <div class="modal" v-if="modal.data">
    <div class="modal-box max-w-xs" v-if="user">
      <h3 class="text-lg font-bold">{{ modal.data.name }}</h3>
      <p :key="modal.data.owner">Владелец: {{ getOwner(modal.data.owner ?? -1) }}</p>
      <div class="dropdown dropdown-bottom dropdown-open">
        <div tabindex="0" role="button" class="btn m-1 mb-0">Опции</div>
        <ul tabindex="0" class="dropdown-content z-50 menu p-2 shadow bg-base-100 rounded-lg w-max border">
          <li>
            <a class="active">
              Заложить
              <span class="badge badge-sm">{{ pledgedTip }} <i class="monocoin"></i> </span>
            </a>
          </li>
          <li><UiDivider class="!my-0" /></li>
          <li>
            <a>
              Заплатить ренту
              <span class="badge badge-sm badge-warning">{{ findRent }} <i class="monocoin"></i> </span>
            </a>
          </li>
        </ul>
      </div>
      <!-- <ModalMainOldPayments
        v-if="modal.data.owner && modal.data.owner !== user.id"
        :rent="findRent"
        @dropdown="dropdownOpen"
        @pay="pay"
      /> -->
      <!-- <div class="join" v-else>
        <ModalMainOldPurchase
          v-if="isRentColorBought"
          :rent-color="isRentColorBought"
          @purchase="onPurchase = !onPurchase"
        />
        <ModalMainOldBuy v-else />
        <div
          class="tooltip tooltip-bottom tooltip-error z-10"
          :class="{ 'tooltip-open': modal.data.owner || modal.data.owner === user.id }"
          :data-tip="pledgedTip"
        >
          <ModalMainOldPledged v-if="!modal.data.isPledged" />
          <ModalMainOldRedemption v-else />
        </div>
      </div> -->
      <ModalMainOldDropdowns :companyV="companyDropdown" :orderV="orderDropdown" @pay="pay" />
      <ModalMainOldList :rents="rents" :type="modal.type" :quantityRent="findRent" :purchase="onPurchase" />
    </div>
    <div class="modal-backdrop backdrop-blur-[2px]" @click="closeModal"></div>
  </div>
</template>

<script setup lang="ts">
import type { Rent, RentTitle, Rents } from '@/types'

const { onPay } = useGame()
const { modal, closeModal } = useModal()
const { $toast } = useNuxtApp()
const { gamer, gamers } = storeToRefs(useGamers())
const { user } = storeToRefs(useUser())
const { removeTemp } = useConfirm()

const onPurchase = ref(false)

const getOwner = (userId: number) => {
  if (userId === user.value?.id) return 'Вы' /* gamer.value?.name */
  return gamers.value.find(({ id }) => id === userId)?.name ?? 'отсутствует'
}

const orderDropdown = ref(false)
const companyDropdown = ref(false)

const rents = computed(() => {
  const rent = modal.data?.rent

  if (Array.isArray(rent) || !rent) return rent

  const sortedKeys = Object.keys(rent).sort((a, b) => a.localeCompare(b))
  const sortedObject: Rents | Record<string, Rent> = {}

  for (const key of sortedKeys as RentTitle[]) {
    sortedObject[key] = rent[key]
  }

  return sortedObject
})

onUnmounted(() => {
  removeTemp()
})

const dropdownOpen = (isOrder = false) => {
  if (isOrder) {
    companyDropdown.value = false
    orderDropdown.value = !orderDropdown.value
    return
  }
  orderDropdown.value = false
  companyDropdown.value = !companyDropdown.value
}

const pay = async (cost?: number) => {
  if (!modal.data?.owner) return
  const rent = countingRent(cost)
  const owner = await onPay(modal.data.owner, rent)
  if (owner) $toast.success(`Спасибо за перевод для ${owner}!`)
  else $toast.error(`У вас недостаточно средств!`)
  closeModal()
}

const findRent = computed((): number | string => {
  const { rent } = modal.data as any
  if (modal.type === 'streets') {
    let temp: Rent = { bought: false, count: 0 }
    for (const el of Object.values(rent) as Rent[]) {
      if (el.bought) temp = el
      else return temp.count
    }
    return temp.count
  }
  return rent[modal.count ? modal.count - 1 : 0]
})

const isRentColorBought = computed((): boolean => {
  const { rent } = modal.data as any
  if (rent.length <= 4) return false
  return rent['2color'].bought
})

const pledgedTip = computed(() => (modal.data?.isPledged ? modal.data.redemption : modal.data?.pledge))

const countingRent = (cost?: number): number => {
  if (cost && typeof findRent.value === 'string') return cost * +findRent.value.substring(1)
  return +findRent.value
}
</script>
