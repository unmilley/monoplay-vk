// export const enum EDITION {
//   ORIGINAL,
// }

const Editions = {
  ORIGINAL: 'ORIGINAL',
} as const

// Convert object key in a type
export type EDITION = (typeof Editions)[keyof typeof Editions]
