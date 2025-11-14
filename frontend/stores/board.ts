import type { Board, Color, Company, LossType, Railroad, RentTitle, Rents, Street, Streets } from '@/types'
import { defineStore } from 'pinia'

export const useBoard = defineStore('BoardPinia', () => {
  const chance = ref({ earnings: <LossType[]>[], loss: <LossType[]>[] })
  const streets = ref({} as Streets)
  const railroads = ref([] as Railroad[])
  const companies = ref([] as Company[])

  const setFullBoard = (data: Board) => {
    chance.value = data.chance
    setStreets(data.streets)
    setRailroads(data.railroads)
    setCompanies(data.companies)
  }

  const setStreets = (data: Streets) => {
    streets.value = sortStreetsByColors(data)
  }
  const setRailroads = (data: Railroad[]) => {
    railroads.value = data
  }
  const setCompanies = (data: Company[]) => {
    companies.value = data
  }

  // const tryToModal = () => {
  //   const modal = useModal()
  //   if (!modal.isModal && !modal.modal.path) return

  //   if (modal.modal.type === 'streets') {
  //     const color = modal.modal.path?.split('/')[0] as Color
  //     const newStreet = streets.value[color].find(({ path }) => path === modal.modal.path)
  //     if (!newStreet) return
  //     modal.setModal(newStreet, modal.modal.path as string, 'streets')
  //   } else if (modal.modal.type === 'railroads') {
  //     const newRailroad = railroads.value.find(({ path }) => path === modal.modal.path)
  //     if (!newRailroad) return
  //     const count = getOwnedUnpledgedCount(modal.modal.data?.owner as number, true)
  //     modal.setModal(newRailroad, modal.modal.path as string, 'railroads', count)
  //   } else if (modal.modal.type === 'companies') {
  //     const newCompany = companies.value.find(({ path }) => path === modal.modal.path)
  //     if (!newCompany) return
  //     const count = getOwnedUnpledgedCount(modal.modal.data?.owner as number)
  //     modal.setModal(newCompany, modal.modal.path as string, 'companies', count)
  //   }
  // }

  const getStreetsById = (id: number): Street[] => {
    return Object.values(streets.value).flatMap((color) => color.filter(({ owner }) => owner === id))
  }

  const getRailroadsById = (id: number): Railroad[] => {
    return railroads.value.filter(({ owner }) => owner === id)
  }
  const getCompaniesById = (id: number): Company[] => {
    return companies.value.filter(({ owner }) => owner === id)
  }
  const getOwnedUnpledgedCount = (id: number, isRail: boolean = false): number => {
    if (isRail) return railroads.value.filter((i) => i.owner === id && !i.isPledged).length
    return companies.value.filter((i) => i.owner === id && !i.isPledged).length
  }
  const getForRenovation = (id: number) => {
    const renovation = { house: 0, hotel: 0 }
    const streets = getStreetsById(id)
    for (const { rent: rents } of streets) {
      for (const rent in rents) {
        if (isRentBought(rent, 'house', rents)) renovation.house += 1
        if (isRentBought(rent, 'hotel', rents)) renovation.hotel += 1
      }
    }
    return { ...renovation }
  }

  const isRentBought = (rent: string, type: 'hotel' | 'house', rents: Rents) => {
    return rent.includes(type) && rents[rent as RentTitle].bought
  }

  const sortStreetsByColors = (streets: Streets) => {
    const colors: Color[] = ['brown', 'lightBlue', 'pink', 'orange', 'red', 'yellow', 'green', 'blue']
    const sortedStreets: Streets = {
      brown: [],
      lightBlue: [],
      pink: [],
      orange: [],
      red: [],
      yellow: [],
      green: [],
      blue: [],
    }

    colors.forEach((color) => {
      sortedStreets[color] = streets[color] || []
    })

    return sortedStreets
  }

  const clearBoard = () => {
    chance.value = { earnings: [], loss: [] }
    streets.value = {} as Streets
    railroads.value = []
    companies.value = []
  }

  return {
    chance,
    streets,
    railroads,
    companies,
    clearBoard,
    setStreets,
    setFullBoard,
    setCompanies,
    setRailroads,
    getStreetsById,
    getForRenovation,
    getRailroadsById,
    getCompaniesById,
    getOwnedUnpledgedCount,
  }
})
