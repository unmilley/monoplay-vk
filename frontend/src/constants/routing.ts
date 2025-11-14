class Routing {
  private root = '/'

  INDEX = this.root

  MAIN = this.root + 'main'
  SETTINGS = this.MAIN + '/settings'
  HELP = this.MAIN + '/help'

  GAME = this.root + 'monopoly'

  CONFIRM = this.GAME + '/confirmation'
  STREET = this.GAME + '/streets'
  RAILROAD = this.GAME + '/railroads'
  COMPANY = this.GAME + '/company'
}

export const NUXT_LINKS = new Routing()
