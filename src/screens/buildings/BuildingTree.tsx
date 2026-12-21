import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { BUILDINGS } from '../../data/buildings'
import type { Building } from '../../data/types'
import { fill, t } from '../../i18n'
import { HOVER, matches, NARROW } from '../../shared/media'
import { BuildingInfo, BuildingTip, InfoDialog } from './BuildingInfo'
import { buildingIcon } from './icons'
import { ancestors, dayOf, schedule, statusOf, type BuildingStatus, type Town } from './planner'
import type { Planner } from './usePlanner'
import { nameOf } from '../../shared/names'

/**
 * Подсказка появляется, только если курсор задержался на клетке: когда мышь
 * проходит по сетке, окна не мелькают. 0,2 с пользователю показалось мало.
 */
const TIP_DELAY = 300

type Props = {
  town: Town
  today: number
  planner: Planner
}

/**
 * Дерево строительства фракции — сетка 9 × 5, как в игре, и линии требований.
 *
 * Наведение подсвечивает синим цепочку требований (как в игре) и через
 * TIP_DELAY показывает подсказку. Без наведения — на сенсорном экране —
 * описание открывает кнопка «i». На узком экране сетка становится списком
 * по столбцам дерева, без линий (см. buildings.css).
 */
export function BuildingTree({ town, today, planner }: Props) {
  const list = BUILDINGS[town.faction]
  const order = schedule(town)
  const planned = new Set(order)

  const [hover, setHover] = useState<string | null>(null)
  const [tip, setTip] = useState<{ id: string; anchor: DOMRect } | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  // постройка под курсором и всё, что для неё нужно
  const chain = hover ? ancestors(town.faction, hover).add(hover) : new Set<string>()

  /**
   * Курсор над сеткой: над клеткой — подсветить цепочку и завести таймер
   * подсказки, над пустым местом (зазоры, незанятые клетки) — всё снять.
   * Уход с клетки прячет подсказку сразу, на новой снова нужна пауза.
   */
  const onMouseOver = (event: MouseEvent) => {
    if (!matches(HOVER) || matches(NARROW)) return
    const cell = (event.target as Element).closest<HTMLElement>('[data-building]')
    const id = cell?.dataset.building ?? null
    if (id === hover) return
    setHover(id)
    setTip(null)
    clearTimeout(timer.current)
    if (cell && id) {
      timer.current = window.setTimeout(
        () => setTip({ id, anchor: cell.getBoundingClientRect() }),
        TIP_DELAY,
      )
    }
  }

  const onMouseLeave = () => {
    setHover(null)
    setTip(null)
    clearTimeout(timer.current)
  }

  const status = (id: string) => statusOf(town, id, planned)

  return (
    <div className="build-tree" onMouseOver={onMouseOver} onMouseLeave={onMouseLeave}>
      <TreeLines list={list} planned={planned} chain={chain} />

      <ul className="build-tree__grid">
        {list.map((building, i) => (
          <Cell
            key={building.id}
            building={building}
            status={status(building.id)}
            day={order.indexOf(building.id)}
            today={today}
            chain={chain.has(building.id)}
            // на телефоне — отбивка перед каждым столбцом дерева
            columnStart={i > 0 && list[i - 1].x !== building.x}
            onTarget={() => planner.toggleTarget(building.id)}
            onBuilt={() => planner.toggleBuilt(building.id)}
            onInfo={() => setInfo(building.id)}
          />
        ))}
      </ul>

      {tip && (
        <BuildingTip anchor={tip.anchor}>
          <BuildingInfo town={town} id={tip.id} />
          {/* что сделает щелчок */}
          <p className="build-info__hint">{t.buildings.hints[status(tip.id)]}</p>
        </BuildingTip>
      )}

      {info && (
        <InfoDialog
          key={info}
          town={town}
          id={info}
          status={status(info)}
          onClose={() => setInfo(null)}
          onPlan={() => planner.toggleTarget(info)}
          onBuilt={() => planner.toggleBuilt(info)}
        />
      )}
    </div>
  )
}

type CellProps = {
  building: Building
  status: BuildingStatus
  /** день плана с нуля; -1 — постройки в плане нет */
  day: number
  today: number
  chain: boolean
  columnStart: boolean
  onTarget: () => void
  onBuilt: () => void
  onInfo: () => void
}

