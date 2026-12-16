import type { HTMLAttributes, ReactNode } from 'react'
import './panel.css'

type Props = HTMLAttributes<HTMLElement> & {
  /** содержимое шапки: заголовок PanelTitle и то, что стоит рядом с ним */
  header?: ReactNode
  /** свой класс шапки — когда экрану нужна своя раскладка в ней */
  headerClassName?: string
}

const join = (...names: Array<string | undefined>) => names.filter(Boolean).join(' ')

/**
 * Панель — «лист бумаги» проекта: фон, рамка и офсетная тень, сверху может
 * быть шапка с заголовком. На ней строятся панели всех экранов — результат
 * калькулятора, армии, фильтры, таблица и сводка рейтинга: свой блок экрана
 * передаётся в className, своё содержимое — внутри.
 *
 * Стили экрана подключаются после стилей панели — компонент экрана
 * импортирует Panel раньше своего CSS, — поэтому могут их уточнять.
 */
export function Panel({ header, headerClassName, className, children, ...rest }: Props) {
  return (
    <section className={join('panel', className)} {...rest}>
      {header && <header className={join('panel__header', headerClassName)}>{header}</header>}
      {children}
    </section>
  )
}

/** Заголовок панели — прописными с разрядкой: «Итог», «Армия I», «Сводка по фракциям». */
export function PanelTitle({ className, children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={join('panel__title', className)} {...rest}>
      {children}
    </h2>
  )
}
