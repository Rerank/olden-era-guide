import { describe, expect, test } from 'vitest'
import { LAW_RANK_THRESHOLDS, LAWS } from '../../data/laws'
import type { Law } from '../../data/types'
import { lawKey, lawsOf, parseLawEffect, planOf, type Levels } from './lawPlan'

/** План из пар «закон — уровень». */
const levels = (...pairs: Array<[Law, number]>): Levels =>
  new Map(pairs.map(([law, level]) => [lawKey(law), level]))

const cheapest = (faction: string, rank: number) =>
  lawsOf(faction)
    .filter((law) => law.rank === rank)
    .sort((a, b) => a.costs[0] - b.costs[0])[0]

describe('планировщик законов', () => {
  test('пустой план: открыт только первый ранг', () => {
    const plan = planOf('temple', new Map())
    expect(plan.total).toBe(0)
    expect([1, 2, 3, 4, 5].map(plan.open)).toEqual([true, false, false, false, false])
  })

  test('ранг открывается, когда на младшие потрачено не меньше порога', () => {
    // берём законы первого ранга целиком, пока не наберём порог второго
    const picked: Array<[Law, number]> = []
    let spent = 0
    for (const law of lawsOf('temple').filter((item) => item.rank === 1)) {
      if (spent >= LAW_RANK_THRESHOLDS[1]) break
      picked.push([law, law.costs.length])
      spent += law.costs.reduce((a, b) => a + b, 0)
    }
    const plan = planOf('temple', levels(...picked))

    expect(plan.total).toBe(spent)
    expect(plan.open(2)).toBe(spent >= LAW_RANK_THRESHOLDS[1])
    expect(plan.invalid).toEqual([])
  })

  test('закон в закрытом ранге — ошибка плана', () => {
    const law = cheapest('temple', 3)
    const plan = planOf('temple', levels([law, 1]))
    expect(plan.open(3)).toBe(false)
    expect(plan.invalid).toEqual([law])
  })

  test('«Законы Роя» снижают пороги на 2 печати за уровень', () => {
    const hive = lawsOf('hive').find((law) => law.id === 'lawsofthehive')!
    const plan = planOf('hive', levels([hive, 1]))
    expect(plan.threshold(2)).toBe(LAW_RANK_THRESHOLDS[1] - 2)
    expect(plan.threshold(1)).toBe(0)
    // у другой фракции та же запись в плане ничего не меняет
    expect(planOf('temple', levels([hive, 1])).threshold(2)).toBe(LAW_RANK_THRESHOLDS[1])
  })
})

describe('эффект закона', () => {
  test('значения через «/» — по уровням, остальные числа — отдельно', () => {
    expect(parseLawEffect('Атака +2/4, золото +250 в день, урон 10%/15%/20%.')).toEqual([
      { kind: 'text', text: 'Атака ' },
      { kind: 'levels', values: ['+2', '4'] },
      { kind: 'text', text: ', золото ' },
      { kind: 'number', text: '+250' },
      { kind: 'text', text: ' в день, урон ' },
      { kind: 'levels', values: ['10%', '15%', '20%'] },
      { kind: 'text', text: '.' },
    ])
  })
})

describe('эффект закона: пометки подсветки', () => {
  test('значения по уровням и числа внутри пометки получают её тон', () => {
    expect(parseLawEffect('Атака {good:+2/4}, защита {bad:–1}.')).toEqual([
      { kind: 'text', text: 'Атака ' },
      { kind: 'levels', values: ['+2', '4'], tone: 'good' },
      { kind: 'text', text: ', защита ' },
      { kind: 'number', text: '–1', tone: 'bad' },
      { kind: 'text', text: '.' },
    ])
  })
})

describe('пометки во всех эффектах законов', () => {
  test('разбор не оставляет сырых пометок', () => {
    const raw = LAWS.filter((law) =>
      parseLawEffect(law.effect).some((part) =>
        part.kind === 'levels' ? part.values.some((v) => /[{}]/.test(v)) : /[{}]/.test(part.text),
      ),
    )
    expect(raw.map((law) => law.id)).toEqual([])
  })
})
