import type { CreateRoom, EDITION, LossType } from '@/types'

export const useGame = () => {
  const { $toast } = useNuxtApp()

  const { user } = storeToRefs(useUser())
  const { gamer } = storeToRefs(useGamers())
  const { users: diceUsers } = storeToRefs(useDice())
  const { room, isValidRoom } = storeToRefs(useRoom())
  const { socket } = storeToRefs(useSocket())

  const { setGamers, clearGamers, getGamerById } = useGamers()
  const { clearDice } = useDice()
  const { setFullBoard, getForRenovation, clearBoard } = useBoard()
  const { setFullRoom, deleteRoom: deleteRoomFromState } = useRoom()
  const { clearConfirm, setConfirmation } = useConfirm()

  const initRoom = async () => {
    if (!user.value) return
    const _data: string = await socket.value?.emitWithAck('initRoom', user.value.room)

    if (typeof _data !== 'string') return
    const data: CreateRoom = JSON.parse(_data)

    if (!data) return
    const { board, gamers, confirmation } = data
    console.log('data: ', data)

    setFullRoom(board.id, board.admin, board.title)
    diceUsers.value = data.dice

    if (confirmation) setConfirmation(confirmation)
    setGamers(gamers)
    setFullBoard(board)
    await useListener().initListener()
  }

  const initRoomEmit = async (_data: string) => {
    if (typeof _data !== 'string') return
    const data: CreateRoom = JSON.parse(_data)

    if (!data) return
    const { board, gamers, confirmation } = data

    setFullRoom(board.id, board.admin, board.title)
    diceUsers.value = data.dice

    if (confirmation) setConfirmation(confirmation)
    setGamers(gamers)
    setFullBoard(board)
  }

  const createRoom = async (title: string, edition: EDITION) => {
    if (!user.value) return false

    const _data: string = await socket.value?.emitWithAck('createRoom', { title, edition })
    if (typeof _data !== 'string') return false
    const { board, gamers }: CreateRoom = JSON.parse(_data)

    setFullRoom(board.id, board.admin, board.title)

    setGamers(gamers)
    setFullBoard(board)
    await useListener().initListener()
    return true
  }

  const loadRoom = async (room: number) => {
    if (!user.value) return false

    const _data: string = await socket.value?.emitWithAck('loadRoom', { room })
    if (typeof _data !== 'string' || !_data) return false
    const { board, gamers, dice }: CreateRoom = JSON.parse(_data)

    setFullRoom(board.id, board.admin, board.title)
    diceUsers.value = dice

    setGamers(gamers)
    setFullBoard(board)
    await useListener().initListener()
    return board.title
  }

  const onPay = async (id: number, rent: number) => {
    if (!checkBalance(rent)) return null
    const { money, name } = getGamerById(id)
    onDeposit(money, id, rent)
    return name
  }

  const checkBalance = (cost: number): boolean => {
    if (gamer.value && gamer.value.money < cost) {
      $toast.error(`У вас недостаточно средств`)
      return false
    }
    return true
  }

  const onDeposit = async (money: number, id: number, sum: number) => {
    if (!checkBalance(sum) && !isValidRoom.value) return
    socket.value?.emit('update:money', { room: room.value, userId: id, money: money + sum })
    onLoss(sum)
    useMonoFetch('user/update/money/earn', { method: 'PATCH', body: { id: id, earnings: sum } })
  }

  const onEarning = async (sum: number) => {
    if (!isValidRoom.value) return
    socket.value?.emitWithAck('update:money', {
      room: room.value,
      userId: user.value?.id,
      money: gamer.value.money + sum,
    })
    useMonoFetch('user/update/money/earn', { method: 'PATCH', body: { id: user.value?.id, earnings: sum } })
  }

  const onLoss = async (sum: LossType) => {
    if (!isValidRoom.value) return
    if (typeof sum === 'object') await onLossRenovation(sum)
    else {
      socket.value?.emitWithAck('update:money', {
        room: room.value,
        userId: user.value?.id,
        money: gamer.value.money - sum,
      })
      useMonoFetch('user/update/money/lose', { method: 'PATCH', body: { id: user.value?.id, loss: sum } })
    }
  }

  const onLossRenovation = async (sum: { house: number; hotel: number }): Promise<void> => {
    if (!isValidRoom.value || !user.value) return
    const { house, hotel } = getForRenovation(user.value.id)
    const fullSum = house * sum.house + hotel * sum.hotel
    if (fullSum) {
      onLoss(fullSum)
      $toast.success(`Вы заплатили за ремонт домов <${house * sum.house}> и за отели <${hotel * sum.hotel}>`, {
        timeout: 5500,
      })
    } else {
      $toast('У вас нет ни домов, ни отелей - платить не надо', { timeout: 5500 })
    }
  }

  const buyProperty = async (path: string, cost: number) => {
    if (!checkBalance(cost) || !room.value) return
    const res: string = await socket.value?.emitWithAck(`update:property`, { path, room: room.value, isBuy: true })
    const build = path.includes('hotel') ? 'отель' : 'дом'
    $toast.success(`Вы приобрели ${build} в <${res}>!`)
    onLoss(cost)
  }
  const sellProperty = async (path: string, cost: number) => {
    if (!room.value) return
    const res: string = await socket.value?.emitWithAck(`update:property`, { path, room: room.value, isBuy: false })
    const build = path.includes('hotel') ? 'отель' : 'дом'
    $toast.success(`Вы продали ${build} в <${res}>!`)
    onEarning(cost)
  }

  const buySmth = async (path: string, cost: number): Promise<void> => {
    if (!checkBalance(cost) || !room.value) return
    const result: string = await socket.value?.emitWithAck(`buy:${path.split('/')[0]}`, { path, room: room.value })
    $toast.success(`Вы приобрели <${result}>!`)
    onLoss(cost)
  }

  const pledgedSmth = async (path: string, cost: number, housePrice?: number) => {
    const result = await socket.value?.emitWithAck(`pledge:${path.split('/')[0]}`, { path, room: room.value })
    if (typeof result !== 'object') return
    const { name, fold } = result
    if (housePrice) onEarning((housePrice * fold) / 2)

    $toast.success(`Вы заложили <${name}>!`)
    await onEarning(cost)
  }
  const redemptionSmth = async (path: string, cost: number) => {
    const result = await socket.value?.emitWithAck(`redemption:${path.split('/')[0]}`, { path, room: room.value })

    $toast.success(`Вы выкупили <${result}>!`)
    await onLoss(cost)
  }

  const removeRoom = async (isLeave = false) => {
    const title = useRoom().title
    await useListener().removeListeners()
    clearBoard()
    clearConfirm()
    clearDice()
    clearGamers()
    deleteRoomFromState()
    useRouter().push(NUXT_LINKS.MAIN)
    if (isLeave) $toast(`${title} ждет скорой встречи!`)
    else $toast(`Комната ${title} закрыта. До скорых встреч!`)
  }
  const deleteRoom = async (room: number) => {
    await socket.value?.emitWithAck('deleteRoom', { room })
  }
  const resetBoard = (room: number) => {
    socket.value?.emit('resetBoard', { room })
  }
  const leaveFromRoom = async (isAdmin: boolean) => {
    if (isAdmin || !room.value) {
      $toast.error('Вы не можете покинуть свою комнату!')
      return
    }
    await onBankrupt(room.value, true)
  }
  const onBankrupt = async (room: number, leave: boolean = false) => {
    socket.value?.emit('update:bankrupt', { room, leave })
    if (leave) removeRoom(true)
    else {
      gamer.value.isBankrupt = true
      $toast.info('Мы сожалеем, что вам пришлось обанкротиться!')
    }
  }

  return {
    createRoom,
    initRoom,
    // onPurchase,
    // onSale,
    initRoomEmit,
    loadRoom,
    pledgedSmth,
    redemptionSmth,
    checkBalance,
    onPay,
    buyProperty,
    sellProperty,
    onLoss,
    onEarning,
    onDeposit,
    buySmth,
    //
    removeRoom,
    deleteRoom,
    leaveFromRoom,
    resetBoard,
    onBankrupt,
  }
}
