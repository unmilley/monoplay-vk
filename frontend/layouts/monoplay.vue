<template>
  <div>
    <!-- <div class="bg-primary w-full h-14"></div> -->
    <LazyModalMain v-if="isModal" />
    <LazyHeader />
    <main class="flex flex-col mb-20 mt-12">
      <slot />
    </main>
    <lazy-rofls-donate-rats :money="money" v-if="isUseRofls" />
    <LazyNavigation />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
const { $toast } = useNuxtApp()

const { room, title } = storeToRefs(useRoom())
const { isUseRofls } = storeToRefs(useUser())

useHead({ title: title.value })

const { gamer } = storeToRefs(useGamers())
const { isModal } = storeToRefs(useModal())

const money = ref(0)

watch(
  () => gamer.value?.money,
  (newM, oldM) => {
    if (
      oldM &&
      newM &&
      oldM < newM /* && */
      // (toasts.toastsLen === 0 || toasts.toasts[toasts.toastsLen - 1].type !== 'success')
    ) {
      money.value = newM - oldM
      // toasts.setToast('info', 'Внимание! 🔮', `Вам зачислено <${money.value}> !`)
      $toast.info(`Вам зачислено <${money.value} M> !`)
    }
  }
)
</script>
