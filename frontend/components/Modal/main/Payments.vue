<template>
  <div v-if="isOwnerNotYou">
    <div v-if="isCompany">
      <li class="menu-title text-base-content/75">
        <span class="flex justify-between items-center gap-1">
          Заплатить ренту
          <span class="badge badge-sm badge-warning font-semibold">{{ rent }} <i class="monocoin"></i> </span>
        </span>
      </li>
      <ul>
        <li>
          <span class="flex justify-center items-center">
            <input
              type="number"
              class="input input-xs input-bordered no-spinner w-full"
              :placeholder="Placeholder('Сумма кубиков')"
              :disabled="!isYourDice"
              v-model.number.trim="sumDice"
              @keyup.enter="pay"
            />
          </span>
        </li>
        <li class="pb-2">
          <span class="btn btn-xs mx-4 h-8" :class="{ 'btn-disabled': !sumDice || sumDice <= 0 }" @click="pay">
            Заплатить {{ toPay }}
            <i class="monocoin"></i>
          </span>
        </li>
      </ul>
    </div>
    <div v-else>
      <li :class="{ 'disabled pointer-events-none': !isYourDice }" @click="pay">
        <a>
          Заплатить ренту
          <span class="badge badge-sm badge-warning font-semibold">{{ rent }} <i class="monocoin"></i> </span>
        </a>
      </li>
    </div>
    <UiDivider class="!my-0 mx-5" />
  </div>
</template>

<script setup lang="ts">
const { isYourDice } = storeToRefs(useDice())
const { Placeholder } = useRofl()

const emit = defineEmits<{ pay: [cost: number] }>()
const { owner, rent } = defineProps<{ rent: number | string; owner: string }>()

const isCompany = computed(() => typeof rent === 'string')

const sumDice = ref<number>()
const toPay = computed(() => {
  if (sumDice.value && typeof rent === 'string') return sumDice.value * +rent.substring(1)
  return ''
})

const pay = () => {
  if (isCompany.value && toPay.value && toPay.value >= 0) emit('pay', toPay.value)
  else if (!isCompany.value) emit('pay', rent as number)
  sumDice.value = undefined
}

const isOwnerNotYou = computed(() => !['Вы', 'отсутствует'].includes(owner))
</script>
