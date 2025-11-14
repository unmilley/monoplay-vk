<template>
  <label class="form-control">
    <div class="label">
      <span class="label-text">
        В случае изменения публичных данный, вам необходимо синхронизировать их с базой данных игрока
      </span>
    </div>
    <button type="button" class="btn w-full btn-warning" @click="synchronizeHandler" :disabled="!isReadySynchronize">
      Синхронизировать
    </button>

    <div class="label">
      <span class="label-text-alt">Ваше имя, фамилия и аватар будут перенесены в базу данных</span>
    </div>
  </label>
</template>

<script lang="ts" setup>
import { useStorage } from '@vueuse/core'

const { $toast } = useNuxtApp()

// const { setToast } = useToast()
const { synchronizeUser } = useDatabase()
const { user } = storeToRefs(useUser())

const repeatSynchronize = useStorage('repeatSynchronize', 0, localStorage)

const isReadySynchronize = ref(false)

onMounted(() => {
  if (repeatSynchronize.value <= +new Date()) isReadySynchronize.value = true
})

const synchronizeHandler = async () => {
  // const res = await synchronizeUser(user.value)

  // console.log('res: ', res)
  $toast.success('Отлично')
}
</script>
