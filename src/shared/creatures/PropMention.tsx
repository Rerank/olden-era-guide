import { useContext } from 'react'
import type { CreatureProperty } from '../../data/types'
import { fill, t } from '../../i18n'
import { count } from '../plural'
import { WikiMention } from '../wiki/WikiMention'
import { FAMILY_COUNT } from './creatures'
import { plainText } from './creatureMarkup'
import { ShowFamilyContext } from './showFamily'
import { nameOf } from '../names'

/**
 * Упоминание свойства существ: не переход, а фильтр списка «у кого ещё
 * это свойство». Мини-карточка — текст свойства и сколько у кого.
 */
export function PropMention({ prop, children }: { prop: CreatureProperty; children?: string }) {
  const showFamily = useContext(ShowFamilyContext)
  const total = FAMILY_COUNT.get(prop.family) ?? 0

  return (
    <WikiMention
      action={() => showFamily(prop.family)}
      preview={
        <>
          <div className="wiki-preview__head wiki-preview__head--text">
            <div>
              <p className="wiki-preview__name">{nameOf(prop)}</p>
              <p className="wiki-preview__meta">
                {fill(t.creatures.propPreview, { count: count(total, t.creatures.count) })}
              </p>
            </div>
          </div>
          <p className="wiki-preview__text">{plainText(prop.text)}</p>
        </>
      }
    >
      {children ?? nameOf(prop)}
    </WikiMention>
  )
}
