<template>
  <section class="min-h-screen">
    <form class="form-control w-10/12 mt-4 mx-auto space-y-4" @submit.prevent="submitHandler">
      <!-- <SettingsSync /> -->
      <div class="form-control">
        <label class="label cursor-pointer">
          <span class="label-text">Включить пасхалки</span>
          <input type="checkbox" v-model="form.useRofls" class="checkbox checkbox-warning" />
        </label>
      </div>
    </form>

    <SettingsColor />
  </section>
</template>

<script lang="ts" setup>
useHead({ title: 'Настройки' })

const { toggleRofls } = useDatabase()
const { user } = storeToRefs(useUser())
const form = reactive({
  useRofls: user.value?.useRofls ?? false,
})

watchDebounced(
  () => form.useRofls,
  async (rofls) => {
    await toggleRoflsHandler(rofls)
  },
  { debounce: 200, maxWait: 1000 }
)

const toggleRoflsHandler = async (rofl: boolean) => {
  if (!user.value) return
  const res = await toggleRofls(user.value, rofl)
}

const submitHandler = async () => {
  alert('qwe')
  // const data = await changeUserData({ ...form })
  // if (data && user.value) {
  //   user.value.name = form.name
  //   user.value.useRofls = form.useRofls
  //   setToast('success', 'Успех 🌟', `Сохранение прошло успешно!`)
  // } else setToast('error', 'Упсс... 😕', `Не удалось сохранить данные!`)
}
</script>