/**
 * Клетка: галочка «построено» в углу картинки, кнопка «i» (только без
 * наведения), сама постройка — щелчок ставит или снимает цель — и номер
 * дня плана; золотой номер — день уже на следующей неделе.
 */
function Cell({
  building,
  status,
  day,
  today,
  chain,
  columnStart,
  onTarget,
  onBuilt,
  onInfo,
}: CellProps) {
  const text = t.buildings
  const built = status === 'built'
  const statusText =
    status === 'target' ? text.statusTarget : status === 'required' ? text.statusRequired : ''
  const dayText = day >= 0 ? `, ${fill(text.dayNote, { n: String(day + 1) })}` : ''

  return (
    <li
      className={
        `build-cell build-cell--${status}` +
        (chain ? ' build-cell--chain' : '') +
        (columnStart ? ' build-cell--column-start' : '')
      }
      style={{ gridColumn: building.x + 1, gridRow: building.y + 1 }}
      data-building={building.id}
    >
      <button
        type="button"
        className="build-cell__check"
        aria-pressed={built}
        aria-label={`${built ? text.unmarkBuilt : text.markBuilt}: ${nameOf(building)}`}
        onClick={onBuilt}
      >
        ✓
      </button>
      <button
        type="button"
        className="build-cell__info"
        aria-label={`${text.info}: ${nameOf(building)}`}
        onClick={onInfo}
      >
        i
      </button>
      <button
        type="button"
        className="build-cell__body"
        aria-label={nameOf(building) + (statusText ? ` — ${statusText}` : '') + dayText}
        onClick={onTarget}
      >
        <span className="build-cell__frame">
          <img
            className="build-cell__icon"
            src={buildingIcon(building.icon)}
            alt=""
            width={62}
            height={62}
          />
        </span>
        <span className="build-cell__name">{nameOf(building)}</span>
      </button>
      {day >= 0 && (
        <span
          className={
            'build-cell__day' + (dayOf(day, today).week > 0 ? ' build-cell__day--late' : '')
          }
          aria-hidden="true"
        >
          {day + 1}
        </span>
      )}
    </li>
  )
}

type LinesProps = {
  list: Building[]
  planned: Set<string>
  chain: Set<string>
}

/**
 * Линии требований, как в дереве игры: от низа нужной постройки вниз до
 * середины зазора над зависимой, по горизонтали к ней и вниз. Все требования
 * стоят выше зависимой (это проверяет тест данных), поэтому три отрезка
 * хватает всегда.
 *
 * Положение — в CSS по номерам столбца и строки (--x, --y, --to, --span):
 * сетка тянется по ширине, и линии тянутся вместе с ней без замеров в скрипте.
 * Слои: обычные, поверх — к плану (красные), выше — цепочка под курсором.
 */
function TreeLines({ list, planned, chain }: LinesProps) {
  const byId = new Map(list.map((b) => [b.id, b]))
  const layer = (to: Building) => (chain.has(to.id) ? 2 : planned.has(to.id) ? 1 : 0)
  const edges = list
    .flatMap((to) => to.requires.map((r) => ({ from: byId.get(r)!, to, layer: layer(to) })))
    .sort((a, b) => a.layer - b.layer)
  const kind = ['base', 'plan', 'chain']

  return (
    <div className="build-tree__lines" aria-hidden="true">
      {edges.map(({ from, to, layer }) => {
        const cls = `build-line build-line--${kind[layer]}`
        const span = Math.abs(to.x - from.x)
        return (
          <span key={`${from.id}>${to.id}`}>
            <span
              className={`${cls} build-line--down`}
              style={vars({ x: from.x, y: from.y, to: to.y })}
            />
            {span > 0 && (
              <span
                className={`${cls} build-line--across`}
                style={vars({ x: Math.min(from.x, to.x), span, to: to.y })}
              />
            )}
            <span className={`${cls} build-line--stub`} style={vars({ x: to.x, to: to.y })} />
          </span>
        )
      })}
    </div>
  )
}

/** { x: 3, to: 2 } → { '--x': 3, '--to': 2 } — числа для calc() в buildings.css */
const vars = (values: Record<string, number>) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [`--${key}`, value]),
  ) as CSSProperties
