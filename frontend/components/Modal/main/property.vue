<template>
  <div v-if="isOwnerYou && isRentForStreet">
    <li :class="{ 'disabled pointer-events-none': !getTypeRent.buy && !getTypeRent.sell }">
      <span
        class="menu-dropdown-toggle"
        :class="{ 'menu-dropdown-show': isProperty }"
        @click="isProperty = !isProperty"
      >
        Недвижимость
      </span>
      <ul class="menu-dropdown space-y-3" :class="{ 'menu-dropdown-show py-2': isProperty }">
        <li v-if="getTypeRent.buy" @click.prevent="buy">
          <span class="btn btn-sm btn-success btn-outline !text-opacity-80 mx-4">
            Купить {{ getTypeRent.buy }}
            <span class="badge badge-sm badge-success font-semibold">{{ getPrice }} <i class="monocoin"></i> </span>
          </span>
        </li>
        <li v-if="getTypeRent.sell" @click.prevent="sell">
          <span class="btn btn-sm btn-error btn-outline !text-opacity-80 mx-4">
            Продать {{ getTypeRent.sell }}
            <span class="badge badge-sm badge-error font-semibold">{{ getPrice / 2 }} <i class="monocoin"></i> </span>
          </span>
        </li>
      </ul>
    </li>
  </div>
</template>

<script setup lang="ts">
import type { RentTitle, Rents, Street } from '@/types'
const { owner, rents } = defineProps<{ owner: string; rents?: string[] | number[] | Rents }>()

const { modal } = useModal()
const emit = defineEmits<{ 'change:rent': [key: RentTitle, value: boolean] }>()

const { checkBalance, buyProperty, sellProperty } = useGame()

const isOwnerYou = computed(() => owner === 'Вы')
const isRentForStreet = computed(() => rents && !Array.isArray(rents))

const isProperty = ref(false)

const getPrice = computed(() => (modal.data && 'housePrice' in modal.data ? modal.data.housePrice : 0))

const getTypeRent = computed(() => {
  for (const [key, { bought }] of Object.entries(rents as Rents)) {
    if (bought) continue

    const buy = key.includes('house') ? 'Дом' : key.includes('hotel') ? 'Отель' : null
    return { buy, sell: buy === 'Отель' ? 'Дом' : key === '3houseOne' || key === '2color' ? null : 'Дом' }
  }

  return { buy: null, sell: 'Отель' }
})

const buy = () => {
  const key = Object.entries(rents as Rents).find(([_, { bought }]) => !bought)?.[0] ?? undefined
  const { path, housePrice } = modal.data as Street
  if (!checkBalance(housePrice) || !key) return

  buyProperty(`${path}/rent/${key}`, housePrice)
  emit('change:rent', key as RentTitle, true)
}
const sell = () => {
  const key = Object.entries(rents as Rents).findLast(([_, { bought }]) => bought)?.[0] ?? undefined
  if (!key) return
  const { path, housePrice } = modal.data as Street

  sellProperty(`${path}/rent/${key}`, housePrice / 2)
  emit('change:rent', key as RentTitle, false)
}
</script>

<style scoped>
.menu :where(li > .menu-dropdown:not(.menu-dropdown-show)) {
  visibility: hidden;
  display: block;
  height: 0;
}
</style>
