import { useEffect } from 'react'
import { SPELLS } from '../../data/spells'
import type { Skill, SkillLevelInfo, Subskill } from '../../data/types'
import { fill, t } from '../../i18n'
import { count } from '../../shared/plural'
import { SkillMention, SubskillMention } from '../../shared/skills/SkillMention'
import {
  accessText,
  boostedBy,
  skillById,
  skillIcon,
  subskillPlace,
} from '../../shared/skills/skills'
import { SpellMention } from '../../shared/spells/SpellText'
import type { Mention } from '../../shared/wiki/mentions'
import { revealInCard } from '../../shared/wiki/revealInCard'
import { RichText } from '../../shared/wiki/RichText'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { nameOf, otherNameOf } from '../../shared/names'

type Props = {
  skill: Skill
  /** поднавык, открытый по ссылке или из поиска, — подсвечен и прокручен в поле зрения */
  highlight: string | null
  /** место в списке под фильтром; -1 — фильтр его прячет */
  index: number
  total: number
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

/** id строки поднавыка — по нему карточка прокручивается к подсвеченному. */
const subskillAnchor = (id: string) => `skill-sub-${id}`

/**
 * Карточка навыка: уровни деревом — у каждого уровня, кроме базового, ветка
 * поднавыков на выбор, — и чужие поднавыки, которые этот навык усиливает.
 */
export function SkillCard({ skill, highlight, index, total, onStep, onClose }: Props) {
  const boosted = boostedBy(skill)
  const access = accessText(skill)
  // упоминание навыка, чья карточка открыта, ссылкой не становится: он уже на экране
  const skipSelf = (mention: Mention) => mention.kind === 'skill' && mention.skill.id === skill.id

  // поднавык открыли по ссылке — показать его посередине карточки, а не её начало
  useEffect(() => {
    const target = highlight && document.getElementById(subskillAnchor(highlight))
    if (target) revealInCard(target, 'center')
  }, [skill.id, highlight])

  return (
    <WikiCard
      selectedId={skill.id}
      index={index}
      total={total}
      prevLabel={t.skills.prev}
      nextLabel={t.skills.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header skill-card__header">
        <img
          className="wiki-card__icon"
          src={skillIcon(skill.levels[2].icon)}
          alt=""
          width={72}
          height={72}
        />
        <div>
          <h1 className="wiki-card__name">{nameOf(skill)}</h1>
          <p className="wiki-card__en">{otherNameOf(skill)}</p>
          <p className="wiki-card__tags">
            <span>{t.skills.categorySingular[skill.category]}</span>
            {access && (
              <>
                <span className="wiki-card__dot">·</span>
                <span>{access}</span>
              </>
            )}
          </p>
        </div>
      </header>

      <section className="wiki-card__section">
        <h3 className="wiki-card__subtitle">{t.skills.tree}</h3>
        <ol className="skill-tree">
          {skill.levels.map((level) => (
            <SkillLevel
              key={level.level}
              level={level}
              subskills={skill.subskills.filter((sub) => sub.level === level.level)}
              highlight={highlight}
              skip={skipSelf}
            />
          ))}
        </ol>
      </section>

      {skill.actions && (
        <section className="wiki-card__section">
          <h3 className="wiki-card__subtitle">
            {t.skills.actions}
            <span className="wiki-card__subtitle-note">{t.skills.actionsNote}</span>
          </h3>
          <ul className="skill-actions">
            {skill.actions.map((action) => (
              <li key={otherNameOf(action)} className="skill-actions__item">
                <h4 className="skill-actions__name">
                  {nameOf(action)}
                  {action.energy !== null && (
                    <span className="skill-actions__cost">
                      {count(action.energy, t.skills.energy)}
                    </span>
                  )}
                </h4>
                <p className="skill-actions__text">
                  <RichText text={action.text} skip={skipSelf} />
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {skill.mechanic && (
        <section className="wiki-card__section skill-mechanic">
          <h3 className="wiki-card__subtitle">{skill.mechanic.title}</h3>
          <p className="skill-mechanic__formula">
            <RichText text={skill.mechanic.formula} skip={skipSelf} />
          </p>
          <ul className="skill-mechanic__notes">
            {skill.mechanic.notes.map((note) => (
              <li key={note}>
                <RichText text={note} skip={skipSelf} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {boosted.length > 0 && (
        <section className="wiki-card__section">
          <h3 className="wiki-card__subtitle">
            {t.skills.boosts}
            <span className="wiki-card__subtitle-note">{t.skills.boostsNote}</span>
          </h3>
          <ul className="synergy">
            {boosted.map((sub) => (
              <li key={sub.id} className="synergy__item">
                <SubskillMention sub={sub} />
                <span className="synergy__parent">{subskillPlace(sub)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="wiki-card__notes wiki-card__hint">{t.skills.hint}</p>
    </WikiCard>
  )
}

type LevelProps = {
  level: SkillLevelInfo
  subskills: Subskill[]
  highlight: string | null
  skip: (mention: Mention) => boolean
}

/**
 * Уровень навыка — строка: иконка, название, эффект. Под ним ветка его
 * поднавыков: вертикальная черта от иконки уровня и «└» к каждому поднавыку.
 */
function SkillLevel({ level, subskills, highlight, skip }: LevelProps) {
  return (
    <li className="skill-tree__level">
      <div className="skill-tree__head">
        <img
          className="skill-tree__icon"
          src={skillIcon(level.icon)}
          alt=""
          width={48}
          height={48}
        />
        <span className="skill-tree__name">{t.skills.levelNames[level.level]}</span>
        <span className="skill-tree__text">
          <RichText text={level.effect} skip={skip} />
        </span>
      </div>

      {subskills.length > 0 && (
        <div className="skill-tree__branch">
          <p className="skill-tree__caption">
            {fill(t.skills.choice, {
              count: subskills.length === 3 ? t.skills.three : String(subskills.length),
            })}
          </p>
          <ul className="skill-tree__subskills">
            {subskills.map((sub) => (
              <SubskillRow key={sub.id} sub={sub} highlighted={sub.id === highlight} skip={skip} />
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}

/** Поднавык с тем же названием, что у заклинания, даёт это заклинание. */
const spellOf = (sub: Subskill) =>
  SPELLS.find((spell) => spell.ru.toLowerCase() === sub.ru.toLowerCase())

function SubskillRow({
  sub,
  highlighted,
  skip,
}: {
  sub: Subskill
  highlighted: boolean
  skip: LevelProps['skip']
}) {
  const spell = spellOf(sub)
  const doubler = sub.doubledBy ? skillById(sub.doubledBy) : null

  return (
    <li
      id={subskillAnchor(sub.id)}
      className={'subskill-row' + (highlighted ? ' subskill-row--highlight' : '')}
    >
      <div className="subskill-row__inner">
        <img
          className="subskill-row__icon"
          src={skillIcon(sub.icon)}
          alt=""
          width={32}
          height={32}
        />
        <div>
          <h4 className="subskill-row__name">{nameOf(sub)}</h4>
          <p className="subskill-row__effect">
            <RichText text={sub.effect} skip={skip} />
          </p>
          {spell && (
            <p className="subskill-row__extra">
              {t.skills.givesSpell} <SpellMention spell={spell} />
            </p>
          )}
          {doubler && (
            <p className="subskill-row__extra">
              <span className="subskill-row__times">×2</span> {t.skills.doubledWith}{' '}
              <SkillMention skill={doubler} />
            </p>
          )}
        </div>
      </div>
    </li>
  )
}
