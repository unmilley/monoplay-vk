export interface Board {
  chance: Chance
  companies: Company[]
  railroads: Railroad[]
  streets: Streets

  id: number
  title: string
  admin: number
}

interface Base {
  name: string
  owner: number
  price: number
  pledge: number
  redemption: number
  path: string
  isPledged: boolean
}

export interface Railroad extends Base {
  rent: number[]
}
export interface Company extends Base {
  rent: string[]
}

export interface Street extends Base {
  housePrice: number
  rent: Rents
  color: Color
}
export type Streets = {
  [colorStreet in Color]: Street[]
}
export interface Rent {
  bought: boolean
  count: number
}

export type Rents = {
  [x in RentTitle]: Rent
}
export type RentTitle = '1empty' | '2color' | '3houseOne' | '4houseTwo' | '5houseThree' | '6houseFour' | '7hotel'
export type Color = 'brown' | 'lightBlue' | 'pink' | 'orange' | 'red' | 'yellow' | 'green' | 'blue'

export interface Chance {
  earnings: number[]
  loss: Array<LossType>
}
export type LossType = number | Loss
interface Loss {
  house: number
  hotel: number
}
