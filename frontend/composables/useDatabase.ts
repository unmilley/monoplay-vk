import type { InitUserDto, User } from '@/types'
import bridge from '@vkontakte/vk-bridge'
import { useMonoFetch } from './useMonoFetch'

export const useDatabase = () => {
  const { setUser } = useUser()
  const { initRoom } = useGame()

  const initUser = async (body: InitUserDto) => {
    const { data } = await useMonoFetch<User>(`/user/init`, { method: 'POST', body })
    if (data.value) {
      setUser(data.value)
      if (data.value.room) {
        await initRoom()
        await useListener().initListener()
      }
    }
    return true
  }

  const synchronizeUser = async () => {
    // if (!user.value) return false
    // const { id, lastName, firstName } = user.value
    const { id, last_name: lastName, first_name: firstName } = await bridge.send('VKWebAppGetUserInfo')
    const body: InitUserDto = { id, firstName, lastName }
    const { data } = await useMonoFetch<User>(`/user/init`, { method: 'POST', body })
    if (data.value) {
      setUser(data.value)
      return true
    }
    return false
  }
  const toggleRofls = async (user: User, rofl: boolean) => {
    const { data } = await useMonoFetch<User>(`/user/update`, {
      method: 'PATCH',
      body: { id: +user.id, useRofls: rofl },
    })
    if (data.value) {
      setUser(data.value)
      return true
    }
    return false
  }

  return { initUser, synchronizeUser, toggleRofls }
}
