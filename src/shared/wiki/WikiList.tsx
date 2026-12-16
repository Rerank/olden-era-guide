import { useEffect, useRef, type ReactNode } from 'react'
import { t } from '../../i18n'
import { matches, NARROW } from '../media'
import { Button } from '../ui/Button'
import { Panel, PanelTitle } from '../ui/Panel'
import './wiki-list.css'

type ListProps = {
  title: string
  /** «57 заклинаний» или «12 из 57» */
  count: string
  /** подписи столбцов над числами строк; нет столбцов — нет и подписей */
  columns?: ReactNode
  /** модификатор подписей: у раздела свои ширины столбцов */
  columnsClassName?: string
  /** группы WikiGroup или WikiListEmpty */
  children: ReactNode
}

/** Список раздела: заголовок и число объектов, подписи столбцов, группы строк. */
export function WikiList({ title, count, columns, columnsClassName, children }: ListProps) {
  return (
    <Panel
      className="wiki-list"
      aria-labelledby="wiki-list-title"
      headerClassName="wiki-list__header"
      header={
        <>
          <PanelTitle id="wiki-list-title">{title}</PanelTitle>
          <p className="wiki-list__meta">{count}</p>
        </>
      }
    >
      {columns && (
        <div className={'wiki-list__columns ' + (columnsClassName ?? '')} aria-hidden="true">
          {columns}
        </div>
      )}
      <div className="wiki-list__body">{children}</div>
    </Panel>
  )
}

/** Под фильтры не подошло ничего: что случилось и как вернуть всё. */
export function WikiListEmpty({ text, onReset }: { text: string; onReset: () => void }) {
  return (
    <div className="wiki-list__empty">
      <p>{text}</p>
      <Button variant="small" quiet onClick={onReset}>
        {t.wiki.resetFilters}
      </Button>
    </div>
  )
}

/** Группа строк: школа магии, категория навыков, слот артефакта. */
export function WikiGroup({
  title,
  mark,
  count,
  children,
}: {
  title: string
  /** значок перед названием — ромб школы */
  mark?: ReactNode
  count: number
  children: ReactNode
}) {
  return (
    <section className="wiki-group" aria-label={title}>
      <h3 className="wiki-group__title">
        {mark}
        {title}
        <span className="wiki-group__count">{count}</span>
      </h3>
      {children}
    </section>
  )
}

type RowProps = {
  selected: boolean
  onSelect: () => void
  /** модификатор раздела: свои столбцы справа, своя иконка */
  className: string
  icon?: string
  /** свой вид иконки: портрет героя — в рамке со скруглёнными углами */
  iconClassName?: string
  /** название и метки рядом с ним */
  name: ReactNode
  /** первая фраза описания — чтобы карточку часто и открывать не пришлось */
  effect: ReactNode
  /** столбцы справа: ранг, мана, редкость */
  children?: ReactNode
}

/**
 * Строка списка — кнопка: щелчок выбирает объект. Выбранная отмечена чертой
 * слева и, когда выбор пришёл со стрелок или по ссылке, прокручивается в поле
 * зрения — на ПК: на узком экране поверх списка открыта карточка.
 */
export function WikiRow({
  selected,
  onSelect,
  className,
  icon,
  iconClassName,
  name,
  effect,
  children,
}: RowProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const wasSelected = useRef(selected)

  useEffect(() => {
    // только когда строка стала выбранной, а не при первом показе списка:
    // иначе открытие раздела прокручивало бы страницу
    if (selected && !wasSelected.current && !matches(NARROW)) {
      ref.current?.scrollIntoView({ block: 'nearest' })
    }
    wasSelected.current = selected
  }, [selected])

  return (
    <button
      ref={ref}
      type="button"
      className={`wiki-row ${className}` + (selected ? ' wiki-row--selected' : '')}
      aria-current={selected}
      onClick={onSelect}
    >
      {/* без иконки место под неё остаётся: иначе текст встал бы в её узкий столбец */}
      {icon ? (
        <img
          className={'wiki-row__icon' + (iconClassName ? ` ${iconClassName}` : '')}
          src={icon}
          alt=""
          loading="lazy"
          width={40}
          height={40}
        />
      ) : (
        <span className="wiki-row__icon" aria-hidden="true" />
      )}
      <span className="wiki-row__main">
        <span className="wiki-row__name">{name}</span>
        <span className="wiki-row__effect">{effect}</span>
      </span>
      {children}
    </button>
  )
}
