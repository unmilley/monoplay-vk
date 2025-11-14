<template>
  <Teleport to="body">
    <LazyModalConfirmation :gamer="gamer" @close="getExchange" v-if="actions.exchange" />
  </Teleport>
  <div
    class="stat relative border-opacity-50"
    :class="{ 'pointer-events-none bg-neutral text-base-content': gamer.isBankrupt }"
  >
    <div>
      <div class="stat-title font-medium" :class="{ 'text-primary-content': !gamer.isBankrupt }">
        {{ gamer.name }}
      </div>
      <div class="stat-value text-primary-content" @click="getPay" v-if="!gamer.isBankrupt">
        <i class="monocoin-fw"></i>{{ balance }}
      </div>
      <div class="stat-value" v-else><i class="monocoin-fw"></i>💸</div>
      <div class="stat-actions space-x-2">
        <button
          type="button"
          class="btn btn-sm uppercase"
          :class="{ 'btn-disabled': gamer.isBankrupt }"
          @click="getTransaction"
        >
          Перевести
        </button>
        <button
          type="button"
          class="btn btn-sm uppercase btn-warning"
          :class="{ 'btn-disabled': gamer.isBankrupt }"
          @click="getExchange"
        >
          Обмен
        </button>
      </div>
      <!--  -->
      <div
        class="grid transition-all duration-500 mt-2"
        :class="actions.transaction ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      >
        <div class="join overflow-hidden">
          <input
            type="number"
            min="0"
            pattern="\d+"
            class="input input-bordered w-28 join-item no-spinner text-base-content px-2"
            v-model="deposit"
            @keypress.enter="depositHandler"
            :placeholder="Placeholder('Сколько?')"
          />
          <button type="button" class="btn join-item" @click.prevent="depositHandler">
            <i class="bx bxs-paper-plane bx-sm"></i>
          </button>
        </div>
      </div>
      <LazyGamerDataStat :gamer="gamer" :action="actions.pay" :id="id" />
    </div>
    <lazy-dice :id="id" />
    <div class="absolute top-2 right-2 opacity-60">
      <Icon name="carbon:touch-1" size="1.25rem" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Gamer } from '@/types'

const props = defineProps<{ gamer: Gamer; id: number; balance: string }>()
const emit = defineEmits<(event: 'deposit', money: number, id: number, deposit: number) => void>()

const { Placeholder } = useRofl()
const actions = reactive({
  transaction: false,
  pay: false,
  exchange: false,
})

const getTransaction = () => {
  actions.pay = false
  actions.transaction = !actions.transaction
}
const getPay = () => {
  actions.transaction = false
  actions.pay = !actions.pay
}

const getExchange = () => {
  actions.exchange = !actions.exchange
}

const deposit = ref(<string>'')

const depositHandler = () => {
  if (isNaN(Number(deposit.value))) return
  if (Number(deposit.value) > 0) emit('deposit', props.gamer.money, props.id, Number(deposit.value))
  deposit.value = ''
}
</script>
