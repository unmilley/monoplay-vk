<template>
  <input type="checkbox" aria-label="modalAgreement" checked class="modal-toggle" />
  <div class="modal">
    <div class="modal-box max-w-xs space-y-4">
      <h3 class="text-lg font-bold">Подтверждение</h3>

      <p>{{ msg }}</p>

      <button class="join-item btn btn-primary btn-outline w-full" @click="successModalAgree">Подтверждаю</button>
    </div>
    <div class="modal-backdrop backdrop-blur-[2px]" @click="$emit('close')"></div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  isAdmin: boolean
  msg: string
  type: 'delete' | 'leave' | 'reset' | 'bankrupt' | ''
}>()
const emit = defineEmits(['close'])

const { resetBoard, leaveFromRoom, deleteRoom, onBankrupt } = useGame()
const { gamer } = storeToRefs(useGamers())

const successModalAgree = async () => {
  if (props.type === 'delete') deleteRoom(gamer.value.boardId)
  else if (props.type === 'leave') leaveFromRoom(props.isAdmin)
  else if (props.type === 'reset') resetBoard(gamer.value.boardId)
  else if (props.type === 'bankrupt') onBankrupt(gamer.value.boardId)
  emit('close')
}
</script>
