import { Fragment, useContext, type ReactNode } from 'react'
import { Link } from '../../app/Link'
import type { CreatureTemplate } from '../../data/creatures'
import type { CreatureAbility, MapObject } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import {
  abilitiesOf,
  attackGroup,
  attackOf,
  baseOf,
  damageText,
  detailsOf,
  FAMILY_COUNT,
  factionName,
  heroesOf,
  lineOf,
  moveOf,
  propsOf,
  typeOf,
} from '../../shared/creatures/creatures'
import { CreatureText } from '../../shared/creatures/CreatureText'
import { ShowFamilyContext } from '../../shared/creatures/showFamily'
import { heroIcon } from '../../shared/heroes/heroes'
import { ObjectMention } from '../../shared/objects/ObjectMention'
import { objectIcon, placesOf, rewardCounts } from '../../shared/objects/objects'
import { count, plural } from '../../shared/plural'
import { amountText } from '../../shared/resources/resources'
import { ROMAN } from '../../shared/roman'
import { RichText } from '../../shared/wiki/RichText'
import { CARD_STATE } from '../../shared/wiki/useWikiSelection'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { nameOf, otherNameOf } from '../../shared/names'

type Props = {
  creature: CreatureTemplate
  /** место в списке под фильтрами; -1 — фильтры его прячут */
  index: number
  total: number
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

/** −5 вместо -5: минус в числах — типографский, как в текстах игры. */
const signed = (n: number) => (n < 0 ? `−${-n}` : n > 0 ? `+${n}` : '0')
const lower = (text: string) => text.charAt(0).toLocaleLowerCase(lang) + text.slice(1)

/**
 * Карточка существа: характеристики, свойства одной справочной панелью,
 * собственные способности — главный список, — линия улучшения таблицей,
 * найм, где взять на карте и герои, чья специализация — эта линия.
 */
export function CreatureCard({ creature, index, total, onStep, onClose }: Props) {
  const rank =
    creature.faction === 'neutral'
      ? []
      : [creature.upgraded ? t.creatures.upgraded : t.creatures.base]
  const tags = [
    factionName(creature),
    fill(t.creatures.tierGroup, { tier: ROMAN[creature.tier - 1] }),
    ...rank,
    lower(nameOf(typeOf(creature))),
  ]

  return (
    <WikiCard
      selectedId={creature.id}
      index={index}
      total={total}
      prevLabel={t.creatures.prev}
      nextLabel={t.creatures.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header">
        <img
          className="wiki-card__icon hero-portrait"
          src={creatureIcon(creature.id)}
          alt=""
          width={72}
          height={72}
        />
        <div>
          <h1 className="wiki-card__name">{creature.name[lang]}</h1>
          <p className="wiki-card__en">{otherNameOf(creature.name)}</p>
          <p className="wiki-card__tags">
            {tags.flatMap((tag, i) => [
              ...(i > 0
                ? [
                    <span key={`dot-${i}`} className="wiki-card__dot">
                      ·
                    </span>,
                  ]
                : []),
              <span key={tag}>{tag}</span>,
            ])}
          </p>
        </div>
      </header>

      <Stats creature={creature} />
      <Traits creature={creature} />
      <Abilities abilities={abilitiesOf(creature)} />
      <Line creature={creature} />
      <Hire creature={creature} />
      <Places creature={creature} />
      <Heroes creature={creature} />

      <p className="wiki-card__notes wiki-card__hint">{t.creatures.hint}</p>
    </WikiCard>
  )
}

/**
 * Заголовок секции — прописными с разрядкой и линией под ним, как заголовки
 * панелей проекта: так его не спутать с именем способности или свойства.
 */
function Section({
  title,
  extra,
  children,
}: {
  title: string
  extra?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="creature-section">
      <h2 className="creature-section__title">
        {title}
        {extra}
      </h2>
      {children}
    </section>
  )
}

/** Шесть характеристик, под ними боевой дух и удача с диапазоном. */
function Stats({ creature }: { creature: CreatureTemplate }) {
  const details = detailsOf(creature)
  const s = t.creatures.stats
  const cells: Array<[string, string | number]> = [
    [s.attack, creature.attack],
    [s.defense, creature.defense],
    [s.damage, damageText(creature)],
    [s.hp, creature.hp],
    [s.initiative, details.initiative],
    [s.speed, details.speed],
  ]
  const range = ([value, min, max]: [number, number, number]) => (
    <>
      <span className="num">{signed(value)}</span>{' '}
      <span className="creature-stats__range">
        {min === max
          ? t.creatures.always
          : fill(t.creatures.range, { min: signed(min), max: signed(max) })}
      </span>
    </>
  )

  return (
    <>
      <dl className="hero-stats creature-stats">
        {cells.map(([label, value]) => (
          <div key={label} className="hero-stats__cell">
            <dt className="hero-stats__label">{label}</dt>
            <dd
              className={
                'hero-stats__value' +
                // «100–125» в 26 px не помещается в шестую часть карточки
                (String(value).length > 5 ? ' creature-stats__value--long' : '')
              }
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="creature-stats__more">
        <span>
          {t.creatures.morale} {range(details.morale)}
        </span>
        <span>
          {t.creatures.luck} {range(details.luck)}
        </span>
      </p>
    </>
  )
}

/** Ответный удар — только когда он не обычный: у стрелков, с множителем, выстрелом. */
function counterText(creature: CreatureTemplate) {
  const [type, mult] = detailsOf(creature).counter
  if (attackGroup(creature) === 'melee' && mult === 1 && type === 'melee_attack') return null

  const damage = t.creatures.counterDamage
  return fill(t.creatures.counter, {
    how: t.creatures.counterHow[type === 'melee_attack' ? 'melee' : 'ranged'],
    damage:
      mult === 1
        ? damage.full
        : mult === 0.5
          ? damage.half
          : mult === 2
            ? damage.double
            : fill(damage.other, { mult: String(mult) }),
  })
}

type TraitRow = {
  name: string
  /** что это за строка: «атака», «передвижение», «тип существа» */
  kind?: string
  text: string
  extra?: string | null
  /** семейство свойства — у него кнопка «все N существ» */
  family?: string
}

/**
 * Свойства — одной справочной панелью на тёмной бумаге и мельче основного
 * текста: это «что за существо», общее со многими. Главное в карточке —
 * собственные способности ниже. У общего свойства — «все N существ ›»:
 * фильтр списка по нему.
 */
function Traits({ creature }: { creature: CreatureTemplate }) {
  const showFamily = useContext(ShowFamilyContext)
  const attack = attackOf(creature)
  const move = moveOf(creature)
  const type = typeOf(creature)
  const kinds = t.creatures.traitKinds

  const rows: TraitRow[] = [
    { name: nameOf(attack), kind: kinds.attack, text: attack.text, extra: counterText(creature) },
    ...(move
      ? [{ name: nameOf(move), kind: kinds.move, text: move.text, family: nameOf(move) }]
      : []),
    ...propsOf(creature).map((prop) => ({
      name: nameOf(prop),
      text: prop.text,
      family: prop.family,
    })),
    { name: nameOf(type), kind: kinds.type, text: type.note },
  ]

  return (
    <Section title={t.creatures.traits}>
      <dl className="creature-traits">
        {rows.map((row) => {
          const others = row.family ? (FAMILY_COUNT.get(row.family) ?? 0) : 0
          return (
            <div key={row.name} className="creature-traits__row">
              <dt className="creature-traits__name">
                {row.name}
                {row.kind && <span className="creature-traits__kind">{row.kind}</span>}
              </dt>
              <dd className="creature-traits__text">
                <CreatureText text={row.text} />
                {row.extra && <p className="creature-attack__counter">{row.extra}</p>}
                {others > 1 && (
                  <button
                    type="button"
                    className="creature-traits__who"
                    onClick={() => showFamily(row.family!)}
                  >
                    {fill(t.creatures.who, { count: count(others, t.creatures.count) })}
                  </button>
                )}
              </dd>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}

/**
 * Строка меток способности: тип, концентрация, перезарядка и условия
 * применения («не завершает ход») — обычным текстом через «•».
 */
function abilityMeta(ability: CreatureAbility) {
  if (ability.kind === 'passive') return [t.creatures.passive]
  const flags = (ability.flags ?? '').split(/\.\s*/).filter(Boolean).map(lower)
  return [
    ability.type,
    ability.energy && fill(t.creatures.energy, { count: String(ability.energy) }),
    ability.cd && fill(t.creatures.cooldown, { count: String(ability.cd) }),
    ...flags,
  ].filter((item): item is string => Boolean(item))
}

/**
 * Собственные способности — главный список карточки: имя, строка меток,
 * текст. Оговорка «на кого не действует» — красной плашкой перед текстом:
 * так её показывает игра, и её нельзя пропустить.
 */
function Abilities({ abilities }: { abilities: CreatureAbility[] }) {
  if (abilities.length === 0) return null

  return (
    <Section
      title={t.creatures.abilities}
      extra={<span className="creature-section__count">{abilities.length}</span>}
    >
      <ul className="creature-skills">
        {abilities.map((ability, i) => (
          <li key={`${ability.id}-${i}`} className="creature-skills__item">
            <h3 className="creature-skills__name">{nameOf(ability)}</h3>
            <p className="creature-skills__meta">
              {/* пробел между метками — место переноса строки на узком экране */}
              {abilityMeta(ability).map((item, i) => (
                <Fragment key={item}>
                  {i > 0 && ' '}
                  <span>{item}</span>
                </Fragment>
              ))}
            </p>
            {ability.except && <p className="wiki-restriction">{ability.except}</p>}
            <div className="creature-text">
              <CreatureText text={ability.text} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Столбцы линии улучшения: число для сравнения с базовым и как его показать. */
const LINE_COLUMNS: Array<{
  key: keyof typeof t.creatures.lineColumns
  value: (creature: CreatureTemplate) => number
  show?: (creature: CreatureTemplate) => string
}> = [
  { key: 'attack', value: (c) => c.attack },
  { key: 'defense', value: (c) => c.defense },
  {
    key: 'damage',
    value: (c) => (c.damageMin + c.damageMax) / 2,
    show: damageText,
  },
  { key: 'hp', value: (c) => c.hp },
  { key: 'initiative', value: (c) => detailsOf(c).initiative },
  { key: 'speed', value: (c) => detailsOf(c).speed },
]

/**
 * Линия улучшения таблицей: базовое существо и два улучшения рядом, чтобы
 * выбирать между улучшениями. Число лучше, чем у базового, — зелёным.
 */
function Line({ creature }: { creature: CreatureTemplate }) {
  const line = lineOf(creature)
  if (line.length < 2) return null
  const base = baseOf(creature)

  return (
    <Section
      title={t.creatures.line}
      extra={<span className="creature-section__note">{t.creatures.lineNote}</span>}
    >
      <table className="creature-line">
        <thead>
          <tr>
            <th className="creature-line__name-head" scope="col">
              {t.creatures.lineCreature}
            </th>
            {LINE_COLUMNS.map(({ key }) => (
              <th key={key} scope="col">
                <abbr title={t.creatures.lineColumns[key][1]}>
                  {t.creatures.lineColumns[key][0]}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {line.map((other) => (
            <tr
              key={other.id}
              className={other.id === creature.id ? 'creature-line__row--current' : undefined}
            >
              <th scope="row">
                <Link
                  to="creatures"
                  query={{ id: other.id }}
                  state={CARD_STATE}
                  className="creature-line__link"
                >
                  <img
                    className="creature-line__icon"
                    src={creatureIcon(other.id)}
                    alt=""
                    width={24}
                    height={24}
                  />
                  <span className="creature-line__name">{other.name[lang]}</span>
                </Link>
              </th>
              {LINE_COLUMNS.map(({ key, value, show }) => {
                const delta = value(other) - value(base)
                return (
                  <td
                    key={key}
                    className={
                      delta > 0
                        ? 'creature-line__up'
                        : delta < 0
                          ? 'creature-line__down'
                          : undefined
                    }
                  >
                    {show ? show(other) : value(other)}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}

/** Найм в городе: цена и недельный прирост; нейтралов в городе не нанимают. */
function Hire({ creature }: { creature: CreatureTemplate }) {
  const resources = t.creatures.resources
  const { cost } = detailsOf(creature)

  return (
    <Section title={t.creatures.hire}>
      <p className="creature-hire">
        {cost.map(([resource, amount], i) => (
          <span key={resource}>
            {i > 0 && ` ${t.creatures.and} `}
            <span className="num">{amount}</span>{' '}
            {plural(amount, resources[resource as keyof typeof resources])}
          </span>
        ))}
        {' · '}
        {creature.growth ? (
          <>
            {t.creatures.hireGrowth.before} <span className="num">+{creature.growth}</span>{' '}
            {t.creatures.hireGrowth.after}
          </>
        ) : (
          t.creatures.notHired
        )}
      </p>
    </Section>
  )
}

/** Где взять существо на карте: жилища, логова драконов и отряды за победу над охраной. */
function Places({ creature }: { creature: CreatureTemplate }) {
  const places = placesOf(creature.id)
  if (places.length === 0) return null

  return (
    <Section title={t.creatures.places.title}>
      <ul className="creature-places">
        {places.map((object) => (
          <li key={object.id} className="creature-places__item">
            <img
              className="creature-places__icon"
              src={objectIcon(object.icon)}
              alt=""
              width={40}
              height={40}
            />
            <div>
              <p className="creature-places__name">
                <ObjectMention object={object} />
              </p>
              <p className="creature-places__meta">
                <RichText text={placeText(object, creature.id)} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** «жилище: 3 в неделю, прирост в городах +1 · охрана 6 + 6» */
function placeText(object: MapObject, creatureId: string) {
  const text = t.creatures.places
  const { dwelling } = object
  if (!dwelling) {
    const counts = rewardCounts(object, creatureId)
    return fill(text.reward, { count: amountText([Math.min(...counts), Math.max(...counts)]) })
  }

  const weekly = String(dwelling.weekly)
  if (object.visit === 'lair') return fill(text.lair, { weekly })
  return [
    fill(text.dwelling, { weekly }) +
      (dwelling.growth ? fill(text.growth, { growth: String(dwelling.growth) }) : ''),
    ...(dwelling.guard.length > 0
      ? [fill(text.guard, { guard: dwelling.guard.map(([, amount]) => amount).join(' + ') })]
      : []),
  ].join(' · ')
}

/** Герои, чья специализация — эта линия существ: ссылки в раздел героев. */
function Heroes({ creature }: { creature: CreatureTemplate }) {
  const heroes = heroesOf(creature)
  if (heroes.length === 0) return null

  return (
    <Section title={t.creatures.heroes}>
      <p className="creature-heroes">
        {heroes.map((hero) => (
          <Link
            key={hero.id}
            to="heroes"
            query={{ id: hero.id }}
            state={CARD_STATE}
            className="hero-same__link"
          >
            <img
              className="hero-same__portrait"
              src={heroIcon(hero.portrait)}
              alt=""
              width={24}
              height={24}
            />
            <span className="hero-same__name">{nameOf(hero)}</span>
            <span className="hero-same__faction">{nameOf(hero.spec)}</span>
          </Link>
        ))}
      </p>
    </Section>
  )
}
