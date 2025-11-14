<template>
  <ul class="steps steps-vertical mt-2" v-if="!purchase">
    <li
      v-for="(rent, idx) in rents"
      class="step text-sm cursor-pointer"
      :class="{
        'step-warning': compareRent(rent) && type === 'railroads',
        'step-success': compareRent(rent) && type === 'companies',
        'step-info': rent.bought && type === 'streets',
      }"
      :data-content="makeIcon(idx.toString())"
    >
      <span> Рента: {{ rent.count || rent }}<i class="monocoin pl-1 pb-px"></i> </span>
    </li>
  </ul>
  <ul class="steps steps-vertical mt-2" v-else>
    <li
      v-for="(rent, idx) in rents"
      class="step text-sm cursor-pointer"
      :class="{ 'step-info': rent.bought && type === 'streets' }"
      :data-content="makeIcon(idx.toString())"
    >
      <label class="cursor-pointer select-none flex items-center relative">
        <input
          type="checkbox"
          v-model="tempRent[idx.toString()]"
          class="purchase-checkbox absolute -left-[38px] z-10 bg-black"
          :checked="rent.bought && type === 'streets'"
          v-if="disableCheckBox(idx.toString())"
        />
        <span class="capitalize">{{ $t(makeInfo(idx.toString())) }}</span>
      </label>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { ModalType, Rent, Street } from '@/types'
const { buyProperty, sellProperty } = useGame()
const { $t } = useNuxtApp()
const { modal, closeModal } = useModal()

const props = withDefaults(
  defineProps<{ type?: ModalType; rents: any; quantityRent: number | string; purchase: boolean }>(),
  { purchase: false }
)

onMounted(() => {
  for (const [key, { bought }] of Object.entries(props.rents) as [string, Rent][]) {
    if (!disableCheckBox(key)) continue
    tempRent[key] = bought
  }
})

const tempRent: Record<string, boolean> = reactive({
  '3houseOne': false,
  '4houseTwo': false,
  '5houseThree': false,
  '6houseFour': false,
  '7hotel': false,
})

const handleRent = async () => {
  const { path, housePrice } = modal.data as Street
  for (const [key, val] of Object.entries(tempRent)) {
    const isItemBought = props.rents[key].bought
    if (val && !isItemBought) await buyProperty(path, housePrice, tempRent)
    if (!val && isItemBought) await sellProperty(path, housePrice, tempRent)
  }
}

const disableCheckBox = (idx: string) => !(idx.includes('empty') || idx.includes('color'))

const makeInfo = (idx: string): string => {
  if (idx.includes('house')) return 'house'
  if (idx.includes('hotel')) return 'hotel'
  return ''
}

const compareRent = (rent: any) => {
  if (typeof props.quantityRent !== 'string') return props.quantityRent >= rent
  return Number(rent.substring(1)) <= Number(props.quantityRent.substring(1))
}

const makeIcon = (idx: string): string | null => {
  if (idx.includes('empty')) return '🌓'
  if (idx.includes('color')) return '🌕'
  const iconsHouse = ['🏠', '🏡', '🏢']
  if (idx.includes('house')) return iconsHouse[Math.floor(Math.random() * iconsHouse.length)]
  if (idx.includes('hotel')) return '🏩'
  return null
}
watch(
  () => props.purchase,
  (purchase) => {
    if (!purchase) handleRent().then(() => closeModal())
  }
)
</script>
