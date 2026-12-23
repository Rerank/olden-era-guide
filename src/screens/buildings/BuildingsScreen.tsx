import { t } from '../../i18n'
import { ScreenHeader } from '../../shared/ScreenHeader'
import { Button } from '../../shared/ui/Button'
import { PlanCanvas } from './PlanCanvas'
import { PlanChart } from './PlanChart'
import { PlanPanel } from './PlanPanel'
import { openIndex } from './planner'
import { usePlanner } from './usePlanner'
// полотна и панель плана — «листы бумаги» сайта (класс panel); стили экрана — после них
import '../../shared/ui/panel.css'
import './buildings.css'

/**
 * Планировщик построек: планы — полотна друг под другом (развёрнут один или
 * ни одного), под ними «+ План», справа — открытый план по дням. Когда планов
 * несколько, под полотнами ещё диаграмма ресурсов; в один столбец она последняя.
 * Модель и правила — planner.ts, состояние — usePlanner.
 */
export function BuildingsScreen() {
  const planner = usePlanner()
  const { state } = planner
  const open = openIndex(state)
  const text = t.buildings

  return (
    <>
      <ScreenHeader title={text.title} lead={text.lead}>
        {text.notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </ScreenHeader>

      <div className="build-planner">
        <div className="build-planner__main">
          <div className="build-canvases">
            {state.plans.map((plan, i) => (
              <PlanCanvas
                key={plan.n}
                plan={plan}
                index={i}
                open={i === open}
                removable={state.plans.length > 1}
                today={state.today}
                planner={planner}
              />
            ))}
          </div>
          <div className="build-canvases__add">
            <Button variant="small" quiet icon="+" className="build-add" onClick={planner.addPlan}>
              {text.addPlan}
            </Button>
          </div>
        </div>

        <PlanPanel planner={planner} />
        {state.plans.length > 1 && <PlanChart plans={state.plans} />}
      </div>
    </>
  )
}
