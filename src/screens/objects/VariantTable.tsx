import type { ObjectVariant } from '../../data/types'
import { t } from '../../i18n'
import { chanceText } from '../../shared/objects/objects'
import { GuardRow } from './GuardRow'
import { Rewards } from './Rewards'

/**
 * Варианты объекта: шанс, охрана, награда. Столбца охраны нет, когда её нет или
 * она у всех вариантов одна, — тогда карточка показывает её над таблицей.
 */
export function VariantTable({
  variants,
  showGuard,
}: {
  variants: ObjectVariant[]
  showGuard: boolean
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
          <div key={i} className="object-variants__row">
            <span className="object-variants__chance">{chanceText(variant, variants)}</span>
            {showGuard && (
              <div className="object-variants__cell">
                <GuardRow guard={variant.guard!} />
              </div>
            )}
            <div className="object-variants__cell">
              <Rewards rewards={variant.rewards} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
