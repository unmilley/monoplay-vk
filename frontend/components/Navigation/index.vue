<template>
  <div class="btm-nav btm-nav-xs h-16 z-10">
    <nuxt-link
      v-for="link in isNavigate"
      :key="link.name"
      :to="link.path"
      class="flex flex-col justify-center items-center gap-1"
      exact-active-class="active"
      active-class="text-primary"
    >
      <Icon :name="link.icon" size="1.25rem" class="text-base-content" />
      <span class="btm-nav-label text-base-content">{{ link.name }}</span>
    </nuxt-link>
  </div>
</template>

<script lang="ts" setup>
const { isMain } = withDefaults(defineProps<{ isMain?: boolean }>(), { isMain: false })
const isNavigate = computed(() => (isMain ? navigateMain : navigate))

const navigate = [
  { path: NUXT_LINKS.GAME, name: 'Профиль', icon: 'bxs:user' },
  { path: NUXT_LINKS.STREET, name: 'Улицы', icon: 'bx:street-view' },
  { path: NUXT_LINKS.RAILROAD, name: 'ЖД', icon: 'bxs:train' },
  { path: NUXT_LINKS.COMPANY, name: 'УК', icon: 'bxs:factory' },
]
const navigateMain = [
  { path: NUXT_LINKS.GAME, name: 'Игра', icon: 'bxs:dashboard' },
  { path: NUXT_LINKS.MAIN, name: 'Главная', icon: 'bx:food-menu' },
  { path: NUXT_LINKS.SETTINGS, name: 'Настройки', icon: 'bx:cog' },
]
</script>
