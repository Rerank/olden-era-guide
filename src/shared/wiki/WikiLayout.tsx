import type { ReactNode } from 'react'
import { t } from '../../i18n'
import { Panel } from '../ui/Panel'
import './wiki-layout.css'

/**
 * Раздел справочника: панель фильтров, под ней список и карточка рядом.
 * На узком экране список во всю ширину, а карточка — поверх него на весь
 * экран, когда открыта (cardOpen).
 */
export function WikiLayout({
  filters,
  list,
  card,
  cardOpen,
}: {
  /** строки фильтров — FilterRow */
  filters: ReactNode
  /** WikiList */
  list: ReactNode
  /** WikiCard */
  card: ReactNode
  cardOpen: boolean
}) {
  return (
    <>
      <Panel className="wiki-filters" aria-label={t.wiki.filters}>
        {filters}
      </Panel>

      <div className={'wiki' + (cardOpen ? ' wiki--card-open' : '')}>
        {list}
        {card}
      </div>
    </>
  )
}
