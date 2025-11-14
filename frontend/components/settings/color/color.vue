<template>
  <div>
    <SettingsColorTemplate>
      <div class="card-body">
        <div v-for="color in monoColors" class="w-full flex justify-around items-center">
          <div
            class="w-10 h-10 rounded-[20%] cursor-pointer"
            :class="{ 'ring ring-primary ring-offset-base-100 ring-offset-2': colors.primary === color }"
            :style="`background-color: ${color}`"
          ></div>
          <button class="btn" type="button" :style="styleColor(color)" @click="changeColors($event, color)">
            Применить
          </button>
        </div>
        <div class="divider">Выбрать свой</div>
        <div class="w-full flex justify-around items-center">
          <client-only>
            <div
              class="relative flex rounded-[20%]"
              :class="{ 'ring ring-primary ring-offset-base-100 ring-offset-2': colors.primary === userColor }"
            >
              <color-input
                v-model="userColor"
                position="bottom"
                disable-alpha
                format="hex string"
                data-gradient
                @click.stop=""
              />
            </div>
          </client-only>
          <button class="btn" type="button" :style="generateMyColor" @click="changeColors($event)">Применить</button>
        </div>
      </div>
    </SettingsColorTemplate>
  </div>
</template>

<script setup lang="ts">
// TODO: fix animation when close dropdown
import ColorInput from 'vue-color-input'

const { generateColors } = useCulori()
const { setPrimaryColor } = useVk()
const userColor = ref('#ffffff')
const { colors } = storeToRefs(useUser())

onMounted(() => {
  if (!monoColors.includes(colors.value.primary)) {
    userColor.value = colors.value.primary
  }
})

const styleColor = (color: string) => {
  const [primary, text] = generateColors(color)
  return `background-color: oklch(${primary}); color: oklch(${text})`
}

const generateMyColor = computed(() => styleColor(userColor.value))

const monoColors = ['#ef233c', '#6900c6', '#b57edc', '#fc5e03']

const changeColors = (ev: Event, value?: string) => {
  const { pointerId } = ev as PointerEvent
  if (pointerId === -1) return
  const primary = value ?? userColor.value
  setPrimaryColor(primary)
}
</script>
