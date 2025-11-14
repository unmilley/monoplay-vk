<template>
  <time>{{ formatted }}</time>
</template>

<script setup lang="ts">
import { useDateFormat } from '@vueuse/core'
const { date, format } = withDefaults(defineProps<{ date?: string | Date; format?: string }>(), {
  date: Date(),
  format: 'YYYY-MM-DD HH:mm:ss',
})

const formatted = useDateFormat(date, format)
</script>
