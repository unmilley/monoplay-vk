<template>
  <div class="stat">
    <div class="stat-figure text-secondary">
      <div class="avatar" :class="[isConnect ? 'online' : 'offline']">
        <div class="w-16 rounded-full">
          <nuxt-img :src="avatar" alt="you" />
        </div>
      </div>
    </div>
    <div class="stat-title text-wrap">
      ФИО: <span class="text-base-content">{{ lastName }} {{ firstName }}</span>
    </div>
    <div class="stat-title">Статус: <span class="text-base-content">Монополист</span></div>
    <div class="stat-title">
      В игре с <span class="text-base-content"><UiDate :date="createAt" format="DD.MM.YYYY" /></span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ lastName?: string; firstName?: string; createAt?: string }>()

const { avatar } = storeToRefs(useUser())
const { isConnect } = storeToRefs(useSocket())
</script>
