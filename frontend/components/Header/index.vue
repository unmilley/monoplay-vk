<template>
  <Teleport to="body">
    <LazyModalAgreement
      v-if="isModalAgree.isOpen"
      :msg="isModalAgree.msg"
      :type="isModalAgree.type"
      :is-admin="isAdmin"
      @close="removeModalAgree"
    />
  </Teleport>
  <div class="drawer">
    <input id="drawer" type="checkbox" class="drawer-toggle" v-model="drawer" />
    <div class="drawer-content fixed top-0 z-30">
      <div class="navbar w-screen bg-base-100/50 backdrop-blur-[10px]">
        <div class="navbar-start">
          <div class="flex-none">
            <label for="drawer" class="btn btn-square btn-ghost drawer-button ml-2">
              <Icon name="bx:menu" size="26px" />
            </label>
          </div>
        </div>
        <HeaderTitle />
        <div class="navbar-end" :class="{ invisible: isMain }">
          <p class="flex items-center gap-1"><i class="monocoin"></i>{{ getCurrencyBalance(gamer.money) }}</p>
          <LazyDice :id="gamer.id" is-navbar v-if="gamer.id" />
        </div>
      </div>
    </div>
    <div class="drawer-side z-20">
      <label for="drawer" class="drawer-overlay"></label>
      <ul
        class="pt-20 bg-base-100 text-base-content flex justify-between items-center flex-col flex-wrap p-2 min-w-52 min-h-full"
      >
        <HeaderName :is-main="isMain" @close="drawer = false" />
        <li class="w-full">
          <ul class="menu rounded-box" v-if="!isMain">
            <div v-if="isAdmin">
              <li class="menu-title">Админ</li>
              <HeaderMenuItem
                @click="setModalAgree('Вы уверены, что хотите закрыть эту комнату?', 'delete')"
                class="mt-1 mb-3"
                title="Закрыть комнату"
                icon="bx:lock-alt"
              />
              <HeaderMenuItem
                @click="setModalAgree('Вы уверены, что хотите сбросить эту комнату?', 'reset')"
                title="Сбросить"
                icon="bx:reset"
              />
              <ui-divider />
            </div>
            <HeaderCopyRoom />

            <HeaderMenuItem
              :class="{ 'disabled pointer-events-none': !(isYourDice && !gamer.isBankrupt) }"
              @click="setModalAgree('Вы уверены, что нет другого выхода, кроме как стать банкротом?', 'bankrupt')"
              title="Обанкротиться"
              icon="bx:ghost"
              divider
            />

            <HeaderMenuItem
              @click="setModalAgree('Вы уверены, что хотите покинуть эту комнату?', 'leave')"
              title="Покинуть комнату"
              icon="bx:run"
              divider
            />

            <HeaderMenuItem title="На главную" icon="bx:food-menu" :push-to="NUXT_LINKS.MAIN" divider />

            <HeaderMenuItem title="Помощь" icon="bx:help-circle" :push-to="NUXT_LINKS.HELP" divider />
          </ul>
          <ul class="menu rounded-box" v-else>
            <HeaderMenuItem title="Помощь" icon="bx:help-circle" :push-to="NUXT_LINKS.HELP" />
          </ul>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{ isMain?: boolean }>(), { isMain: false })

const { gamer } = storeToRefs(useGamers())
const { isAdmin } = storeToRefs(useRoom())
const { isYourDice } = storeToRefs(useDice())

const drawer = ref(false)

const isModalAgree = ref({
  isOpen: false,
  msg: '',
  type: <'delete' | 'leave' | 'reset' | 'bankrupt' | ''>'',
})

const setModalAgree = (msg: string, type: 'delete' | 'leave' | 'reset' | 'bankrupt') => {
  isModalAgree.value = { isOpen: true, msg, type }
}
const removeModalAgree = () => {
  isModalAgree.value = { isOpen: false, msg: '', type: '' }
}

const getCurrencyBalance = (money: any): string => {
  if (!money) return '0'
  return money.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
</script>
