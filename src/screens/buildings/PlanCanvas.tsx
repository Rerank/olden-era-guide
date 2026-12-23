import { FACTIONS } from '../../data/creatures'
import { fill, lang, t } from '../../i18n'
import { count } from '../../shared/plural'
import { ResourceList } from '../../shared/resources/ResourceList'
import { Button } from '../../shared/ui/Button'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { BuildingTree } from './BuildingTree'
import { schedule, summarize, TOWN_FACTIONS, type Plan } from './planner'
import type { Planner } from './usePlanner'

const factionName = (id: string) => FACTIONS.find((faction) => faction.id === id)!.name[lang]

type Props = {
  plan: Plan
  index: number
  open: boolean
  /** можно ли удалить — последний план остаётся */
  removable: boolean
  today: number
  planner: Planner
}

/**
 * Полотно плана: шапка и рабочая область — города, фракция, дерево построек,
 * обозначения. Шапка одна у развёрнутого и свёрнутого полотна: фракции
 * городов, дни, успеваете ли и ресурсы — так планы сравниваются, не открывая
 * каждый. Щелчок по шапке разворачивает план (прежний сворачивается) или
 * сворачивает развёрнутый.
 *
 * Рабочая область есть и у свёрнутого полотна — нулевой высоты и недоступная
 * (inert): так сворачивание анимируется вместе с содержимым, а не обрывается.
 */
export function PlanCanvas({ plan, index, open, removable, today, planner }: Props) {
  const text = t.buildings
  const s = summarize(plan, today)
  const name = fill(text.planName, { n: String(index + 1) })
  const factions = [...new Set(plan.towns.map((town) => factionName(town.faction)))].join(', ')
  const towns = plan.towns.length > 1 ? ` · ${count(plan.towns.length, text.townCount)}` : ''
  const bodyId = `build-plan-${plan.n}`

  return (
    <section
      className={'panel build-canvas' + (open ? ' build-canvas--open' : '')}
      aria-label={name}
    >
      <div className="build-canvas__head">
        <button
          type="button"
          className="build-canvas__toggle"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => planner.togglePlan(index)}
        >
          <span className="build-canvas__arrow" aria-hidden="true">
            ▸
          </span>
          <span className="build-canvas__name">{name}</span>
          <span className="build-canvas__meta">
            {factions}
            {towns}
          </span>
          {s.builds > 0 ? (
            <span className={`build-canvas__meta build-canvas__meta--${s.fits ? 'ok' : 'late'}`}>
              {count(s.days, text.dayCount)} · {s.fits ? text.fits : text.late}
            </span>
          ) : (
            <span className="build-canvas__meta">{text.noTargets}</span>
          )}
          {s.builds > 0 && <ResourceList resources={s.total} small inline />}
        </button>
        {removable && (
          <button
            type="button"
            className="build-canvas__remove"
            aria-label={fill(text.removePlan, { name })}
            title={fill(text.removePlan, { name })}
            onClick={() => planner.removePlan(index)}
          >
            ×
          </button>
        )}
      </div>

      <div className="build-canvas__body" id={bodyId} inert={!open}>
        <div className="build-canvas__inner">
          <Workspace plan={plan} today={today} planner={planner} />
        </div>
      </div>
    </section>
  )
}

/** Города вкладками, фракция открытого города, дерево и обозначения. */
function Workspace({ plan, today, planner }: { plan: Plan; today: number; planner: Planner }) {
  const text = t.buildings
  const town = plan.towns[plan.active]

  return (
    <>
      <div className="build-towns" role="group" aria-label={text.towns}>
        {plan.towns.map((item, i) => {
          const days = schedule(item).length
          const active = i === plan.active
          const name = fill(text.townName, { n: String(i + 1) })
          return (
            <div key={item.n} className={'build-town' + (active ? ' build-town--active' : '')}>
              <button
                type="button"
                className="build-town__tab"
                aria-pressed={active}
                onClick={() => planner.selectTown(i)}
              >
                <span className="build-town__name">{name}</span>
                <span className="build-town__meta">
                  {factionName(item.faction)} · {days ? count(days, text.dayCount) : text.noPlan}
                </span>
              </button>
              {plan.towns.length > 1 && (
                <button
                  type="button"
                  className="build-town__close"
                  aria-label={fill(text.removeTown, { name })}
                  title={fill(text.removeTown, { name })}
                  onClick={() => planner.removeTown(i)}
                >
                  ×
                </button>
              )}
            </div>
          )
        })}
        <Button
          variant="small"
          quiet
          icon="+"
          className="build-add build-towns__add"
          onClick={planner.addTown}
        >
          {text.addTown}
        </Button>
      </div>

      <div className="build-canvas__work">
        <FilterRow id={`build-faction-${plan.n}`} label={text.faction}>
          {TOWN_FACTIONS.map((faction) => (
            <Chip
              key={faction}
              pressed={faction === town.faction}
              onClick={() => planner.setFaction(faction)}
            >
              {factionName(faction)}
            </Chip>
          ))}
        </FilterRow>

        <BuildingTree town={town} today={today} planner={planner} />

        <Legend />
      </div>
    </>
  )
}

/** Обозначения под сеткой — те же значки, что на клетках. */
function Legend() {
  const legend = t.buildings.legend
  return (
    <ul className="build-legend" aria-label={legend.title}>
      <li>
        <span className="build-legend__cell">
          <span className="build-legend__check">✓</span>
        </span>
        {legend.built}
      </li>
      <li>
        <span className="build-legend__cell build-legend__cell--target" />
        {legend.target}
      </li>
      <li>
        <span className="build-legend__cell build-legend__cell--required" />
        {legend.required}
      </li>
      <li>
        <span className="build-legend__cell" />
        {legend.none}
      </li>
      <li>
        <span className="build-legend__day">3</span>
        {legend.day}
      </li>
      <li>
        <span className="build-legend__day build-legend__day--late">9</span>
        {legend.late}
      </li>
    </ul>
  )
}
