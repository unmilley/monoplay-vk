import type { Confirm, ConfirmState, PropertyConfirmation } from '@/types'
import { storeToRefs } from 'pinia'

export const useConfirmation = () => {
  const { temp } = storeToRefs(useConfirm())
  const { socket } = storeToRefs(useSocket())
  const { room } = storeToRefs(useRoom())
  const { setTemp, checkConfirm } = useConfirm()

  const makeConfirm = (confirmFull: PropertyConfirmation) => {
    const confirm: Confirm = { userId: 0, name: '', names: [], paths: [] }

    confirm['userId'] = confirmFull.userId
    confirm['name'] = confirmFull.name

    if (confirmFull.giving) confirm['giving'] = confirmFull.giving
    if (confirmFull.streets.length) {
      confirmFull.streets.forEach(({ path, name }) => {
        confirm.paths.push(`streets/${path}`)
        confirm.names.push(name)
      })
    }
    if (confirmFull.railroads.length) {
      confirmFull.railroads.forEach(({ path, name }) => {
        confirm.paths.push(`railroads/${path}`)
        confirm.names.push(name)
      })
    }
    if (confirmFull.companies.length) {
      confirmFull.companies.forEach(({ path, name }) => {
        confirm.paths.push(`companies/${path}`)
        confirm.names.push(name)
      })
    }
    return confirm
  }

  const confirmBy = (self: Confirm, gamer: Confirm) => {
    const isGivingBy = 'giving' in self
    const isGivingFor = 'giving' in gamer
    const isNamesBy = Boolean(self.names?.length)
    const isNamesFor = Boolean(gamer.names?.length)
    const orderByNames = isNamesBy ? self.names.map((name) => ' ' + name) : []
    const orderForNames = isNamesFor ? gamer.names.map((name) => ' ' + name) : []
    const gamerName = gamer.name

    if (isGivingBy && isGivingFor) {
      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
      switch (true) {
        case isNamesBy && isNamesFor:
          return `Вы платите ${self.giving} и отдаете${orderByNames}, а в замен ${gamerName} заплатит Вам ${gamer.giving} и отдаст${orderForNames}`
        case isNamesBy:
          return `Вы платите ${self.giving} и отдаете${orderByNames}, а в замен ${gamerName} заплатит Вам ${gamer.giving}`
        case isNamesFor:
          return `Вы платите ${self.giving}, а в замен ${gamerName} заплатит Вам ${gamer.giving} и отдаст${orderForNames}`
        default:
          return `Вы платите ${self.giving}, а ${gamerName} заплатит Вам ${gamer.giving}`
      }

      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
    } else if (isGivingBy) {
      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
      switch (true) {
        case isNamesBy && isNamesFor:
          return `Вы платите ${self.giving} и отдаете${orderByNames}, а в замен ${gamerName} отдаст Вам${orderForNames}`
        case isNamesBy:
          return `${gamerName} получит ${self.giving} и${orderByNames}`
        case isNamesFor:
          return `Вы платите ${self.giving}, а ${gamerName} отдаст Вам ${orderForNames}`
        default:
          return false
      }
      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
    } else if (isGivingFor) {
      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
      switch (true) {
        case isNamesBy && isNamesFor:
          return `Вы отдаете${orderByNames}, а ${gamerName} заплатит Вам ${gamer.giving} и отдаст${orderForNames}`
        case isNamesBy:
          return `Вы отдаете${orderByNames}, а ${gamerName} заплатит Вам ${gamer.giving}`
        case isNamesFor:
          return `${gamerName} платит Вам ${gamer.giving} и отдаст${orderForNames}`
        default:
          return false
      }
      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
    } else if (!isGivingBy && !isGivingFor) {
      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
      switch (true) {
        case isNamesBy && isNamesFor:
          return `Вы отдаете${orderByNames}, а ${gamerName} отдаст Вам${orderForNames}`
        case isNamesBy:
          return `${gamerName} получит от Вас${orderByNames}`
        case isNamesFor:
          return `${gamerName} отдаст Вам${orderForNames}`
        default:
          return false
      }
      /* ~~~~~~~~~~~~~~~~~~~~~~~~~ */
    } else return false
  }

  const setMessageForBy = (self: PropertyConfirmation, gamer: PropertyConfirmation) => {
    const orderBy = makeConfirm(self)
    const orderFor = makeConfirm(gamer)
    const res = confirmBy(orderBy, orderFor)
    if (res) setTemp({ orderBy, orderFor })
    return res
  }

  const sendConfirm = async () => {
    if (!temp.value) return
    socket.value?.emit('createConfirm', { ...temp.value, room: room.value })
  }

  const acceptConfirm = async (confirm: ConfirmState) => {
    const { boardId, id } = confirm
    socket.value?.emit('acceptConfirm', { room: boardId, id })
    checkConfirm(id)
  }
  const cancelConfirm = async (confirm: ConfirmState) => {
    const { boardId, id } = confirm
    socket.value?.emit('cancelConfirm', { room: boardId, id })
    checkConfirm(id)
  }

  return { setMessageForBy, sendConfirm, confirmBy, acceptConfirm, cancelConfirm }
}
