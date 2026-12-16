import { SPELLS } from '../../data/spells'
import { fill, t } from '../../i18n'
import { ROMAN } from '../roman'
import { spellIcon } from '../spells/spellIcons'
import { normalizeName, type SearchEntry } from './search'

/**
 * Всё, что находит поиск по справочнику, — записи из данных разделов.
 *
 * Модуль тянет за собой данные всех разделов, поэтому шапка грузит его
 * лениво, при первом открытии поиска (SiteSearch.tsx): калькулятору
 * справочник не нужен, пока его не ищут.
 *
 * Новый раздел добавляет сюда свои записи, а свой вид — в SEARCH_TYPES
 * в search.ts.
 */
export const SEARCH_ENTRIES: SearchEntry[] = [
  ...SPELLS.map((spell): SearchEntry => ({
    type: 'spell',
    screen: 'spells',
    query: { id: spell.id },
    title: spell.ru,
    icon: spellIcon(spell.icon),
    meta: fill(t.search.meta.spell, {
      rank: ROMAN[spell.rank - 1],
      mana: String(spell.mana),
    }),
    name: normalizeName(`${spell.ru} ${spell.en}`),
    text: [...spell.levels, spell.masterful].filter(Boolean).join(' · '),
  })),
]
