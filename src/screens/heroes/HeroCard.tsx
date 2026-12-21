import { Link } from '../../app/Link'
import { findTemplate } from '../../data/creatures'
import { SPELLS } from '../../data/spells'
import type { Hero } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { classesForHero } from '../../shared/classes/classes'
import { ClassMention } from '../../shared/classes/ClassMention'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { heroFactionName, heroIcon, sameSpec } from '../../shared/heroes/heroes'
import { ROMAN } from '../../shared/roman'
import { SkillMention } from '../../shared/skills/SkillMention'
import { skillById, skillIcon } from '../../shared/skills/skills'
import { spellIcon } from '../../shared/spells/spellIcons'
import { SpellMention } from '../../shared/spells/SpellText'
import { CARD_STATE } from '../../shared/wiki/useWikiSelection'
import { RichText } from '../../shared/wiki/RichText'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { nameOf, otherNameOf } from '../../shared/names'

type Props = {
  hero: Hero
  /** место в списке под фильтрами; -1 — фильтры его прячут */
  index: number
  total: number
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

/**
 * Карточка героя: фракция и тип, четыре характеристики (самая высокая —
 * золотом), специализация деревом, стартовые навыки и магия, элитные классы, армия.
 */
export function HeroCard({ hero, index, total, onStep, onClose }: Props) {
  return (
    <WikiCard
      selectedId={hero.id}
      index={index}
      total={total}
      prevLabel={t.heroes.prev}
      nextLabel={t.heroes.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header">
        <img
          className="wiki-card__icon hero-portrait"
          src={heroIcon(hero.portrait)}
          alt=""
          width={72}
          height={72}
        />
        <div>
          <h1 className="wiki-card__name">{nameOf(hero)}</h1>
          <p className="wiki-card__en">{otherNameOf(hero)}</p>
          <p className="wiki-card__tags">
            <span>{heroFactionName(hero)}</span>
            <span className="wiki-card__dot">·</span>
            <span>{t.heroes.types[hero.type].name}</span>
          </p>
        </div>
      </header>

      <Stats hero={hero} />
      <Specialization hero={hero} />
      <Start hero={hero} />
      <EliteClasses hero={hero} />
      <Army hero={hero} />

      <p className="wiki-card__notes wiki-card__hint">{t.heroes.hint}</p>
    </WikiCard>
  )
}

/**
 * Четыре стартовые характеристики: число сверху, подпись под ним — так
 * числа стоят в линию, даже если «Сила магии» уйдёт на две строки.
 */
function Stats({ hero }: { hero: Hero }) {
  const top = Math.max(...hero.stats)

  return (
    <dl className="hero-stats">
      {hero.stats.map((value, i) => (
        <div
          key={t.heroes.stats[i]}
          className={'hero-stats__cell' + (value === top ? ' hero-stats__cell--top' : '')}
        >
          <dt className="hero-stats__label">{t.heroes.stats[i]}</dt>
          <dd className="hero-stats__value">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * Специализация деревом, как уровень навыка и его поднавыки: значок —
 * корень, под ним действие, рост с уровнем героя — ветка от значка.
 * Ниже — другие герои с той же специализацией.
 */
function Specialization({ hero }: { hero: Hero }) {
  const { spec } = hero
  const creature = spec.creature ? findTemplate(spec.creature) : undefined
  const same = sameSpec(hero)

  return (
    <section className="wiki-card__section">
      <h3 className="wiki-card__subtitle">{t.heroes.specTitle}</h3>
      <div className="hero-spec">
        <div className="hero-spec__head">
          <img
            className="hero-spec__icon"
            src={heroIcon(spec.icon)}
            alt=""
            width={48}
            height={48}
          />
          <p className="hero-spec__name">{nameOf(spec)}</p>
          <p className="hero-spec__meta">
            {otherNameOf(spec)} · {spec.category.toLocaleLowerCase(lang)}
          </p>
          <div className="hero-spec__body">
            <p className="wiki-card__effect">
              <RichText text={spec.effect} />
            </p>
            {creature && (
              <Link
                to="creatures"
                query={{ id: creature.id }}
                state={CARD_STATE}
                className="hero-spec__creature"
              >
                <img
                  className="hero-spec__creature-icon"
                  src={creatureIcon(creature.id)}
                  alt=""
                  width={32}
                  height={32}
                />
                <span className="hero-spec__creature-name">{creature.name[lang]}</span>
                <span className="hero-spec__creature-meta">
                  {fill(t.heroes.creatureTier, { tier: ROMAN[creature.tier - 1] })}
                </span>
              </Link>
            )}
          </div>
        </div>
        {spec.growth && (
          <div className="hero-spec__branch">
            <p className="effect-tree__label">{t.heroes.growth}</p>
            <p className="effect-tree__text">
              <RichText text={spec.growth} />
            </p>
          </div>
        )}
      </div>

      {same.length > 0 && (
        <p className="hero-same">
          <span className="hero-same__label">{t.heroes.sameSpec}</span>
          {same.map((other) => (
            <Link
              key={other.id}
              to="heroes"
              query={{ id: other.id }}
              state={CARD_STATE}
              className="hero-same__link"
            >
              <img
                className="hero-same__portrait"
                src={heroIcon(other.portrait)}
                alt=""
                width={24}
                height={24}
              />
              <span className="hero-same__name">{nameOf(other)}</span>
              <span className="hero-same__faction">{heroFactionName(other)}</span>
            </Link>
          ))}
        </p>
      )}
    </section>
  )
}

/** Стартовые навыки и заклинания: значок, ссылка, уровень навыка или версия заклинания. */
function Start({ hero }: { hero: Hero }) {
  const spells = [
    ...(hero.spell ? [hero.spell] : []),
    ...hero.extraSpells.map((id) => ({ id, masterful: false })),
  ]

  return (
    <section className="wiki-card__section">
      <h3 className="wiki-card__subtitle">{t.heroes.start}</h3>
      <ul className="hero-start">
        {hero.skills.map((start) => {
          const skill = skillById(start.id)
          const level = skill.levels.find((item) => item.level === start.level)!
          return (
            <li key={start.id} className="hero-start__item">
              <img
                className="hero-start__icon"
                src={skillIcon(level.icon)}
                alt=""
                width={32}
                height={32}
              />
              <span className="hero-start__link">
                <SkillMention skill={skill} bare />
              </span>
              <span className="hero-start__meta">
                {t.skills.levels[start.level]}
                {start.faction && ` · ${t.heroes.factionSkill}`}
              </span>
            </li>
          )
        })}
        {spells.map((start) => {
          const spell = SPELLS.find((item) => item.id === start.id)!
          return (
            <li key={start.id} className="hero-start__item">
              <img
                className="hero-start__icon"
                src={spellIcon(spell.icon)}
                alt=""
                width={32}
                height={32}
              />
              <span className="hero-start__link">
                <SpellMention spell={spell} bare />
              </span>
              <span className="hero-start__meta">
                {start.masterful && (
                  <span className="hero-start__masterful">{t.heroes.masterful} </span>
                )}
                {t.heroes.spell}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/**
 * Элитные классы, доступные герою по фракции и типу, — просто ссылками:
 * какие таланты нужны, показывает карточка класса.
 */
function EliteClasses({ hero }: { hero: Hero }) {
  return (
    <section className="wiki-card__section">
      <h3 className="wiki-card__subtitle">{t.heroes.eliteClasses}</h3>
      <p className="hero-classes">
        {classesForHero(hero).map((item) => (
          <ClassMention key={item.id} item={item} />
        ))}
      </p>
    </section>
  )
}

/** Стартовая армия: три отряда в ряд, как в игре, — портрет существа, имя, численность. */
function Army({ hero }: { hero: Hero }) {
  return (
    <section className="wiki-card__section">
      <h3 className="wiki-card__subtitle">
        {t.heroes.army}
        <span className="wiki-card__subtitle-note">{t.heroes.armyNote}</span>
      </h3>
      <ul className="hero-army">
        {hero.army.map((unit, index) => {
          const creature = findTemplate(unit.creature)!
          // одно существо бывает в армии несколькими отрядами — ключ с номером отряда
          return (
            <li key={`${unit.creature}-${index}`} className="hero-army__unit">
              <img
                className="hero-army__icon"
                src={creatureIcon(creature.id)}
                alt=""
                width={48}
                height={48}
                loading="lazy"
              />
              <Link
                to="creatures"
                query={{ id: creature.id }}
                state={CARD_STATE}
                className="hero-army__name"
              >
                {creature.name[lang]}
              </Link>
              <span className="hero-army__count">{unit.count}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
