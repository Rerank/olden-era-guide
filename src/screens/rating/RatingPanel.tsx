import type { Metric } from '../../domain/types'
import { t } from '../../i18n'
import type { CreatureKind, OpponentChoice, RatingSort, SortKey } from './ratingTransitions'
import { METRIC_ICONS, opponentNote } from './ratingFormat'
import type { RatingGroup } from './ratingRows'
import { RatingTable } from './RatingTable'
import { Panel, PanelTitle } from '../../shared/ui/Panel'
import './rating-panel.css'

type Props = {
  metric: Metric
  /** кто соревнуется — о нём первая фраза примечания */
  kind: CreatureKind
  /** против кого посчитано — тоже в примечании */
  opponent: OpponentChoice
  weekly: boolean
  groups: RatingGroup[]
  sort: RatingSort
  onSort: (key: SortKey) => void
}

/** id заголовка: он же подпись таблицы для скринридера */
const TITLE_ID = 'rating-table-title'

/**
 * Панель рейтинга: значок и заголовок категории, таблица и примечание.
 * Выглядит как результаты калькулятора и «Итог» армий.
 */
export function RatingPanel({ metric, kind, opponent, weekly, groups, sort, onSort }: Props) {
  const titles = t.rating.categories[metric]
  const note = [
    t.rating.notePool[kind],
    t.rating.note,
    opponentNote(opponent),
    ...(weekly ? [t.rating.noteWeekly] : []),
  ]

  return (
    <Panel
      className="rating-panel"
      header={
        <>
          <div className="rating-panel__heading">
            <img className="rating-panel__icon" src={METRIC_ICONS[metric]} alt="" />
            <PanelTitle id={TITLE_ID}>{weekly ? titles.tableWeekly : titles.table}</PanelTitle>
          </div>
        </>
      }
    >
      <div className="rating-panel__scroll">
        {groups.length > 0 ? (
          <RatingTable
            groups={groups}
            metric={metric}
            weekly={weekly}
            sort={sort}
            onSort={onSort}
            labelledBy={TITLE_ID}
          />
        ) : (
          // Защита на случай новых данных: сейчас в каждом ранге есть
          // все фракции, и фильтры пустоты не дают
          <p className="rating-panel__empty">{t.rating.empty}</p>
        )}
      </div>

      <p className="rating-panel__note">{note.join(' ')}</p>
    </Panel>
  )
}
