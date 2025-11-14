import type { User } from '@/types'
import { defineStore } from 'pinia'

export const useUser = defineStore('UserPinia', () => {
  const user = ref<User | null>(null)
  const avatar = ref('')
  const colors = ref({ primary: '#ef233c' })

  const isAuth = computed(() => Boolean(user.value))

  const isUseRofls = computed(() => (user.value ? user.value.useRofls : false))

  const setAvatar = (url: string) => {
    avatar.value = url
  }

  const setUser = (_user: User) => {
    user.value = _user
  }

  const removeUser = () => {
    user.value = null
  }

  return { user, avatar, colors, isAuth, isUseRofls, setUser, removeUser, setAvatar }
})
