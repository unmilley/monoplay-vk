export interface UserPinia {
  user: User | null
  uid: number
  authStatus: authStatus
  errorForm: userForm
}

export interface User {
  firstName: string
  lastName: string
  createAt: string
  earnings: number
  loss: number
  keys: number
  id: number
  room: number | null
  useRofls: boolean
}

export type userForm = Record<'name' | 'email' | 'password', string>
export type authStatus = 'authenticated' | 'unauthenticated' | 'loading'
