import type { Company, Railroad, Street } from './board'

export interface Modal {
  data?: Street | Railroad | Company
  path?: string
  type?: ModalType
  count?: number
}
export type ModalType = 'railroads' | 'companies' | 'streets'
