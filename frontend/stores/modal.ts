import type { Company, Modal, ModalType, Railroad, Street } from '@/types'
import { defineStore } from 'pinia'

export const useModal = defineStore('ModalPinia', () => {
  const modal = ref(<Modal>{})

  const isModal = computed(() => !!(modal.value.data && modal.value.path && modal.value.type))

  const setModal = (data: Street | Railroad | Company, path: string, type: ModalType, count?: number) => {
    modal.value = { data, path, type, count }
  }

  const closeModal = () => {
    modal.value = {}
  }

  return {
    modal,
    isModal,
    setModal,
    closeModal,
  }
})
