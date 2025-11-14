<template>
  <div
    v-if="user"
    class="tooltip tooltip-bottom z-10"
    :class="{
      'tooltip-info': modal.type === 'streets',
      'tooltip-open ': modal.data?.owner !== user.id,
      'tooltip-warning ': modal.type === 'railroads',
      'tooltip-success ': modal.type === 'companies',
    }"
    :data-tip="modal.data?.price"
  >
    <button
      class="btn btn-sm join-item"
      :class="{
        'btn-info': modal.type === 'streets',
        'btn-disabled ': modal.data?.owner === user.id,
        'btn-warning': modal.type === 'railroads',
        'btn-success': modal.type === 'companies',
        'btn-disabled pointer-events-none': !isYourDice,
      }"
      @click="buyIt(modal.data?.price)"
    >
      Купить
    </button>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
const { isYourDice } = storeToRefs(useDice())
const { buySmth } = useGame()
const { user } = storeToRefs(useUser())
const { modal, closeModal } = useModal()

const buyIt = (cost?: number) => {
  if (!modal.path || !cost || !modal.type) return
  buySmth(`${modal.type}/${modal.path}`, cost)
  closeModal()
}
</script>

<style scoped></style>
