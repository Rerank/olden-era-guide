/**
 * Строки интерфейса на английском — той же формы, что ru/: тип Dictionary
 * не даст пропустить ни строки. Какой словарь показывать, решает i18n/index.ts.
 */

// Пути — с расширением .ts, как в ru/index.ts
import type { Dictionary } from '../ru/index.ts'
import { army } from './army.ts'
import { artifacts } from './artifacts.ts'
import { buildings } from './buildings.ts'
import { calculator } from './calculator.ts'
import { classes } from './classes.ts'
import { common } from './common.ts'
import { creatures } from './creatures.ts'
import { heroes } from './heroes.ts'
import { home } from './home.ts'
import { laws } from './laws.ts'
import { objects } from './objects.ts'
import { rating } from './rating.ts'
import { search } from './search.ts'
import { skills } from './skills.ts'
import { spells } from './spells.ts'
import { wiki } from './wiki.ts'

export const en: Dictionary = {
  ...common,
  home,
  search,
  wiki,
  creatures,
  heroes,
  spells,
  skills,
  classes,
  laws,
  artifacts,
  objects,
  calculator,
  army,
  rating,
  buildings,
}
