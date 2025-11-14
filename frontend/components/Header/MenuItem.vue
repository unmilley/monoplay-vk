<template>
  <ui-divider v-if="divider" />
  <li @click="pushTo ? push(pushTo) : $emit('click')" :class="class">
    <span>{{ title }}<Icon :name="icon" size="18px" /></span>
  </li>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ title: string; icon: string; pushTo?: string; divider?: boolean; class?: any }>(), {
  divider: false,
})

defineEmits(['click'])

const { push } = useRouter()
</script>
