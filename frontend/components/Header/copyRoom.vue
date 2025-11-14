<template>
  <li @click.stop.prevent="shareRoom">
    <div>
      <div :class="{ 'tooltip tooltip-top tooltip-open': copied }" data-tip="Скопировано! 🎉">
        <span class="relative">
          <input type="text" class="input input-bordered" readonly :value="room" :size="sizeRoom" />
          <Icon name="bx:share-alt" class="text-lg absolute top-1/2 -translate-y-1/2 right-3" />
        </span>
      </div>
    </div>
  </li>
  <HeaderMenuItem @click="shareRoom" title="Поделиться" icon="bx:share-alt" />
  <HeaderMenuItem @click="copyRoom" title="Скопировать" icon="bx:copy-alt" />
</template>

<script setup lang="ts">
import bridge from '@vkontakte/vk-bridge'

const { room } = storeToRefs(useRoom())

const { copy, copied } = useClipboard()

const sizeRoom = computed(() => (room.value ? room.value.toString().length + 1 : 15))

const copyRoom = () => {
  copy(`Monoplay: ${room.value}`)
}

const shareRoom = async () => {
  bridge.send('VKWebAppShare', {
    link: `https://vk.com/app51825458#/room=${room.value}`,
  })
}
</script>
