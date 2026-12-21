import { HEROES } from '../../data/heroes'
import type { Hero } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { HERO_FACTIONS, HERO_TYPES, heroIcon } from '../../shared/heroes/heroes'
import { count } from '../../shared/plural'
import { WikiGroup, WikiList, WikiListEmpty, WikiRow } from '../../shared/wiki/WikiList'
import { nameOf } from '../../shared/names'
import { stripMarks } from '../../shared/wiki/marks'

type Props = {
  /** герои под фильтрами, в порядке списка */
  visible: Hero[]
  selectedId: string
  onSelect: (id: string) => void
  onReset: () => void
}

/**
 * Список героев по фракциям, внутри фракции — сначала воины, потом маги.
 * В строке портрет, имя и специализация: в игре героя выбирают по ней.
 */
export function HeroList({ visible, selectedId, onSelect, onReset }: Props) {
  const total = HEROES.length

  return (
    <WikiList
      title={t.heroes.title}
      count={
        visible.length === total
          ? count(total, t.heroes.count)
          : fill(t.wiki.filtered, { shown: String(visible.length), total: String(total) })
      }
    >
      {visible.length === 0 ? (
        <WikiListEmpty text={t.heroes.empty} onReset={onReset} />
      ) : (
        HERO_FACTIONS.map((faction) => {
          const inFaction = visible.filter((hero) => hero.faction === faction.id)
          if (inFaction.length === 0) return null

          return (
            <WikiGroup key={faction.id} title={faction.name[lang]} count={inFaction.length}>
              {HERO_TYPES.map((type) => {
                const heroes = inFaction.filter((hero) => hero.type === type)
                if (heroes.length === 0) return null

                return (
                  <div key={type}>
                    <h4 className="hero-subgroup">{t.heroes.types[type].plural}</h4>
                    {heroes.map((hero) => (
                      <WikiRow
                        key={hero.id}
                        className="hero-row"
                        selected={hero.id === selectedId}
                        onSelect={() => onSelect(hero.id)}
                        icon={heroIcon(hero.portrait)}
                        iconClassName="hero-row__portrait"
                        name={nameOf(hero)}
                        effect={
                          <>
                            <span className="hero-row__spec">{nameOf(hero.spec)}</span> —{' '}
                            {stripMarks(hero.spec.effect)}
                          </>
                        }
                      />
                    ))}
                  </div>
                )
              })}
            </WikiGroup>
          )
        })
      )}
    </WikiList>
  )
}
