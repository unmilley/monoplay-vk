export const useListener = () => {
  const { room } = storeToRefs(useRoom())
  const { user } = storeToRefs(useUser())
  const { socket } = storeToRefs(useSocket())
  const { setStreets, setRailroads, setCompanies } = useBoard()
  const { setGamers } = useGamers()
  const { removeRoom, initRoomEmit } = useGame()
  const { addDices } = useDice()
  const { setConfirmation } = useConfirm()

  const initListener = async () => {
    if (!room.value || !socket.value || !user.value) return

    socket.value.on(`updateDice:${room.value}`, addDices)
    socket.value.on(`updateStreets:${room.value}`, setStreets)
    socket.value.on(`updateRailroads:${room.value}`, setRailroads)
    socket.value.on(`updateCompanies:${room.value}`, setCompanies)
    socket.value.on(`updateGamers:${room.value}`, setGamers)
    socket.value.on(`deleteRoom:${room.value}`, removeRoom)
    socket.value.on(`getRoom:${room.value}`, initRoomEmit)

    socket.value.on(`getConfirm:${user.value.id}`, setConfirmation)
  }

  const removeListeners = async () => {
    if (!room.value || !socket.value || !user.value) return

    socket.value.off(`updateDice:${room.value}`)
    socket.value.off(`updateStreets:${room.value}`)
    socket.value.off(`updateRailroads:${room.value}`)
    socket.value.off(`updateCompanies:${room.value}`)
    socket.value.off(`updateGamers:${room.value}`)
    socket.value.off(`deleteRoom:${room.value}`)
    socket.value.off(`getConfirm:${user.value.id}`)
  }

  return {
    initListener,
    removeListeners,
  }
}
