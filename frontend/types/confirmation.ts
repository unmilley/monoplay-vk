import type { Company, Railroad, Street } from './board'

export interface PropertyConfirmation {
  userId: number
  name: string
  giving: string
  streets: Street[]
  railroads: Railroad[]
  companies: Company[]
}

export interface ConfirmState {
  orderBy: Confirm
  orderFor: Confirm
  checked: boolean
  id: number
  boardId: number
}

export interface Confirm {
  userId: number
  name: string
  giving?: string
  names: string[]
  paths: string[]
}
