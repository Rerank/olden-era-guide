import type { Troop } from '../../data/types'
import { lang } from '../../i18n'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { CreatureMention } from '../../shared/creatures/CreatureMention'
import { creatureById } from '../../shared/creatures/creatures'

/**
 * Охрана — ряд портретов с численностью, слева направо, как в окне игры «Объект
 * охраняется!»: сравнив его с карточкой, вариант и награду узнают до боя. Портрет —
 * ссылка на существо, имя — в мини-карточке.
 */
export function GuardRow({ guard }: { guard: Troop[] }) {
  return (
    <ul className="object-guard">
      {guard.map(([id, amount], i) => {
        const creature = creatureById(id)
        return (
          // один и тот же отряд стоит в ряду дважды — ключ с его местом
          <li key={`${id}-${i}`}>
            <CreatureMention
              creature={creature}
              label={`${creature.name[lang]}, ${amount}`}
              className="object-guard__link"
            >
              <img
                className="object-guard__icon"
                src={creatureIcon(id)}
                alt=""
                width={42}
                height={42}
              />
              <span className="object-guard__count">{amount.toLocaleString(lang)}</span>
            </CreatureMention>
          </li>
        )
      })}
    </ul>
  )
}
