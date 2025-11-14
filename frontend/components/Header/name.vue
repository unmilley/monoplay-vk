<template>
  <li class="mx-auto font-medium">
    <div class="indicator" v-if="!isMain">
      <span class="indicator-item badge badge-primary">{{ confirmsCount }}</span>
      <button class="btn btn-ghost px-2" @click="toConfirmation">
        {{ user?.firstName }}
      </button>
    </div>
    <button class="btn btn-ghost px-2" v-else>
      {{ user?.firstName }}
    </button>
  </li>
</template>

<script setup lang="ts">
defineProps<{ isMain: boolean }>()
const emit = defineEmits(['close'])
const { confirmsCount } = storeToRefs(useConfirm())
const { user } = storeToRefs(useUser())

const toConfirmation = () => {
  emit('close')
  useRouter().push(NUXT_LINKS.CONFIRM)
}
</script>
