import { CREATURE_TEMPLATES, FACTIONS, type CreatureTemplate } from '../../data/creatures'
import { fill, lang, t } from '../../i18n'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { abilitiesOf, attackGroup, moveOf, propsOf, TIERS } from '../../shared/creatures/creatures'
import { count } from '../../shared/plural'
import { ROMAN } from '../../shared/roman'
import { WikiGroup, WikiList, WikiListEmpty, WikiRow } from '../../shared/wiki/WikiList'
import { nameOf } from '../../shared/names'

type Props = {
  /** существа под фильтрами, в порядке списка */
  visible: CreatureTemplate[]
  selectedId: string
  onSelect: (id: string) => void
  onReset: () => void
}

/** Строка под именем: тип атаки, передвижение и общие свойства. */
function roleLine(creature: CreatureTemplate) {
  const move = moveOf(creature)
  return [
    t.creatures.attackGroups[attackGroup(creature)],
    ...(move ? [nameOf(move).toLocaleLowerCase(lang)] : []),
    ...propsOf(creature).map((prop) => nameOf(prop)),
  ].join(' · ')
}

/** Собственные способности — именами, без повторов. */
const ownNames = (creature: CreatureTemplate) =>
  [...new Set(abilitiesOf(creature).map((ability) => nameOf(ability)))].join(', ')

/**
 * Прирост ранга фракции — одинаков у всего ранга; у нейтралов его нет.
 * Берётся из всех существ, а не из показанных: фильтр может спрятать того,
 * у кого он записан.
 */
const growthOf = (faction: string, tier: number) =>
  CREATURE_TEMPLATES.find(
    (creature) => creature.faction === faction && creature.tier === tier && creature.growth,
  )?.growth

/**
 * Список существ по фракциям, внутри — по рангам с недельным приростом:
 * базовое существо и два улучшения. В строке — тип атаки, передвижение
 * и общие свойства, за ними — собственные способности.
 */
export function CreatureList({ visible, selectedId, onSelect, onReset }: Props) {
  const total = CREATURE_TEMPLATES.length

  return (
    <WikiList
      title={t.creatures.title}
      count={
        visible.length === total
          ? count(total, t.creatures.count)
          : fill(t.wiki.filtered, { shown: String(visible.length), total: String(total) })
      }
    >
      {visible.length === 0 ? (
        <WikiListEmpty text={t.creatures.empty} onReset={onReset} />
      ) : (
        FACTIONS.map((faction) => {
          const inFaction = visible.filter((creature) => creature.faction === faction.id)
          if (inFaction.length === 0) return null

          return (
            <WikiGroup key={faction.id} title={faction.name[lang]} count={inFaction.length}>
              {TIERS.map((tier) => {
                const creatures = inFaction.filter((creature) => creature.tier === tier)
                if (creatures.length === 0) return null
                const growth = growthOf(faction.id, tier)

                return (
                  <div key={tier}>
                    <h4 className="hero-subgroup">
                      {fill(t.creatures.tierGroup, { tier: ROMAN[tier - 1] })}
                      {growth && (
                        <span className="creature-subgroup__growth">
                          {fill(t.creatures.growth, { growth: String(growth) })}
                        </span>
                      )}
                    </h4>
                    {creatures.map((creature) => {
                      const own = ownNames(creature)
                      return (
                        <WikiRow
                          key={creature.id}
                          className="hero-row"
                          selected={creature.id === selectedId}
                          onSelect={() => onSelect(creature.id)}
                          icon={creatureIcon(creature.id)}
                          iconClassName="hero-row__portrait"
                          name={creature.name[lang]}
                          effect={
                            <>
                              <span className="hero-row__spec">{roleLine(creature)}</span>
                              {own && ` — ${own}`}
                            </>
                          }
                        />
                      )
                    })}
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
