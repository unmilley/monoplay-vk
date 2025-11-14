<template>
  <div class="stat relative" v-if="value" @click.prevent="isFull = !isFull">
    <div class="stat-figure text-success">
      <i class="monocoin text-4xl"></i>
    </div>
    <div class="stat-title text-base-content">Заработано</div>
    <div class="stat-value text-success">{{ currency }}</div>
    <div class="stat-desc">{{ desc }}</div>

    <div class="absolute top-1 right-1 opacity-40" v-if="value >= 1000">
      <Icon name="carbon:touch-1" size="1.25rem" />
    </div>
  </div>
</template>

<script setup lang="ts">
const { value } = withDefaults(defineProps<{ value?: number }>(), { value: 0 })

const isFull = ref(false)
const currency = computed(() => (isFull.value ? getCurrencyBalance(value) : useCurrency(value)))

const getCity = () => {
  const cities: Record<string, string> = {
    Сургут: 'И Сургут не сразу строился',
    Москва: 'И Москва не сразу строилась',
    'Санкт-Петербург': 'И Санкт-Петербург не сразу строился',
    Краснодар: 'И Краснодар не сразу строился',
    Ростов: 'И Ростов не сразу строился',
  }
  const citiesKeys = Object.keys(cities)
  return cities[citiesKeys[Math.floor(Math.random() * citiesKeys.length)]]
}

const desc = value >= 1e6 ? 'Не плохо миллионер, не плохо' : getCity()

const getCurrencyBalance = (money: any): string => {
  if (!money) return '0'
  return money.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}
</script>
