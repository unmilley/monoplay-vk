<template>
  <div v-if="isOwnerYou">
    <li
      :class="{ disabled: checkOn, 'disabled pointer-events-none': !isYourDice }"
      @click="pledged"
      v-if="!modal.data?.isPledged"
    >
      <a>
        Заложить
        <span class="badge badge-sm">{{ pledgedTip }} <i class="monocoin"></i> </span>
      </a>
    </li>
    <li :class="{ disabled: checkOn, 'disabled pointer-events-none': !isYourDice }" @click="redemption" v-else>
      <a>
        Выкупить
        <span class="badge badge-sm">{{ pledgedTip }} <i class="monocoin"></i> </span>
      </a>
    </li>
    <UiDivider class="!my-0 mx-5" />
  </div>
</template>

<script setup lang="ts">
const { isYourDice } = storeToRefs(useDice())
const { pledgedSmth, redemptionSmth } = useGame()
const { modal, closeModal } = useModal()
const { user } = storeToRefs(useUser())
const { owner } = defineProps<{ owner: string }>()

const isOwnerYou = computed(() => owner === 'Вы')

const pledgedTip = computed(() => (modal.data?.isPledged ? modal.data.redemption : modal.data?.pledge))

const pledged = () => {
  if (!modal.path || !modal.data || !modal.type) return

  const path = `${modal.type}/${modal.path}`
  const pledge = modal.data.pledge
  const housePrice = 'housePrice' in modal.data ? modal.data.housePrice : undefined

  pledgedSmth(path, pledge, housePrice)
  closeModal()
}
const redemption = () => {
  if (!modal.path || !modal.data || !modal.type) return

  const path = `${modal.type}/${modal.path}`
  const redemption = modal.data.redemption

  redemptionSmth(path, redemption)
  closeModal()
}

const checkOn = computed(() => !modal.data || modal.data.owner !== user.value?.id)
</script>
