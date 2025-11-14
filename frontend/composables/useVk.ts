import bridge from '@vkontakte/vk-bridge'

export const useVk = () => {
  const { generateColors } = useCulori()
  const { colors } = storeToRefs(useUser())

  const initPrimaryColor = () => {
    bridge
      .send('VKWebAppStorageGet', {
        keys: ['primaryColor'],
      })
      .then((data) => {
        if (data.keys) {
          let color = data.keys[0].value
          console.log('color: ', color)
          const primary = color ?? '#ef233c'
          setPrimaryColor(primary, !color)
        }
      })
  }

  const setPrimaryColor = async (primaryColor: string, send = true) => {
    if (send) bridge.send('VKWebAppStorageSet', { key: 'primaryColor', value: primaryColor })
    const [primary, text] = generateColors(primaryColor)
    colors.value.primary = primaryColor
    // @ts-ignore
    document.firstElementChild.style = `--p: ${primary}; --pc: ${text}`
  }

  return { setPrimaryColor, initPrimaryColor }
}
