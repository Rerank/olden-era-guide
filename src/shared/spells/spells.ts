import { SCHOOLS, SPELLS } from '../../data/spells'
import type { SchoolId, Spell } from '../../data/types'
import { lang } from '../../i18n'
import { plural, type PluralForms } from '../../shared/plural'
import { nameOf } from '../names'
import { parseMarks, stripMarks, type Tone } from '../wiki/marks'
import { MENTION } from '../wiki/mentions'

/**
 * Описание заклинания → куски для отрисовки. Текст в данных — как в игре:
 * упоминания других заклинаний в «ёлочках», формулы от силы магии героя
 * (СМ) — «50 + 10 × СМ», сроки — «1 раунд + 1 за каждые 4 СМ».
 *
 * Разбор — чистая функция: компонент только рисует куски. Так поведение
 * проверяется тестом на всех текстах данных, а не глазами на нескольких.
 */
export type TextPart =
  /** tone — кусок внутри пометки подсветки (shared/wiki/marks.ts) */
  | { kind: 'text'; text: string; tone?: Tone }
  /** сокращение «СМ» — с расшифровкой при наведении */
  | { kind: 'power' }
  /** число без силы магии — моноширинным, как в калькуляторе */
  | { kind: 'number'; text: string; tone?: Tone }
  /** посчитанное для текущей СМ значение и формула, из которой оно взялось */
  | { kind: 'computed'; value: string; formula: TextPart[]; tone?: Tone }
  /** упоминание другого заклинания */
  | { kind: 'mention'; spell: Spell; text: string }

/*
 * От силы магии зависят два вида записей — их и считаем:
 *   формула:  «50 + 10 × СМ», «(30% + 3% × СМ)», «15 × СМ»;
 *   срок:     «Кол-во раундов: 1 + 1 за каждые 4 СМ» (так пишет игра), а также
 *             «1 раунд + 1 за каждые 4 СМ» и «2 раунда и ещё на 1 за каждые 5 СМ».
 * Остальное («Урон за силу магии: 5 > 10» на следующих уровнях) — изменение
 * правила, а не число, поэтому остаётся текстом.
 */
/*
 * По-английски — как в английском тексте игры: «Duration: 1 + 1 per every 4 SP rounds»,
 * сила магии — «SP», дробь — через точку.
 */
const EN = lang === 'en'

/** Сокращение силы магии в текстах данных. */
export const POWER_ABBR = EN ? 'SP' : 'СМ'

// по-английски слово идёт после формулы («… 4 SP rounds»): число, каждые, слово
const DURATION = EN
  ? /(\d+) \+ 1 per every (\d+) SP(?: (rounds?))?/
  : /(\d+)(?: (раунд(?:а|ов)?))? (?:\+|и ещё на) 1 за каждые (\d+) СМ/
// скобки вокруг формулы ловим, чтобы не рисовать вторые поверх своих
const FORMULA = EN
  ? /(\()?((?:(?<!\d)[+−–])?\d+(?:\.\d+)?%?(?:\s*[+×]\s*\d+(?:\.\d+)?%?)*(?:\s*×\s*SP)?)(\))?/
  : /(\()?((?:(?<!\d)[+−–])?\d+(?:,\d+)?%?(?:\s*[+×]\s*\d+(?:,\d+)?%?)*(?:\s*×\s*СМ)?)(\))?/
const RICH = new RegExp(`${DURATION.source}|${FORMULA.source}`, 'g')

/** «СМ» отдельным словом, а не частью другого: в «СМЕРТЬ» не ищем (и «SP» — в «SPEED») */
const POWER = EN ? /(?<![A-Za-z])SP(?![A-Za-z])/g : /(?<![А-Яа-яЁё])СМ(?![А-Яа-яЁё])/g

const ROUNDS: PluralForms = EN
  ? { one: 'round', few: 'rounds', many: 'rounds' }
  : { one: 'раунд', few: 'раунда', many: 'раундов' }

const formatNumber = (n: number) => n.toLocaleString(lang, { maximumFractionDigits: 1 })

/** «50 + 10 × СМ» при СМ 10 → «150»; «15% + 0,5% × СМ» при СМ 11 → «20,5%». */
export function evaluate(formula: string, power: number) {
  const percent = formula.includes('%')
  const total = formula
    .replace(/\s+/g, '')
    .split('+')
    .reduce((sum, term) => {
      const perPower = term.endsWith('×' + POWER_ABBR)
      const value = Number(
        term
          .replace('×' + POWER_ABBR, '')
          .replace('%', '')
          .replace(/[−–]/, '-')
          .replace(',', '.'),
      )
      return sum + value * (perPower ? power : 1)
    }, 0)
  return formatNumber(total) + (percent ? '%' : '')
}

/** Кусок без формул: текст и сокращения «СМ» в нём. */
function withPower(text: string): TextPart[] {
  return text
    .split(POWER)
    .flatMap((piece, index): TextPart[] => [
      ...(index > 0 ? [{ kind: 'power' } as const] : []),
      ...(piece ? [{ kind: 'text', text: piece } as const] : []),
    ])
}

