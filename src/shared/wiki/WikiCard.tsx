import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { fill, t } from '../../i18n'
import { Button } from '../ui/Button'
import '../ui/panel.css'
import './wiki-card.css'
import './wiki-text.css'

type Props = {
  /** выбранный объект: сменился — новая карточка начинается сверху */
  selectedId: string
  /** место выбранного в списке под фильтрами; -1 — фильтры его прячут */
  index: number
  total: number
  /** «Предыдущее заклинание» — подписи стрелок у каждого раздела свои */
  prevLabel: string
  nextLabel: string
  onStep: (delta: 1 | -1) => void
  /** «К списку» — только когда карточка открыта поверх списка */
  onClose: () => void
  children: ReactNode
}

/**
 * Карточка объекта: полоса с местом в списке и стрелками, под ней — содержимое
 * раздела. На ПК стоит рядом со списком и не уезжает при его прокрутке,
 * на узком экране открывается поверх списка с кнопкой «К списку».
 */
export function WikiCard({
  selectedId,
  index,
  total,
  prevLabel,
  nextLabel,
  onStep,
  onClose,
  children,
}: Props) {
  const ref = useRef<HTMLElement>(null)

  // у карточки своя прокрутка: листаешь — следующая начинается сверху,
  // даже если прошлую прокрутили
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = 0
  }, [selectedId])

  return (
    <article ref={ref} className="panel wiki-card">
      <div className="wiki-card__bar">
        <Button variant="small" quiet className="wiki-card__back" onClick={onClose}>
          {t.wiki.back}
        </Button>
        <span className="wiki-card__position">
          {index >= 0
            ? fill(t.wiki.position, { index: String(index + 1), total: String(total) })
            : t.wiki.outside}
        </span>
        <span className="wiki-card__arrows">
          <Button
            variant="small"
            quiet
            className="wiki-card__arrow"
            aria-label={prevLabel}
            title={`${prevLabel} (↑)`}
            onClick={() => onStep(-1)}
          >
            ‹
          </Button>
          <Button
            variant="small"
            quiet
            className="wiki-card__arrow"
            aria-label={nextLabel}
            title={`${nextLabel} (↓)`}
            onClick={() => onStep(1)}
          >
            ›
          </Button>
        </span>
      </div>

      <div className="wiki-card__content">{children}</div>
    </article>
  )
}
