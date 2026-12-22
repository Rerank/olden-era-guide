import { Link } from '../../app/Link'
import type { Spell } from '../../data/types'
import { fill, t } from '../../i18n'
import { heroFactionName, heroIcon, masterfulHeroes } from '../../shared/heroes/heroes'
import { plural } from '../../shared/plural'
import { ROMAN } from '../../shared/roman'
import { SchoolMark } from '../../shared/spells/SchoolMark'
import { spellIcon } from '../../shared/spells/spellIcons'
import { levelFormulas, levelValue, schoolOf, usesPower } from '../../shared/spells/spells'
import { SpellText } from '../../shared/spells/SpellText'
import { Stepper } from '../../shared/ui/Stepper'
import { CARD_STATE } from '../../shared/wiki/useWikiSelection'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { nameOf, otherNameOf } from '../../shared/names'

/** Сила магии героя в поле карточки: в игре она двузначная. */
const POWER_MAX = 99

type Props = {
  spell: Spell
  /** место в списке под фильтрами; -1 — фильтры его прячут */
  index: number
  total: number
  power: number
  onPowerChange: (power: number) => void
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

/**
 * Карточка заклинания: шапка (школа, ранг, мана), поле силы магии героя,
 * действие первого уровня, улучшения уровней 2–4 — каждое изменением
 * к предыдущему, — и искусная версия с героями, которые ею владеют.
 */
export function SpellCard({ spell, index, total, power, onPowerChange, onStep, onClose }: Props) {
  // уровни 2–4 без изменений в данных — null, их не показываем. formula — формула силы
  // магии, которую строка меняет, с изменениями прежних уровней: справа — её итог («итого: 520»)
  const formulas = levelFormulas(spell.levels)
  const upgrades = spell.levels
    .slice(1)
    .map((text, i) => ({ text, level: i + 2, formula: formulas[i + 1] ?? null }))
    .filter(
      (step): step is { text: string; level: number; formula: string | null } => step.text !== null,
    )

  // поле остаётся на месте и у заклинаний без СМ — карточки не прыгают
  // при листании, — но притихает и говорит, что считать нечего
  const powered = usesPower(spell)

  return (
    <WikiCard
      selectedId={spell.id}
      index={index}
      total={total}
      prevLabel={t.spells.prev}
      nextLabel={t.spells.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header">
        <img
          className="wiki-card__icon"
          src={spellIcon(spell.icon)}
          alt=""
          width={72}
          height={72}
        />
        <div>
          <h1 className="wiki-card__name">{nameOf(spell)}</h1>
          <p className="wiki-card__en">{otherNameOf(spell)}</p>
          <p className="wiki-card__tags">
            <SchoolMark school={spell.school} />
            <span>{schoolOf(spell.school).name}</span>
            <span className="wiki-card__dot">·</span>
            <span>{fill(t.spells.rankTag, { rank: ROMAN[spell.rank - 1] })}</span>
            <span className="wiki-card__dot">·</span>
            <span>{spell.adventure ? t.spells.adventure : t.spells.combat}</span>
          </p>
        </div>
        {/* мана — главное число, в углу, как итог в калькуляторе */}
        <div className="spell-card__mana">
          <span className="spell-card__mana-value">{spell.mana}</span>
          <span className="spell-card__mana-label">{t.spells.mana}</span>
        </div>
      </header>

      <div
        className={'spell-power' + (powered ? '' : ' spell-power--idle')}
        role="group"
        aria-labelledby="spell-power-label"
      >
        <label className="spell-power__label" id="spell-power-label" htmlFor="spell-power">
          {t.spells.power}
        </label>
        <Stepper
          id="spell-power"
          value={power}
          onChange={onPowerChange}
          min={0}
          max={POWER_MAX}
          label={t.spells.power}
        />
        <span className="spell-power__note">
          {powered ? t.spells.powerUsed : t.spells.powerUnused}
        </span>
      </div>

      <section className="wiki-card__section">
        <h3 className="wiki-card__subtitle">
          {upgrades.length > 0 ? t.spells.level1 : t.spells.action}
        </h3>
        {/* требование к герою — красной плашкой перед действием, как в игре */}
        {spell.heroLevel && (
          <p className="wiki-restriction">
            {fill(t.spells.heroLevel, { level: String(spell.heroLevel) })}
          </p>
        )}
        <p className="wiki-card__effect">
          <SpellText text={spell.levels[0]} power={power} />
        </p>
      </section>

      {upgrades.length > 0 && (
        <section className="wiki-card__section">
          <h3 className="wiki-card__subtitle">
            {t.spells.upgrades}
            <span className="wiki-card__subtitle-note">{t.spells.upgradesNote}</span>
          </h3>
          <ol className="spell-levels">
            {upgrades.map((step) => (
              <li key={step.level} className="spell-levels__item">
                <span className="spell-levels__num">
                  {fill(t.spells.level, { level: String(step.level) })}
                </span>
                <span className="spell-levels__text">
                  <SpellText text={step.text} power={power} />
                </span>
                {step.formula && (
                  <span className="spell-levels__value">
                    {t.spells.levelTotal}{' '}
                    <span className="formula__value">{levelValue(step.formula, power)}</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {spell.masterful && (
        <section className="wiki-card__section spell-masterful">
          <h3 className="wiki-card__subtitle">{t.spells.masterful}</h3>
          <p>
            <SpellText text={spell.masterful} power={power} />
          </p>
          <MasterfulHeroes spellId={spell.id} />
        </section>
      )}

      <p className="wiki-card__notes">
        {t.spells.notes} <span className="wiki-card__hint">{t.spells.hint}</span>
      </p>
    </WikiCard>
  )
}

/**
 * Герои с искусной версией в специализации — ссылками с портретом, как
 * «Та же специализация» у героев. Не у каждой искусной версии есть свой
 * герой (её даёт и артефакт) — тогда блока нет.
 */
function MasterfulHeroes({ spellId }: { spellId: string }) {
  const heroes = masterfulHeroes(spellId)
  if (heroes.length === 0) return null

  return (
    <p className="hero-same">
      <span className="hero-same__label">{plural(heroes.length, t.spells.masterfulHeroes)}</span>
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
          <span className="hero-same__faction">{heroFactionName(hero)}</span>
        </Link>
      ))}
    </p>
  )
}
