<template>
  <div v-if="isOwnerNotYou">
    <li>
      <span class="menu-dropdown-toggle" :class="{ 'menu-dropdown-show': isRedeem }" @click="toggleRedeem()">
        Выкупить
      </span>
      <ul class="menu-dropdown" :class="{ 'menu-dropdown-show ': isRedeem }">
        <li>
          <span>
            <input
              ref="redeemInput"
              type="number"
              class="input input-xs input-bordered"
              :placeholder="Placeholder('За сколько?')"
              v-model.number.trim="redeem"
              @keyup.enter="createOrder"
            />
          </span>
        </li>
        <li class="pb-2">
          <span class="btn btn-xs mx-4 h-8" :class="{ 'btn-disabled': redeem! < 0 }" @click="createOrder">
            Отправить
            <Icon name="bxs:paper-plane" size="0.95rem" />
          </span>
        </li>
      </ul>
    </li>
  </div>
</template>

<script setup lang="ts">
import type { Confirm } from '~/types'

const { Placeholder } = useRofl()
const { modal, closeModal } = useModal()
const { checkBalance } = useGame()
const { getGamerById } = useGamers()
const { user } = storeToRefs(useUser())
const { setTemp } = useConfirm()
const { sendConfirm } = useConfirmation()

const { owner } = defineProps<{ owner: string }>()

const isOwnerNotYou = computed(() => !['Вы', 'отсутствует'].includes(owner))

const isRedeem = ref(false)
const redeem = ref<number>()
const redeemInput = ref<HTMLInputElement>()

const toggleRedeem = () => {
  isRedeem.value = !isRedeem.value
  if (isRedeem.value) nextTick(() => redeemInput.value?.focus())
  else nextTick(() => redeemInput.value?.blur())
}

const createOrder = async () => {
  if (!modal.data) return
  if (!redeem.value) redeem.value = 0
  if (+redeem.value < 0) {
    redeem.value = undefined
    return
  }
  if (!checkBalance(+redeem.value) || !user.value) {
    redeem.value = undefined
    return
  }

  const gamer = getGamerById(modal.data.owner)
  const orderBy: Confirm = {
    userId: user.value.id,
    name: user.value.firstName,
    giving: redeem.value.toString(),
    names: [],
    paths: [],
  }
  const orderFor: Confirm = { userId: gamer.id, name: gamer.name, names: [], paths: [] }

  orderFor.names.push(modal.data.name)
  orderFor.paths.push(`${modal.type}/${modal.path}`)

  setTemp({ orderBy, orderFor, checked: false, id: Math.floor(Number(new Date()) * Math.random()) })
  await sendConfirm()
  useNuxtApp().$toast.success(`${gamer.name} вскоре получит уведомление с Вашим предложением!`)
  closeModal()
}
</script>

<style scoped>
.menu :where(li > .menu-dropdown:not(.menu-dropdown-show)) {
  visibility: hidden;
  display: block;
  height: 0;
}
</style>
