<template>
  <div>
    <ul class="steps steps-vertical mt-2">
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
  </div>
</template>

<script setup lang="ts">
import type { ModalType } from '@/types'

const { quantityRent } = defineProps<{ type?: ModalType; rents: any; quantityRent: number | string }>()

const compareRent = (rent: any) => {
  if (typeof quantityRent !== 'string') return quantityRent >= rent
  return Number(rent.substring(1)) <= Number(quantityRent.substring(1))
}

const makeIcon = (idx: string): string | null => {
  if (idx.includes('empty')) return '🌓'
  if (idx.includes('color')) return '🌕'
  const iconsHouse = ['🏠', '🏡', '🏢']
  if (idx.includes('house')) return iconsHouse[Math.floor(Math.random() * iconsHouse.length)]
  if (idx.includes('hotel')) return '🏩'
  return null
}
</script>
