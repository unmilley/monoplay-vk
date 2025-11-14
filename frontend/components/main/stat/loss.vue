<template>
  <div class="stat relative" v-if="value" @click.prevent="isFull = !isFull">
    <div class="stat-figure text-error">
      <i class="monocoin text-4xl"></i>
    </div>
    <div class="stat-title text-base-content">Потрачено</div>
    <div class="stat-value text-error">{{ currency }}</div>
    <!-- <div class="stat-desc">21% more than last month</div> -->

    <div class="absolute top-1 right-1 opacity-40" v-if="value >= 1000">
      <Icon name="carbon:touch-1" size="1.25rem" />
    </div>
  </div>
</template>

<script setup lang="ts">
const { value } = withDefaults(defineProps<{ value?: number }>(), { value: 0 })

const isFull = ref(false)
const currency = computed(() => (isFull.value ? getCurrencyBalance(value) : useCurrency(value)))

const getCurrencyBalance = (money: any): string => {
  if (!money) return '0'
  return money.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}
</script>
