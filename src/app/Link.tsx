import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { hrefOf, navigate, type Query } from './router'
import type { Screen } from './routes'
import { preloadScreen } from './screenComponents'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** на какой экран ведёт */
  to: Screen
  /** параметры адреса: объект раздела справочника, { id: 'fireball' } */
  query?: Query
  /** что положить в history.state при переходе — см. navigate */
  state?: unknown
}

/**
 * Ссылка на экран — настоящая: у экрана свой адрес, поэтому Ctrl-клик
 * и средняя кнопка открывают его в новой вкладке, как на любом сайте.
 * Обычный клик перехватывается: экран переключается без перезагрузки.
 *
 * Код экрана начинает грузиться, как только на ссылку навели указатель
 * (или коснулись её, или поставили на неё фокус): между наведением
 * и щелчком проходят сотни миллисекунд — к щелчку экран обычно готов.
 */
export function Link({ to, query, state, onClick, onPointerEnter, onFocus, ...rest }: Props) {
  const onLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    // клик с модификатором или не левой кнопкой — пусть браузер откроет вкладку сам
    const modified = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
    if (event.defaultPrevented || event.button !== 0 || modified) return

    event.preventDefault()
    navigate(to, { query, state })
  }

  return (
    <a
      href={hrefOf(to, query)}
      onClick={onLinkClick}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        preloadScreen(to)
      }}
      onFocus={(event) => {
        onFocus?.(event)
        preloadScreen(to)
      }}
      {...rest}
    />
  )
}
