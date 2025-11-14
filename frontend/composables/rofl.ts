export const useRofl = () => {
  const { isUseRofls } = storeToRefs(useUser())
  const Placeholder = (tip: string, roflText = '(. )Y( .)') => (isUseRofls.value ? roflText : tip)

  return { Placeholder }
}
