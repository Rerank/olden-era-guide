import type { Metric, RatingSummary as Summary, SummaryCell } from '../../domain/types'
import { t } from '../../i18n'
import type { CreatureKind } from './ratingTransitions'
import { ROMAN } from '../../shared/roman'
import { factionName, formatAverage } from './ratingFormat'
import { Panel, PanelTitle } from '../../shared/ui/Panel'
import './rating-summary.css'

type Props = {
  summary: Summary
  metric: Metric
  /** среди кого считана сводка — видно в шапке, если выбраны не все */
  kind: CreatureKind
  weekly: boolean
  /** пример под сводкой: как получилось число в ячейке — см. summaryExample */
  example: string | null
  /** выбраны не все фракции: лучшая и худшая — среди показанных, и примечание говорит об этом */
  someFactions: boolean
}

/** Прочерк вместо доли, если у фракции нет существ этого ранга: ноль читался бы как результат. */
const NO_VALUE = '—'

const cellClass = (cell: SummaryCell | null) =>
  [
    'rating-summary__cell',
    cell?.best && 'rating-summary__cell--best',
    cell?.worst && 'rating-summary__cell--worst',
  ]
    .filter(Boolean)
    .join(' ')

/**
 * Сводка по фракциям: в ячейке — средний % от лидера у существ фракции
 * в ранге, справа — среднее по рангам, фракции — по нему. Следует
 * за категорией, видом существ и приростом; ранг и фракция выбирают
 * столбцы и строки. Под таблицей — пример на живых числах.
 *
 * Показывается, только когда сравнивать есть что, — это решает экран.
 * На узком экране ранги прокручиваются вбок, а фракция и «Среднее»
 * закреплены по краям.
 */
export function RatingSummary({ summary, metric, kind, weekly, example, someFactions }: Props) {
  const category = t.rating.categories[metric]
  const aside = [
    t.rating.summaryAside,
    weekly ? category.summaryWeekly : category.summary,
    ...(kind === 'all' ? [] : [t.rating.summaryKinds[kind]]),
  ]

  return (
    <Panel
      className="rating-summary"
      headerClassName="rating-summary__header"
      header={
        <>
          <PanelTitle>{t.rating.summaryTitle}</PanelTitle>
          <span className="rating-summary__aside">{aside.join(' · ')}</span>
        </>
      }
    >
      <div className="rating-summary__scroll">
        <table className="rating-summary__table">
          <thead>
            <tr>
              <th className="rating-summary__head rating-summary__head--label" scope="col">
                {t.rating.faction}
              </th>
              {summary.tiers.map((tier) => (
                <th key={tier} className="rating-summary__head" scope="col">
                  {ROMAN[tier - 1]}
                </th>
              ))}
              <th className="rating-summary__head rating-summary__head--average" scope="col">
                {t.rating.summaryAverage}
              </th>
            </tr>
          </thead>

          <tbody>
            {summary.rows.map((row) => (
              <tr key={row.faction}>
                <th className="rating-summary__label" scope="row">
                  {factionName(row.faction)}
                </th>
                {row.cells.map((cell, i) => (
                  <td key={summary.tiers[i]} className={cellClass(cell)}>
                    {cell ? formatAverage(cell.share) : NO_VALUE}
                  </td>
                ))}
                <td className="rating-summary__cell rating-summary__cell--average">
                  {formatAverage(row.average)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="rating-summary__note">
        {[
          t.rating.summaryNote,
          example,
          someFactions ? t.rating.summaryBestSelected : t.rating.summaryBest,
        ]
          .filter(Boolean)
          .join(' ')}
      </p>
    </Panel>
  )
}
