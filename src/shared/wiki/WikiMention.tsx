import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from '../../app/Link'
import type { Query } from '../../app/router'
import type { Screen } from '../../app/routes'
import { HOVER, matches } from '../media'
import { CARD_STATE } from './useWikiSelection'
import './wiki-mention.css'

type Props = {
  /** раздел объекта */
  to: Screen
  id: string
  /** ещё параметры адреса: поднавык, который подсветить в карточке навыка */
  query?: Query
  icon?: string
  /** квадратная иконка со скруглёнными углами — у навыков; круглые медальоны — без неё */
  square?: boolean
  /**
   * Ссылка одной иконкой, крупнее, без текста — значки заклинаний свитка.
   * Тогда label — её имя для скринридера
   */
  label?: string
  /** свой класс ссылки — когда она стоит не в тексте, а строкой списка */
  className?: string
  /** мини-карточка при наведении */
  preview: ReactNode
  children?: ReactNode
}

/**
 * Упоминание объекта в тексте — ссылка с иконкой: «Паутина» в описании
 * заклинания, навык в карточке героя. Ведёт к объекту в его разделе — как
 * переход: «Назад» вернёт. При наведении мышью всплывает мини-карточка,
 * чтобы узнать главное, не уходя со страницы.
 */
export function WikiMention({
  to,
  id,
  query,
  icon,
  square,
  label,
  className,
  preview,
  children,
}: Props) {
  // где ссылка на экране, пока над ней мышь; null — мини-карточки нет
  const [anchor, setAnchor] = useState<DOMRect | null>(null)

  return (
    <>
      <Link
        to={to}
        query={{ id, ...query }}
        state={CARD_STATE}
        className={['wiki-mention', label && 'wiki-mention--icon', className]
          .filter(Boolean)
          .join(' ')}
        aria-label={label}
        onMouseEnter={(event) => {
          if (matches(HOVER)) setAnchor(event.currentTarget.getBoundingClientRect())
        }}
        onMouseLeave={() => setAnchor(null)}
        onClick={() => setAnchor(null)}
      >
        {icon && (
          <img
            className={'wiki-mention__icon' + (square ? ' wiki-mention__icon--square' : '')}
            src={icon}
            alt=""
          />
        )}
        {children}
      </Link>

      {anchor && <WikiPreview anchor={anchor}>{preview}</WikiPreview>}
    </>
  )
}

/**
 * Мини-карточка: под ссылкой, а если снизу тесно — над ней, и не дальше
 * краёв окна. Висит поверх всего, в конце страницы, — иначе её обрезала бы
 * прокрутка карточки, в которой стоит ссылка. Только для глаз: всё
 * важное скринридер прочтёт в самой ссылке.
 */
function WikiPreview({ anchor, children }: { anchor: DOMRect; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  // размер известен только после отрисовки — место считаем до того, как кадр покажут
  useLayoutEffect(() => {
    const preview = ref.current
    if (!preview) return

    const width = preview.offsetWidth
    const height = preview.offsetHeight
    const left = Math.min(Math.max(8, anchor.left), innerWidth - width - 8)
    const below = anchor.bottom + 8 + height < innerHeight
    const top = below ? anchor.bottom + 8 : anchor.top - height - 8

    preview.style.left = `${left + scrollX}px`
    preview.style.top = `${top + scrollY}px`
  }, [anchor])

  return createPortal(
    <div ref={ref} className="wiki-preview" aria-hidden="true">
      {children}
    </div>,
    document.body,
  )
}
