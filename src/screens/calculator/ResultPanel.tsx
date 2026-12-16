import type { ReactNode } from 'react'
import { Panel, PanelTitle } from '../../shared/ui/Panel'
import './result-panel.css'

type Props = {
  title: string
  /** кнопка «Закрепить» или «Открепить» */
  action: ReactNode
  pinned?: boolean
  /** одна карточка: ответного удара нет — тогда она занимает всю ширину */
  single?: boolean
  /** панель только что появилась: играет анимация появления */
  entering?: boolean
  /** панель уходит: доигрывает анимацию и вот-вот исчезнет */
  leaving?: boolean
  children: ReactNode
}

export function ResultPanel({ title, action, pinned, single, entering, leaving, children }: Props) {
  const className = [
    'result-panel',
    pinned && 'result-panel--pinned',
    entering && 'result-panel--entering',
    leaving && 'result-panel--leaving',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Panel
      className={className}
      header={
        <>
          <PanelTitle>{title}</PanelTitle>
          {action}
        </>
      }
    >
      <div className={'result-panel__body' + (single ? ' result-panel__body--single' : '')}>
        {children}
      </div>
    </Panel>
  )
}
