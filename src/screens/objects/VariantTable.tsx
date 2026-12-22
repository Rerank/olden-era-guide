import { useLayoutEffect, useRef, useState } from 'react'
import type { ArenaId, ObjectVariant } from '../../data/types'
import { t } from '../../i18n'
import { chanceText } from '../../shared/objects/objects'
import { revealInCard } from '../../shared/wiki/revealInCard'
import { GuardRow } from './GuardRow'
import { Placement, PlacementToggle } from './Placement'
import { Rewards } from './Rewards'

/**
 * Варианты объекта: шанс, охрана, награда. Столбца охраны нет, когда её нет или
 * она у всех вариантов одна, — тогда карточка показывает её над таблицей.
 * С arena под охраной стоит кнопка: она раскрывает поле боя этого варианта.
 */
export function VariantTable({
  variants,
  showGuard,
  arena,
}: {
  variants: ObjectVariant[]
  showGuard: boolean
  arena?: ArenaId
}) {
  return (
    <div className="object-table">
      <div className={'object-variants' + (showGuard ? '' : ' object-variants--no-guard')}>
        <div className="object-variants__head" aria-hidden="true">
          <span>{t.objects.chance}</span>
          {showGuard && <span>{t.objects.guard}</span>}
          <span>{t.objects.reward}</span>
        </div>
        {variants.map((variant, i) => (
          <VariantRow
            key={i}
            variant={variant}
            chance={chanceText(variant, variants)}
            showGuard={showGuard}
            arena={arena}
          />
        ))}
      </div>
    </div>
  )
}

function VariantRow({
  variant: { guard = [], rewards },
  chance,
  showGuard,
  arena,
}: {
  variant: ObjectVariant
  chance: string
  showGuard: boolean
  arena?: ArenaId
}) {
  const [open, setOpen] = useState(false)
  const rowRef = useRef<HTMLDivElement>(null)

  // у нижних вариантов поле раскрылось бы за краем карточки
  useLayoutEffect(() => {
    if (open) revealInCard(rowRef.current!, 'nearest')
  }, [open])

  return (
    <div ref={rowRef} className="object-variants__row">
      <span className="object-variants__chance">{chance}</span>
      {showGuard && (
        <div className="object-variants__guard">
          <GuardRow guard={guard} />
          {arena && <PlacementToggle open={open} onClick={() => setOpen(!open)} />}
        </div>
      )}
      <div className="object-variants__reward">
        <Rewards rewards={rewards} />
      </div>
      {arena && open && (
        <div className="object-variants__placement">
          <Placement arena={arena} guard={guard} />
        </div>
      )}
    </div>
  )
}
