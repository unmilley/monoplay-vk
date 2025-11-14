<template>
  <div v-if="isNoOwner">
    <li>
      <span class="menu-dropdown-toggle" :class="{ 'menu-dropdown-show': isAuction }" @click="isAuction = !isAuction">
        Купить
      </span>
      <ul class="menu-dropdown" :class="{ 'menu-dropdown-show ': isAuction }">
        <li>
          <a @click.prevent="buy(modal.data?.price)">
            Обычная цена
            <span class="badge badge-sm font-semibold" :class="badgeColor"
              >{{ modal.data?.price }} <i class="monocoin"></i>
            </span>
          </a>
        </li>
        <UiDivider class="!my-0 mr-5" />
        <li class="menu-title">Предложенная цена</li>
        <li @click="auctionInput?.focus()">
          <span>
            <input
              ref="auctionInput"
              type="number"
              class="input input-xs input-bordered no-spinner"
              :placeholder="Placeholder('За сколько?')"
              v-model.number.trim="auction"
              @keyup.enter="buy(auction)"
            />
          </span>
        </li>
        <li class="pb-2">
          <span class="btn btn-xs mx-4 h-8" :class="{ 'btn-disabled': auction! < 0 }" @click="buy(auction)">
            Заплатить {{ auction }}
            <i class="monocoin"></i>
          </span>
        </li>
      </ul>
    </li>
  </div>
</template>

<script setup lang="ts">
const { Placeholder } = useRofl()
const { modal, closeModal } = useModal()
const { buySmth } = useGame()

const { owner } = defineProps<{ owner: string }>()

const isNoOwner = computed(() => owner === 'отсутствует')

const isAuction = ref(false)
const auction = ref<number>()
const auctionInput = ref<HTMLInputElement>()

const badgeColor = computed(() => {
  const types = { streets: 'badge-info', railroads: 'badge-warning', companies: 'badge-success' }
  return types[modal.type!]
})

const buy = (cost?: number) => {
  if (!modal.path || !cost || cost < 0 || !modal.type) return
  buySmth(`${modal.type}/${modal.path}`, cost)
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
