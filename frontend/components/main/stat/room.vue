<template>
  <div class="stat">
    <div class="stat-title">
      <div class="flex justify-start gap-2 text-wrap">
        <button class="btn btn-ghost btn-outline text-lg no-animation">
          <Icon name="material-symbols:key-vertical" size="1.5rem" /> {{ keys }}
        </button>
        <p class="flex items-center gap-px">
          О ключах читай в Помощи
          <nuxt-link :to="NUXT_LINKS.HELP" class="text-info"><Icon name="bx:info-circle" size="1.7rem" /></nuxt-link>
        </p>
      </div>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ keys?: number }>(), { keys: 0 })
</script>
