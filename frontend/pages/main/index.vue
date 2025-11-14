<template>
  <section class="mt-4 mx-4 group space-y-3">
    <Teleport to="body">
      <LazyModalAgreement
        v-if="isModalAgree.isOpen"
        :msg="isModalAgree.msg"
        :type="isModalAgree.type"
        :is-admin="isAdmin"
        @close="removeModalAgree"
      />
    </Teleport>
    <ModalCreate :is-open="openModalCreate" @close="openModalCreate = !openModalCreate" />
    <ModalJoin :is-open="openModalJoin" @close="openModalJoin = !openModalJoin" :room="room" />
    <!--  -->
    <draggable
      :list="collapse"
      item-key="id"
      tag="div"
      :animation="300"
      class="flex flex-col gap-4"
      handle=".main-handle"
    >
      <template #item="{ element }">
        <div>
          <main-collapse v-model="element.open" title="Био" v-if="element.title === 'bio'">
            <main-stat-bio :last-name="user?.lastName" :create-at="user?.createAt" :first-name="user?.firstName" />
          </main-collapse>

          <main-collapse v-model="element.open" title="Статистика" v-if="element.title === 'stats'">
            <MainStatEarnings :value="user?.earnings" />
            <MainStatLoss :value="user?.loss" />
          </main-collapse>

          <main-collapse v-model="element.open" title="Комнаты" v-if="element.title === 'room'">
            <main-stat-room :keys="user?.keys">
              <div class="stat-actions flex gap-3" v-if="!isValidRoom">
                <button class="btn btn-md btn-primary font-semibold" @click="openModalCreate = !openModalCreate">
                  Создать
                </button>
                <button class="btn btn-md btn-primary font-semibold" @click="openModalJoin = !openModalJoin">
                  Найти
                </button>
              </div>
              <div class="stat-actions flex flex-col gap-3" v-else-if="isAdmin">
                <button class="btn btn-md btn-primary" @click="$router.push(NUXT_LINKS.GAME)">
                  Присоединиться к "{{ title }}"
                </button>
                <button
                  class="btn btn-md btn-primary"
                  @click="setModalAgree('Вы уверены, что хотите закрыть эту комнату?', 'delete')"
                >
                  Закрыть "{{ title }}"
                </button>
              </div>
              <div class="stat-actions flex gap-3" v-else>
                <button class="btn btn-md btn-primary" @click="$router.push(NUXT_LINKS.GAME)">
                  Присоединиться к "{{ title }}"
                </button>
              </div>
            </main-stat-room>
          </main-collapse>
        </div>
      </template>
    </draggable>
    <!--  -->
  </section>
</template>

<script setup lang="ts">
import { useStorage } from '@vueuse/core'
import { useRouteQuery } from '@vueuse/router'
import draggable from 'vuedraggable'

const { user } = storeToRefs(useUser())
const { isValidRoom, title, isAdmin } = storeToRefs(useRoom())

const openModalCreate = ref(false)
const openModalJoin = ref(false)

const isModalAgree = ref({
  isOpen: false,
  msg: '',
  type: <'delete' | ''>'',
})

const setModalAgree = (msg: string, type: 'delete') => {
  isModalAgree.value = { isOpen: true, msg, type }
}
const removeModalAgree = () => {
  isModalAgree.value = { isOpen: false, msg: '', type: '' }
}

const collapse = useStorage(
  'main-opened',
  /* { bio: { open: true, id: 0 }, stats: { open: true, id: 1 }, room: { open: true, id: 2 } }, */
  [
    { title: 'bio', open: true, id: 0 },
    { title: 'stats', open: true, id: 1 },
    { title: 'room', open: true, id: 2 },
  ],
  localStorage
)

const room = useRouteQuery('room', '', { transform: Number })

onMounted(() => {
  if (room.value && !user.value?.room) {
    openModalJoin.value = true
  }
})
</script>
