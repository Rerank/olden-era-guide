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
import { calculator } from './calculator.ts'
import { common } from './common.ts'
import { rating } from './rating.ts'

export const ru = {
  ...common,
  calculator,
  army,
  rating,
}

export type Dictionary = typeof ru
