import type { Board } from './board'
import type { ConfirmState } from './confirmation'
import type { Gamer } from './gamer'
import type { User } from './user'

export interface InitUserDto {
  firstName: string
  lastName: string
  id: number
}

export interface UpdateUserResponse {
  data: User
  error: Error
}

export interface CreateRoom {
  board: Board
  gamers: Gamer[]
  dice: number[]

  confirmation: ConfirmState[]
}
