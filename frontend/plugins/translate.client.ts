export default defineNuxtPlugin(() => {
  const words: { [key: string]: string } = {
    blue: 'синий',
    brown: 'коричневый',
    green: 'зеленый',
    lightBlue: 'голубой',
    orange: 'оранжевый',
    pink: 'розовый',
    red: 'красный',
    yellow: 'желтый',
    house: 'дом',
    hotel: 'отель',
  }
  return {
    provide: {
      t: (word: string) => words[word] ?? word,
    },
  }
})
