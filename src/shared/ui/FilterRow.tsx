import type { ReactNode } from 'react'
import { Button } from './Button'
import './filter-row.css'

type Props = {
  /** id подписи: по нему группа кнопок получает своё имя */
  id: string
  label: string
  /** кнопки выбора — Chip */
  children: ReactNode
}

/**
 * Строка фильтра: подпись и группа кнопок выбора. Строки идут столбиком
 * и разделены пунктиром; до 900px подпись встаёт над кнопками.
 */
export function FilterRow({ id, label, children }: Props) {
  return (
    <div className="filter-row">
      <span className="filter-row__label" id={id}>
        {label}
      </span>
      <div className="filter-row__chips" role="group" aria-labelledby={id}>
        {children}
      </div>
    </div>
  )
}

type ChipProps = {
  pressed: boolean
  onClick: () => void
  children: ReactNode
}

/** Кнопка выбора в строке фильтра: выбранная — красная, остальные — тихие. */
export function Chip({ pressed, onClick, children }: ChipProps) {
  return (
    <Button variant="small" quiet={!pressed} aria-pressed={pressed} onClick={onClick}>
      {children}
    </Button>
  )
}
