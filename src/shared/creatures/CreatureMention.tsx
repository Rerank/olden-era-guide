import type { ReactNode } from 'react'
import type { CreatureTemplate } from '../../data/creatures'
import { fill, lang, t } from '../../i18n'
import { ROMAN } from '../roman'
import { WikiMention } from '../wiki/WikiMention'
import { creatureIcon } from './creatureIcons'
import { damageText, detailsOf, factionName } from './creatures'

/**
 * Упоминание существа — ссылка на него в разделе «Существа» и мини-карточка:
 * фракция, ранг и характеристики. Без children — имя существа текстом; с ними —
 * своё содержимое, например портрет отряда охраны: тогда имя для скринридера —
 * в label.
 */
export function CreatureMention({
  creature,
  label,
  className = 'wiki-mention--bare',
  children,
}: {
  creature: CreatureTemplate
  label?: string
  className?: string
  children?: ReactNode
}) {
  const names = t.creatures.lineColumns
  const { initiative, speed } = detailsOf(creature)

  return (
    <WikiMention
      to="creatures"
      id={creature.id}
      label={label}
      className={className}
      preview={
        <>
          <div className="wiki-preview__head wiki-preview__head--plain">
            <img
              className="wiki-preview__icon wiki-preview__icon--square"
              src={creatureIcon(creature.id)}
              alt=""
            />
            <div>
              <p className="wiki-preview__name">{creature.name[lang]}</p>
              <p className="wiki-preview__meta">
                {factionName(creature)} ·{' '}
                {fill(t.creatures.tierGroup, { tier: ROMAN[creature.tier - 1] })}
              </p>
            </div>
          </div>
          <p className="wiki-preview__text">
            {[
              [names.attack[1], creature.attack],
              [names.defense[1], creature.defense],
              [names.damage[1], damageText(creature)],
              [names.hp[1], creature.hp],
              [names.initiative[1], initiative],
              [names.speed[1], speed],
            ]
              // неразрывный пробел: число не уходит от подписи на другую строку
              .map(([name, value]) => `${name}\u00a0${value}`)
              .join(' · ')}
          </p>
        </>
      }
    >
      {children ?? creature.name[lang]}
    </WikiMention>
  )
}
