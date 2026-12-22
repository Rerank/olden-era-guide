import { ARENAS } from '../../data/objects'
import type { ArenaId, Cell, Troop } from '../../data/types'
import { lang, t } from '../../i18n'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { CreatureMention } from '../../shared/creatures/CreatureMention'
import { creatureById } from '../../shared/creatures/creatures'
import { Button } from '../../shared/ui/Button'
import { RichText } from '../../shared/wiki/RichText'
import './placement.css'

/*
 * Поле боя из шестиугольников вершиной вверх. Единица длины — ширина клетки. Чётные
 * строки (счёт с нуля) сдвинуты вправо на полклетки и на одну клетку короче — как в игре.
 */
const COLUMNS = 13
const ROWS = 11
const SIDE = 1 / Math.sqrt(3)
const HEIGHT = SIDE * (1.5 * (ROWS - 1) + 2)

const centerOf = ([column, row]: Cell) => ({
  x: column + (row % 2 ? 0.5 : 1),
  y: SIDE * (1.5 * row + 1),
})

/** Контуры клеток одной строкой для <path>. Клетка чуть меньше места под неё — виден зазор. */
const cellsPath = (cells: Cell[]) =>
  cells
    .map((cell) => {
      const { x, y } = centerOf(cell)
      const corners = [30, 90, 150, 210, 270, 330].map((degrees) => {
        const angle = (degrees * Math.PI) / 180
        const radius = SIDE * 0.94
        return `${(x + radius * Math.cos(angle)).toFixed(3)} ${(y + radius * Math.sin(angle)).toFixed(3)}`
      })
      return `M${corners.join('L')}Z`
    })
    .join('')

const FIELD = cellsPath(
  Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: row % 2 ? COLUMNS : COLUMNS - 1 }, (_, column): Cell => [column, row]),
  ).flat(),
)

/**
 * Расстановка в бою за объект: портреты охраны на её клетках и клетки, куда игрок
 * ставит свои отряды. Сетка — картинка, портреты лежат поверх неё ссылками на существ.
 */
export function Placement({ arena, guard }: { arena: ArenaId; guard: Troop[] }) {
  const { hero, tactics, guard: cellsByCount } = ARENAS[arena]
  const cells = cellsByCount[guard.length]

  return (
    <div className="placement">
      <div className="placement__field">
        <svg className="placement__grid" viewBox={`0 0 ${COLUMNS} ${HEIGHT}`} aria-hidden="true">
          <path className="placement__cells" d={FIELD} />
          <path className="placement__cells placement__cells--hero" d={cellsPath(hero)} />
        </svg>
        <ul className="placement__units" aria-label={t.objects.placement}>
          {guard.map(([id, amount], i) => {
            const creature = creatureById(id)
            const { x, y } = centerOf(cells[i])
            return (
              <li
                key={i}
                className="placement__unit"
                style={{ left: `${(x / COLUMNS) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
              >
                <CreatureMention
                  creature={creature}
                  label={`${creature.name[lang]}, ${amount}`}
                  className="placement__link"
                >
                  <span className="placement__portrait">
                    <img src={creatureIcon(id)} alt="" />
                  </span>
                  <span className="placement__count">{amount.toLocaleString(lang)}</span>
                </CreatureMention>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="placement__legend">
        <span className="placement__key" aria-hidden="true" />
        <span>
          <RichText text={tactics ? t.objects.heroCellsWider : t.objects.heroCells} />
        </span>
      </p>
    </div>
  )
}

/** Кнопка под охраной варианта. На значке три клетки поля, красная — отряд охраны. */
export function PlacementToggle({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <Button
      variant="small"
      quiet
      className="placement-toggle"
      aria-expanded={open}
      onClick={onClick}
    >
      <svg className="placement-toggle__icon" viewBox="0.5 0 2 2.02" aria-hidden="true">
        <path
          d={cellsPath([
            [0, 0],
            [1, 1],
          ])}
        />
        <path className="placement-toggle__guard" d={cellsPath([[1, 0]])} />
      </svg>
      {t.objects.placement}
      <span className="placement-toggle__chevron" aria-hidden="true">
        ▼
      </span>
    </Button>
  )
}
