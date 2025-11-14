<template>
  <div class="collapse collapse-plus bg-base-200/80">
    <input type="checkbox" v-model="model" />
    <div class="collapse-title border-b border-base-content/10">
      <div class="stat-title text-base-content flex items-center">
        <span class="main-handle relative z-10 -mt-px">
          <Icon name="material-symbols:drag-indicator" size="1.25rem" />
        </span>
        {{ title }}
      </div>
    </div>
    <div class="collapse-content px-0 !pb-0">
      <div class="stats stats-vertical bg-inherit w-full">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const model = defineModel()
defineProps<{ title: string }>()
</script>
