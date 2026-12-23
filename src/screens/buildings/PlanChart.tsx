import { useState } from 'react'
import { fill, t } from '../../i18n'
import { HOVER, matches } from '../../shared/media'
import { amountText, resourceIcon, RESOURCES } from '../../shared/resources/resources'
import { goldValue, MARKET_PRICE, priceExtremes, summarize, type Cost, type Plan } from './planner'
import './plan-chart.css'

const planName = (index: number) => fill(t.buildings.planName, { n: String(index + 1) })

/**
 * Сравнение планов по ресурсам: на каждый ресурс — блок с полосками всех планов.
 * Шкала у каждого ресурса своя, полная полоска — самый большой план: 37 000 золота
 * и 20 пыли на одной шкале не сравнить. Под блоками — самый дорогой и самый дешёвый.
 *
 * Полоски — обычные блоки CSS: самая лёгкая библиотека диаграмм весит вдвое больше
 * всего планировщика.
 */
export function PlanChart({ plans }: { plans: Plan[] }) {
  // план под курсором выделяется сразу во всех ресурсах
  const [hovered, setHovered] = useState<number | null>(null)
  // сегодняшний день на ресурсы не влияет
  const totals = plans.map((plan) => summarize(plan, 1).total)
  const resources = RESOURCES.filter((id) => totals.some((total) => total[id]))
  if (resources.length === 0) return null

  return (
    <section className="panel plan-chart" aria-labelledby="plan-chart-title">
      <div className="panel__header">
        <h2 className="panel__title" id="plan-chart-title">
          {t.buildings.chart.title}
        </h2>
      </div>
      <div className="plan-chart__body">
        <div className="plan-chart__grid">
          {resources.map((id) => {
            const max = Math.max(...totals.map((total) => total[id] ?? 0))
            return (
              <section key={id}>
                <h3 className="plan-chart__resource">
                  <img src={resourceIcon(id)} alt="" width={22} height={22} />
                  {t.resources[id]}
                </h3>
                <ul className="plan-chart__plans">
                  {totals.map((total, i) => {
                    const amount = total[id] ?? 0
                    return (
                      <li
                        key={plans[i].n}
                        className={[
                          'plan-chart__row',
                          amount === max && 'plan-chart__row--max',
                          hovered !== null && hovered !== i && 'plan-chart__row--dimmed',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onMouseEnter={() => matches(HOVER) && setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                      >
                        <span>{planName(i)}</span>
                        <span className="plan-chart__track">
                          <span
                            className="plan-chart__fill"
                            style={{ width: `${(amount / max) * 100}%` }}
                          />
                        </span>
                        <span className="plan-chart__value">
                          {amount > 0 ? amountText(amount) : '—'}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>
        <Caption totals={totals} />
      </div>
    </section>
  )
}

/** Самый дорогой и самый дешёвый план — в золоте по курсу рынка. Нет таких — нет и подписи. */
function Caption({ totals }: { totals: Cost[] }) {
  const text = t.buildings.chart
  const { dearest, cheapest } = priceExtremes(totals)
  if (!dearest && !cheapest) return null

  const dust = totals.some((total) => total.dust)
  const graal = totals.some((total) => total.graal)
  const without = dust && graal ? 'both' : dust ? 'dust' : graal ? 'graal' : null

  const plan = (label: string, index: number) => (
    <>
      {label} <b>{planName(index)}</b>{' '}
      {fill(text.price, { gold: amountText(goldValue(totals[index])) })}{' '}
    </>
  )

  return (
    <footer className="plan-chart__caption">
      <p>
        {dearest && plan(text.dearest, dearest.index)}
        {cheapest && plan(text.cheapest, cheapest.index)}
        {without && text.without[without]}
      </p>
      <p className="plan-chart__rate">
        {fill(text.rate, {
          common: String(MARKET_PRICE.wood),
          rare: String(MARKET_PRICE.gemstones),
        })}
      </p>
    </footer>
  )
}
