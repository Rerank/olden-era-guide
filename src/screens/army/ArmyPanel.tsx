import type { ArmyStats } from '../../domain/types'
import { t } from '../../i18n'
import type { Army } from './armyTransitions'
import { Button } from '../../shared/ui/Button'
import { ARMY_METRICS, formatInteger, NO_VALUE } from './armyFormat'
import { ArmySlot } from './ArmySlot'
import { Panel, PanelTitle } from '../../shared/ui/Panel'
import './army-panel.css'
import './army-stat.css'

type Props = {
  army: Army
  /** «Армия II» */
  name: string
  stats: ArmyStats
  /** последнюю армию убрать нельзя — кнопки у неё нет */
  removable: boolean
  /** ячейка только что добавленного отряда: фокус — в его количество; null — никуда */
  focusSlot: number | null
  onRemove: () => void
  onAddTroop: (slot: number, creatureId: string) => void
  onRemoveTroop: (slot: number) => void
  onCountChange: (slot: number, count: number) => void
}

/**
 * Панель армии. Выглядит как панель результата калькулятора: шапка
 * с номером армии, семь ячеек отрядов, под ними — итоговые индексы.
 */
export function ArmyPanel({
  army,
  name,
  stats,
  removable,
  focusSlot,
  onRemove,
  onAddTroop,
  onRemoveTroop,
  onCountChange,
}: Props) {
  const filled = stats.count > 0

  return (
    <Panel
      className="army-panel"
      headerClassName="army-panel__header"
      header={
        <>
          <div className="army-panel__heading">
            <PanelTitle>{name}</PanelTitle>
            <span className="army-panel__count">
              {formatInteger(stats.count)}&nbsp;{t.pcs}
            </span>
          </div>

          {removable && (
            <Button variant="small" quiet collapsible narrowIcon="×" onClick={onRemove}>
              {t.army.removeArmy}
            </Button>
          )}
        </>
      }
    >
      {/* Ячеек всегда семь, и стоят они на своих местах: ключ — номер ячейки */}
      <ul className="army-panel__slots">
        {army.slots.map((troop, slot) => (
          <ArmySlot
            key={slot}
            id={`${army.id}-slot-${slot}`}
            troop={troop}
            focusCount={slot === focusSlot}
            onAdd={(creatureId) => onAddTroop(slot, creatureId)}
            onRemove={() => onRemoveTroop(slot)}
            onCountChange={(count) => onCountChange(slot, count)}
          />
        ))}
      </ul>

      <dl className="army-panel__stats">
        {ARMY_METRICS.map(({ key, label, icon }) => (
          <div key={key} className={`army-stat army-stat--${key}`}>
            <dt className="army-stat__label">
              {icon ? (
                <img
                  className="army-stat__icon"
                  src={icon}
                  alt={label}
                  title={label}
                  width={28}
                  height={28}
                />
              ) : (
                label
              )}
            </dt>
            <dd className="army-stat__value">{filled ? formatInteger(stats[key]) : NO_VALUE}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  )
}
