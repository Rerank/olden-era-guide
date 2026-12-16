import type { ReactNode } from 'react'
import { t } from '../i18n'
import { Disclosure } from './ui/Disclosure'
import './screen-header.css'

type Props = {
  title: string
  /** строка под заголовком: формула у калькулятора, описание у сравнения армий */
  lead: ReactNode
  /** пояснения под «Подробнее» */
  children: ReactNode
}

/** Шапка экрана: заголовок, вводная строка и раскрывающиеся пояснения к ней. */
export function ScreenHeader({ title, lead, children }: Props) {
  return (
    <header className="screen-header">
      <h1 className="screen-header__title">{title}</h1>
      <p className="screen-header__lead">{lead}</p>

      <Disclosure
        label={t.more}
        className="disclosure--inline screen-header__more"
        bodyClassName="screen-header__notes"
      >
        {children}
      </Disclosure>
    </header>
  )
}
