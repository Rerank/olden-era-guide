/**
 * Строки интерфейса на русском. Общие — прямо в словаре (t.gameTitle),
 * строки экрана — в его разделе (t.calculator.title): файл раздела лежит рядом.
 * Когда понадобится английский — рядом ляжет папка en/ той же формы: тип
 * Dictionary не даст пропустить ни строки, а компоненты продолжат брать `t`
 * из i18n/index.ts.
 */

// Пути — с расширением .ts: этот модуль читает и сборка (vite.config.ts),
// а в её настройках TypeScript без расширения импорт не найдёт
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

export const ru = {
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

export type Dictionary = typeof ru
