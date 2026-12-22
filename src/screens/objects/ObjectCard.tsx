import { Fragment, type ReactNode } from 'react'
import type { ArenaId, MapObject, ResourceId, Troop } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { CreatureMention } from '../../shared/creatures/CreatureMention'
import { creatureById, detailsOf, factionName } from '../../shared/creatures/creatures'
import { nameOf, otherNameOf } from '../../shared/names'
import { objectIcon, objectTags } from '../../shared/objects/objects'
import { ResourceList } from '../../shared/resources/ResourceList'
import { resourceIcon } from '../../shared/resources/resources'
import { ROMAN } from '../../shared/roman'
import { SkillMention } from '../../shared/skills/SkillMention'
import { skillById } from '../../shared/skills/skills'
import { RichText } from '../../shared/wiki/RichText'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { GuardRow } from './GuardRow'
import { Placement, PlacementToggle } from './Placement'
import { Artifacts, CreatureCounts, Rewards } from './Rewards'
import { usePlacementToggle } from './usePlacementToggle'
import { VariantTable } from './VariantTable'

type Props = {
  object: MapObject
  /** место в списке под фильтрами; -1 — фильтры его прячут */
  index: number
  total: number
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

/**
 * Карточка объекта: описание игры, а ниже — то, чего в нём нет: варианты охраны
 * и наград с шансами, кого нанимает жилище, цены и курсы обмена. У простых
 * объектов (шахты, камни знаний) описание говорит всё, и секций ниже нет.
 */
export function ObjectCard({ object, index, total, onStep, onClose }: Props) {
  return (
    <WikiCard
      selectedId={object.id}
      index={index}
      total={total}
      prevLabel={t.objects.prev}
      nextLabel={t.objects.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header object-header">
        <img
          className="object-header__picture"
          src={objectIcon(object.icon)}
          alt=""
          width={96}
          height={96}
        />
        <div>
          <h1 className="wiki-card__name">{nameOf(object)}</h1>
          <p className="wiki-card__en">{otherNameOf(object)}</p>
          <p className="wiki-card__tags">
            {objectTags(object).map((tag, i) => (
              <Fragment key={tag}>
                {i > 0 && <span className="wiki-card__dot">·</span>}
                <span>{tag}</span>
              </Fragment>
            ))}
          </p>
        </div>
      </header>

      {object.text.split(/\n+/).map((line) => (
        <p key={line} className="wiki-card__effect object-text">
          <RichText text={line} />
        </p>
      ))}

      <Dwelling object={object} />
      {/* key — чтобы раскрытое поле боя не осталось раскрытым у соседнего объекта */}
      <Variants key={object.id} object={object} />
      <Trade object={object} />
      <Learning object={object} />
      {object.note && (
        <p className="object-note">
          <RichText text={object.note} />
        </p>
      )}

      <p className="wiki-card__notes wiki-card__hint">{t.objects.hint}</p>
    </WikiCard>
  )
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="wiki-card__section">
      <h3 className="wiki-card__subtitle">
        {title}
        {note && <span className="wiki-card__subtitle-note">{note}</span>}
      </h3>
      {children}
    </section>
  )
}

/** Разные ли в охране отряды: если одинаковые, об их порядке говорить незачем. */
const isMixed = (guard: Troop[]) => new Set(guard.map(String)).size > 1

/** Одна охрана на весь объект: жилище или одинаковая у всех вариантов. */
function Guard({ guard, fixed, arena }: { guard: Troop[]; fixed?: boolean; arena?: ArenaId }) {
  const { open, toggle, blockRef } = usePlacementToggle()

  return (
    <Section title={t.objects.guard} note={isMixed(guard) ? t.objects.guardOrder : undefined}>
      <div ref={blockRef}>
        <GuardRow guard={guard} />
        {arena && <PlacementToggle open={open} onClick={toggle} />}
        {arena && open && <Placement arena={arena} guard={guard} />}
      </div>
      {!fixed && <p className="object-note">{t.objects.guardScale}</p>}
    </Section>
  )
}

/** Жилище: кого нанимает и почём, сколько в неделю, прибавка в городах, охрана. */
function Dwelling({ object: { dwelling } }: { object: MapObject }) {
  if (!dwelling) return null
  const creature = creatureById(dwelling.creature)
  const cost = Object.fromEntries(detailsOf(creature).cost) as Partial<Record<ResourceId, number>>

  return (
    <>
      <Section title={t.objects.hire}>
        <div className="object-hire">
          <img
            className="object-hire__icon"
            src={creatureIcon(creature.id)}
            alt=""
            width={56}
            height={56}
          />
          <div>
            <p className="object-hire__name">
              <CreatureMention creature={creature} />
            </p>
            <div className="object-hire__meta">
              {factionName(creature)} ·{' '}
              {fill(t.creatures.tierGroup, { tier: ROMAN[creature.tier - 1] })} ·{' '}
              <ResourceList resources={cost} />
            </div>
          </div>
        </div>
        <Cells
          cells={[
            [t.objects.weekly, String(dwelling.weekly)],
            ...(dwelling.growth
              ? [[t.objects.growth, `+${dwelling.growth}`] as [string, string]]
              : []),
          ]}
        />
      </Section>
      {dwelling.guard.length > 0 && <Guard guard={dwelling.guard} />}
    </>
  )
}

/** Числа с подписью под ними — как характеристики героя. */
function Cells({
  cells,
  small,
}: {
  cells: Array<[label: string, value: string]>
  small?: boolean
}) {
  return (
    <dl className={'object-cells' + (small ? ' object-cells--small' : '')}>
      {cells.map(([label, value]) => (
        <div key={label} className="object-cells__cell">
          <dt className="object-cells__label">{label}</dt>
          <dd className="object-cells__value">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Охрана и награды с шансами. */
function Variants({ object: { variants, fixedGuard, arena } }: { object: MapObject }) {
  if (!variants) return null
  const guards = variants.flatMap(({ guard }) => (guard ? [guard] : []))
  const sameGuard = new Set(guards.map(String)).size === 1

  if (guards.length > 0 && !sameGuard) {
    return (
      <Section
        title={t.objects.guardAndReward}
        note={guards.some(isMixed) ? t.objects.guardOrder : undefined}
      >
        <VariantTable variants={variants} showGuard arena={arena} />
        {!fixedGuard && <p className="object-note">{t.objects.guardScale}</p>}
      </Section>
    )
  }

  return (
    <>
      {sameGuard && <Guard guard={guards[0]} fixed={fixedGuard} arena={arena} />}
      {variants.length === 1 ? (
        <Section title={t.objects.reward}>
          <Rewards rewards={variants[0].rewards} />
        </Section>
      ) : (
        <Section title={sameGuard ? t.objects.reward : t.objects.mayDrop}>
          <VariantTable variants={variants} showGuard={false} />
        </Section>
      )}
    </>
  )
}

/** Цены, курсы и ассортимент: что и почём можно купить или обменять. */
function Trade({ object }: { object: MapObject }) {
  const { cost, costPer, tiers, exchange, sells, converts } = object
  return (
    <>
      {cost && (
        <Section title={costPer ? t.objects.costPer[costPer] : t.objects.cost}>
          <ResourceList resources={cost} />
        </Section>
      )}
      {tiers && (
        <Section title={t.objects.tiers[tiers.kind].title} note={t.objects.tiers[tiers.kind].note}>
          <Cells small cells={tiers.values.map((value, i) => [ROMAN[i], `${value}%`])} />
        </Section>
      )}
      {exchange && (
        <Section title={t.objects.exchange}>
          <div className="object-exchange">
            <span className="num">1</span>
            {exchange.from.map((id, i) => (
              <span key={id} className="object-exchange__from">
                {i > 0 && <span className="object-reward__or">{t.objects.or}</span>}
                <img
                  src={resourceIcon(id)}
                  alt={t.resources[id]}
                  title={t.resources[id]}
                  width={24}
                  height={24}
                />
              </span>
            ))}
            <span className="object-exchange__arrow">→</span>
            <ResourceList resources={exchange.to} />
          </div>
        </Section>
      )}
      {sells && (
        <Section title={t.objects.sells}>
          <Artifacts rarities={sells} />
        </Section>
      )}
      {converts && (
        <Section
          title={t.objects.converts}
          note={fill(t.objects.convertsTo, { creature: creatureById(converts.to).name[lang] })}
        >
          <CreatureCounts troops={converts.from} />
        </Section>
      )}
    </>
  )
}

/** Чему учат: ранги заклинаний у алтарей школ, навыки у «Мудрого сыча». */
function Learning({ object: { spellRanks, skills } }: { object: MapObject }) {
  return (
    <>
      {spellRanks && (
        <Section title={t.objects.spells}>
          <ol className="object-spells">
            {spellRanks.map((ranks, i) => (
              <li key={i}>
                {ranks
                  .map(([rank, chance]) =>
                    fill(t.objects.spellRank, { rank: ROMAN[rank - 1], chance: String(chance) }),
                  )
                  .join(' · ')}
              </li>
            ))}
          </ol>
        </Section>
      )}
      {skills && (
        <Section title={t.objects.skills} note={t.objects.skillsNote}>
          <p className="object-skills">
            {skills.map((id) => (
              <SkillMention key={id} skill={skillById(id)} />
            ))}
          </p>
        </Section>
      )}
    </>
  )
}
