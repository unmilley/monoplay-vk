<template>
  <div class="chat" :class="direction === 'left' ? 'chat-start' : 'chat-end'">
    <div class="chat-image avatar" v-if="path">
      <div class="w-10">
        <NuxtImg :src="path" :alt="alt" class="mask mask-squircle" placeholder="/images/favicon.svg" loading="lazy" />
      </div>
    </div>
    <div class="chat-bubble" :class="chatBackground">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
type ChatBg = 'info' | 'warning' | 'error'
const { chatBg } = defineProps<{ path: string; alt?: string; direction: 'left' | 'right'; chatBg?: ChatBg }>()

const chatBackground = computed(() => {
  switch (chatBg) {
    case 'info':
      return 'chat-bubble-info'
    case 'warning':
      return 'chat-bubble-warning'
    case 'error':
      return 'chat-bubble-error'
    default:
      return ''
  }
})
</script>

<style scoped>
.chat-end .chat-bubble:before {
  inset-inline-start: 98.9%;
}
.chat-start .chat-bubble:before {
  inset-inline-start: -0.649rem;
}
</style>
