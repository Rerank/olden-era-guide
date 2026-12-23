import { fill, t } from '../../i18n'
import { count } from '../../shared/plural'
import { Button } from '../../shared/ui/Button'
import { buildingIcon } from './icons'
import { addCost, buildingOf, dayOf, summarize, WEEK, type Cost } from './planner'
import type { Planner } from './usePlanner'
import { nameOf } from '../../shared/names'
import { ResourceList } from '../../shared/resources/ResourceList'

/**
 * Панель справа: сегодняшний день недели (общий для всех планов) и открытый
 * план — успеваете ли на этой неделе, сколько всего ресурсов и что строить
 * в какой день во всех городах. Когда все полотна свёрнуты, здесь остаётся
 * последний открытый план — его название в заголовке.
 */
export function PlanPanel({ planner }: { planner: Planner }) {
  const text = t.buildings
  const { state } = planner
  const plan = state.plans[state.activePlan]
  const s = summarize(plan, state.today)
  const many = plan.towns.length > 1

  return (
    <aside className="panel build-plan" aria-labelledby="build-plan-title">
      <div className="panel__header">
        <h2 className="panel__title" id="build-plan-title">
          {fill(text.planName, { n: String(state.activePlan + 1) })}
        </h2>
        {s.builds > 0 && (
          <Button variant="small" quiet onClick={planner.clearPlan}>
            {text.clear}
          </Button>
        )}
      </div>

      <div className="build-plan__section">
        <span className="build-plan__label" id="build-today">
          {text.today}
        </span>
        <div className="build-plan__week" role="group" aria-labelledby="build-today">
          {Array.from({ length: WEEK }, (_, i) => i + 1).map((day) => (
            <Button
              key={day}
              variant="small"
              quiet={day !== state.today}
              aria-pressed={day === state.today}
              onClick={() => planner.setToday(day)}
            >
              {fill(text.weekday, { n: String(day) })}
            </Button>
          ))}
        </div>
      </div>

      {s.builds === 0 ? (
        <div className="build-plan__section">
          <p className="build-plan__empty">{text.empty}</p>
        </div>
      ) : (
        <>
          <div className="build-plan__section">
            <p className={`build-plan__verdict build-plan__verdict--${s.fits ? 'ok' : 'late'}`}>
              {s.fits
                ? fill(text.verdictFits, { day: String(state.today + s.days - 1) })
                : fill(text.verdictLate, { days: count(s.days - s.daysLeft, text.dayCount) })}
            </p>
            <p className="build-plan__count">
              {count(s.builds, text.buildCount)} · {count(s.days, text.dayCount)}
            </p>
          </div>

          <div className="build-plan__section">
            <span className="build-plan__label">{text.total}</span>
            <ResourceList resources={s.total} />
          </div>

          <div className="build-plan__section">
            <span className="build-plan__label">{text.byDay}</span>
            <ol className="build-days">
              {Array.from({ length: s.days }, (_, i) => {
                const { weekday, week } = dayOf(i, state.today)
                const cost: Cost = {}
                const builds = plan.towns.flatMap((town, ti) => {
                  const id = s.orders[ti][i]
                  if (!id) return []
                  const building = buildingOf(town.faction, id)
                  addCost(cost, building.cost)
                  return [{ ti, building }]
                })
                return (
                  <li key={i} className={'build-day' + (week > 0 ? ' build-day--late' : '')}>
                    {/* черта «конец недели» — перед первым днём новой недели */}
                    {i > 0 && weekday === 1 && (
                      <p className="build-days__week-end">{text.weekEnd}</p>
                    )}
                    <p className="build-day__head">
                      <span className="build-day__weekday">
                        {fill(text.weekday, { n: String(weekday) })}
                      </span>
                      <span className="build-day__note">
                        {i === 0 ? text.todayNote : fill(text.dayNote, { n: String(i + 1) })}
                      </span>
                    </p>
                    <ul className="build-day__builds">
                      {builds.map(({ ti, building }) => (
                        <li key={ti}>
                          {/* постройка открывает свой город — и полотно, если все свёрнуты */}
                          <button
                            type="button"
                            className="build-day__build"
                            onClick={() => planner.showTown(ti)}
                          >
                            <img
                              className="build-day__icon"
                              src={buildingIcon(building.icon)}
                              alt=""
                              width={26}
                              height={26}
                            />
                            <span>{nameOf(building)}</span>
                            {many && (
                              <span className="build-day__town">
                                {fill(text.townName, { n: String(ti + 1) })}
                              </span>
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <ResourceList resources={cost} small />
                  </li>
                )
              })}
            </ol>
          </div>
        </>
      )}
    </aside>
  )
}