/** Кусок без упоминаний: формулы, сроки и числа в нём. */
function withFormulas(text: string, power: number): TextPart[] {
  const parts: TextPart[] = []
  let last = 0

  for (const match of text.matchAll(RICH)) {
    const [whole, base, second, third, open, formula, close] = match
    const [unit, every] = EN ? [third, second] : [second, third]
    parts.push(...withPower(text.slice(last, match.index)))
    last = match.index + whole.length

    if (base) {
      const rounds = Number(base) + Math.floor(power / Number(every))
      parts.push({
        kind: 'computed',
        // «Кол-во раундов: 3» — слово уже стоит перед формулой; иначе — «3 раунда», «1 round»
        value: unit ? `${rounds} ${plural(rounds, ROUNDS)}` : String(rounds),
        // в формуле при наведении английское слово не нужно — оно в самом значении
        formula: withPower(EN && unit ? whole.slice(0, -unit.length - 1) : whole),
      })
    } else if (formula.includes(POWER_ABBR)) {
      // парная скобка вокруг формулы не нужна: свои скобки рисует формула
      const paired = Boolean(open && close)
      if (open && !paired) parts.push({ kind: 'text', text: open })
      parts.push({ kind: 'computed', value: evaluate(formula, power), formula: withPower(formula) })
      if (close && !paired) parts.push({ kind: 'text', text: close })
    } else {
      if (open) parts.push({ kind: 'text', text: open })
      parts.push({ kind: 'number', text: formula })
      if (close) parts.push({ kind: 'text', text: close })
    }
  }

  parts.push(...withPower(text.slice(last)))
  return parts
}

/** Основа слова без окончания: «Паутину» и «Паутина» → «паутин». */
const stem = (text: string) =>
  text
    .toLowerCase()
    .replace(/ё/g, 'е')
    .split(/\s+/)
    .map((word) => (word.length > 4 ? word.slice(0, -2) : word))
    .join(' ')

/** Английское название для сравнения: без регистра, апостроф игры ’ — как наш ' */
const englishKey = (name: string) => name.toLowerCase().replace(/’/g, "'").replace(/'s$/, '')

const SPELL_BY_STEM = new Map(
  SPELLS.map((spell) => [EN ? englishKey(nameOf(spell)) : stem(spell.ru), spell]),
)

/** Заклинание по названию из текста — в любом падеже: «Паутину» → «Паутина». */
export const spellByName = (name: string) => SPELL_BY_STEM.get(EN ? englishKey(name) : stem(name))

/**
 * Текст описания → куски: упоминания, посчитанные формулы, числа, «СМ». Пометки
 * подсветки делят текст первыми: формула или число внутри пометки получает её тон
 * («{good:50 + 5 × СМ}» — посчитанное значение хорошее).
 */
export function parseSpellText(text: string, power: number): TextPart[] {
  return parseMarks(text).flatMap(({ text, tone }) =>
    withMentions(text, power).map((part) =>
      tone && part.kind !== 'mention' && part.kind !== 'power' ? { ...part, tone } : part,
    ),
  )
}

/** Кусок без пометок → упоминания и всё остальное между ними. */
function withMentions(text: string, power: number): TextPart[] {
  const parts: TextPart[] = []
  let last = 0

  for (const match of text.matchAll(MENTION)) {
    const spell = spellByName(match[1]!)
    // неизвестное название остаётся текстом вместе с кавычками
    if (!spell) continue

    parts.push(...withFormulas(text.slice(last, match.index), power))
    parts.push({ kind: 'mention', spell, text: match[1]! })
    if (match[2]) parts.push({ kind: 'text', text: match[2] })
    last = match.index + match[0].length
  }

  parts.push(...withFormulas(text.slice(last), power))
  return parts
}

/** Зависит ли заклинание от силы магии хоть на одном уровне. */
export const usesPower = (spell: Spell) =>
  [...spell.levels, spell.masterful].some((text) => text !== null && new RegExp(POWER).test(text))

/** Первая фраза описания — для строки списка: без подсветки, цвет — в карточке. */
export const firstSentence = (text: string) => stripMarks(text).split(/(?<=\.)\s/)[0]

const SCHOOL_ORDER = new Map(SCHOOLS.map((school, index) => [school.id, index]))
const SCHOOL_BY_ID = new Map(SCHOOLS.map((school) => [school.id, school]))

/** Школа магии по id. */
export const schoolOf = (id: SchoolId) => SCHOOL_BY_ID.get(id)!

/** Порядок как в игре: школа, затем ранг; внутри ранга — порядок таблицы. */
export const ORDERED_SPELLS = SPELLS.map((spell, index) => ({ spell, index }))
  .sort(
    (a, b) =>
      SCHOOL_ORDER.get(a.spell.school)! - SCHOOL_ORDER.get(b.spell.school)! ||
      a.spell.rank - b.spell.rank ||
      a.index - b.index,
  )
  .map((entry) => entry.spell)
