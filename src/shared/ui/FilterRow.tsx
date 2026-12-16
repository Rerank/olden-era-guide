import type { ReactNode } from 'react'
import { t } from '../../i18n'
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

type MultiChoiceProps<T> = {
  /** id подписи: по нему группа кнопок получает своё имя */
  id: string
  label: string
  options: Array<{ value: T; label: string }>
  /** выбранные значения; пусто — «Все» */
  selected: T[]
  onToggle: (value: T) => void
  onAll: () => void
}

/**
 * Множественный выбор кнопками: клик включает или выключает значение,
 * «Все» сбрасывает выбор. Когда выбор снова становится «Все» (снято
 * последнее значение), решают переходы состояния экрана.
 */
export function MultiChoice<T extends string | number>({
  id,
  label,
  options,
  selected,
  onToggle,
  onAll,
}: MultiChoiceProps<T>) {
  return (
    <FilterRow id={id} label={label}>
      <Chip pressed={selected.length === 0} onClick={onAll}>
        {t.all}
      </Chip>
      {options.map((option) => (
        <Chip
          key={option.value}
          pressed={selected.includes(option.value)}
          onClick={() => onToggle(option.value)}
        >
          {option.label}
        </Chip>
      ))}
    </FilterRow>
  )
}
