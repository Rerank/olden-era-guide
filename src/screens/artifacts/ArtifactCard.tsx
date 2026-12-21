import { useEffect } from 'react'
import { Link } from '../../app/Link'
import { SCHOOLS, SPELLS } from '../../data/spells'
import type { Artifact } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { artifactById, artifactIcon, setOf, slotName } from '../../shared/artifacts/artifacts'
import { RarityMark } from '../../shared/artifacts/RarityMark'
import { count } from '../../shared/plural'
import { SchoolMark } from '../../shared/spells/SchoolMark'
import { SpellMention } from '../../shared/spells/SpellText'
import { revealInCard } from '../../shared/wiki/revealInCard'
import { CARD_STATE } from '../../shared/wiki/useWikiSelection'
import { RichText } from '../../shared/wiki/RichText'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { nameOf, otherNameOf } from '../../shared/names'

type Props = {
  artifact: Artifact
  /** открыть карточку сразу на наборе — так открывают набор из поиска и из состава */
  toSet: boolean
  /** место в списке под фильтрами; -1 — фильтры его прячут */
  index: number
  total: number
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

const SET_ANCHOR = 'artifact-set'

/**
 * Карточка артефакта: шапка (редкость, слот), эффект и улучшение деревом —
 * у многоуровневых ещё таблица цен, — набор с бонусами и заклинания свитка.
 */
export function ArtifactCard({ artifact, toSet, index, total, onStep, onClose }: Props) {
  // набор открыли из поиска или из состава — показать его, а не начало карточки
  useEffect(() => {
    const target = toSet && document.getElementById(SET_ANCHOR)
    if (target) revealInCard(target, 'start')
  }, [artifact.id, toSet])

  return (
    <WikiCard
      selectedId={artifact.id}
      index={index}
      total={total}
      prevLabel={t.artifacts.prev}
      nextLabel={t.artifacts.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header">
        <img
          className="wiki-card__icon"
          src={artifactIcon(artifact.icon)}
          alt=""
          width={72}
          height={72}
        />
        <div>
          <h1 className="wiki-card__name">{nameOf(artifact)}</h1>
          <p className="wiki-card__en">{otherNameOf(artifact)}</p>
          <p className="wiki-card__tags">
            <RarityMark rarity={artifact.rarity} />
            <span>{t.artifacts.rarities[artifact.rarity].name}</span>
            <span className="wiki-card__dot">·</span>
            <span>{slotName(artifact).toLocaleLowerCase(lang)}</span>
          </p>
        </div>
      </header>

      <EffectTree artifact={artifact} />
      <SetBlock artifact={artifact} />
      <Scrolls artifact={artifact} />

      <p className="wiki-card__notes wiki-card__hint">{t.artifacts.hint}</p>
    </WikiCard>
  )
}

/**
 * Эффект и улучшение деревом, как уровень навыка и его поднавыки: базовый
 * эффект — корень, улучшение — ветка под ним. У многоуровневых в ветке ещё
 * таблица цен по уровням. Без улучшения — только корень.
 */
function EffectTree({ artifact }: { artifact: Artifact }) {
  const { upgrade, levels, dust } = artifact

  return (
    <section className="wiki-card__section">
      <h3 className="wiki-card__subtitle">
        {upgrade ? t.artifacts.effectAndUpgrade : t.artifacts.effect}
        {!upgrade && <span className="wiki-card__subtitle-note">{t.artifacts.noUpgrade}</span>}
      </h3>
      <div className={'effect-tree' + (upgrade ? ' effect-tree--branched' : '')}>
        <div className="effect-tree__root">
          <span className="effect-tree__node" aria-hidden="true" />
          <div>
            <p className="effect-tree__label">{t.artifacts.baseEffect}</p>
            <p className="wiki-card__effect">
              <RichText text={artifact.effect} />
            </p>
          </div>
        </div>

        {upgrade && (
          <ul className="effect-tree__branch">
            <li className="effect-tree__item">
              <p className="effect-tree__label">
                {levels ? t.artifacts.upgradeLevels : t.artifacts.upgrade} ·{' '}
                <span className="num">{dust}</span> {t.artifacts.dust}
                {levels && ` ${t.artifacts.dustFurther}`}
              </p>
              <p className="effect-tree__text">
                <RichText text={upgrade} />
              </p>
              {levels && (
                // таблица шире карточки на телефоне — прокручивается вбок, поэтому
                // она — область с именем и фокусом: её можно листать с клавиатуры
                <div
                  className="artifact-levels"
                  role="region"
                  aria-label={t.artifacts.levelsTable}
                  tabIndex={0}
                >
                  <table className="artifact-levels__table">
                    <tbody>
                      <tr>
                        <th scope="row">{t.artifacts.levelsRows.level}</th>
                        {levels.map((level) => (
                          <td key={level.level}>{level.level}</td>
                        ))}
                      </tr>
                      <tr>
                        <th scope="row">{t.artifacts.levelsRows.cost}</th>
                        {levels.map((level) => (
                          <td key={level.level}>{level.cost}</td>
                        ))}
                      </tr>
                      <tr>
                        <th scope="row">{t.artifacts.levelsRows.total}</th>
                        {levels.map((level) => (
                          <td key={level.level}>{level.total.toLocaleString(lang)}</td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </li>
          </ul>
        )}
      </div>
    </section>
  )
}

/**
 * Набор — отдельный блок на более тёмной бумаге: набор — не свойство самого
 * артефакта, и с его описанием он сливаться не должен. Состав (текущий
 * отмечен, остальные — ссылки) и бонусы за число надетых предметов.
 */
function SetBlock({ artifact }: { artifact: Artifact }) {
  const set = setOf(artifact)
  if (!set) return null

  return (
    <section className="wiki-card__section artifact-set" id={SET_ANCHOR}>
      <h3 className="wiki-card__subtitle">
        {fill(t.artifacts.set, { name: nameOf(set) })}
        <span className="wiki-card__subtitle-note">
          — {count(set.members.length, t.artifacts.items)}
        </span>
      </h3>
      <ul className="artifact-set__members">
        {set.members.map((id) => {
          const member = artifactById(id)
          const current = id === artifact.id
          return (
            <li
              key={id}
              className={'artifact-set__member' + (current ? ' artifact-set__member--current' : '')}
            >
              <img
                className="artifact-set__icon"
                src={artifactIcon(member.icon)}
                alt=""
                width={28}
                height={28}
              />
              {current ? (
                <span className="artifact-set__current">{nameOf(member)}</span>
              ) : (
                // переход к другому предмету набора — сразу к набору в его карточке
                <Link
                  to="artifacts"
                  query={{ id: member.id, set: '1' }}
                  state={CARD_STATE}
                  className="artifact-set__link"
                >
                  {nameOf(member)}
                </Link>
              )}
              <span className="artifact-set__slot">{slotName(member)}</span>
            </li>
          )
        })}
      </ul>
      <ol className="artifact-set__bonuses">
        {set.bonuses.map((bonus) => (
          <li key={bonus.count} className="artifact-set__bonus">
            <span className="artifact-set__count">{count(bonus.count, t.artifacts.items)}</span>
            <span>
              <RichText text={bonus.text} />
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Свиток: какие заклинания в нём бывают — значки по школам, ссылками. */
function Scrolls({ artifact }: { artifact: Artifact }) {
  if (!artifact.scrolls) return null
  const spells = artifact.scrolls.map((id) => SPELLS.find((spell) => spell.id === id)!)

  return (
    <section className="wiki-card__section">
      <h3 className="wiki-card__subtitle">
        {t.artifacts.scrolls}
        <span className="wiki-card__subtitle-note">
          {fill(t.artifacts.scrollsNote, { count: String(spells.length) })}
        </span>
      </h3>
      {SCHOOLS.map((school) => {
        const inSchool = spells.filter((spell) => spell.school === school.id)
        if (inSchool.length === 0) return null

        return (
          <div key={school.id} className="scroll-spells">
            <span className="scroll-spells__school">
              <SchoolMark school={school.id} />
              {school.name}
            </span>
            <div className="scroll-spells__icons">
              {inSchool.map((spell) => (
                <SpellMention key={spell.id} spell={spell} iconOnly />
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}
