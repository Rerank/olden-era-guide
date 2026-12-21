import { TALENT_RULES } from '../../data/eliteClasses'
import type { EliteClass, Talent } from '../../data/types'
import { fill, t } from '../../i18n'
import {
  classesOf,
  classFactionName,
  classIcon,
  guaranteedLevels,
  partnerOf,
} from '../../shared/classes/classes'
import { ClassMention, TalentMention } from '../../shared/classes/ClassMention'
import { RichText } from '../../shared/wiki/RichText'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { nameOf, otherNameOf } from '../../shared/names'

type Props = {
  talent: Talent
  /** классы под фильтром фракции: остальные в «Нужен для классов» приглушены */
  matching: EliteClass[]
  index: number
  total: number
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

/**
 * Карточка таланта: бонус, классы, для которых он нужен (с фракцией,
 * кому доступен и вторым талантом пары), и правила получения талантов.
 */
export function TalentCard({ talent, matching, index, total, onStep, onClose }: Props) {
  return (
    <WikiCard
      selectedId={talent.id}
      index={index}
      total={total}
      prevLabel={t.classes.prev}
      nextLabel={t.classes.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header">
        <img
          className="wiki-card__icon"
          src={classIcon(talent.icon)}
          alt=""
          width={72}
          height={72}
        />
        <div>
          <h1 className="wiki-card__name">{nameOf(talent)}</h1>
          <p className="wiki-card__en">{otherNameOf(talent)}</p>
          <p className="wiki-card__tags">
            <span>{t.classes.talentTag}</span>
            <span className="wiki-card__dot">·</span>
            <span>{t.classes.forAll}</span>
          </p>
        </div>
      </header>

      <section className="wiki-card__section">
        <h3 className="wiki-card__subtitle">{t.classes.bonus}</h3>
        <p className="wiki-card__effect">
          <RichText text={talent.effect} />
        </p>
      </section>

      <section className="wiki-card__section">
        <h3 className="wiki-card__subtitle">
          {t.classes.neededFor}
          <span className="wiki-card__subtitle-note">{t.classes.neededForNote}</span>
        </h3>
        <ul className="class-leads-list">
          {classesOf(talent).map((item) => (
            <li
              key={item.id}
              className={
                'class-leads-list__item' +
                (matching.includes(item) ? '' : ' class-leads-list__item--dim')
              }
            >
              <img
                className="class-leads-list__icon"
                src={classIcon(item.icon)}
                alt=""
                width={40}
                height={40}
              />
              <div>
                <p className="class-leads-list__name">
                  <ClassMention item={item} bare />
                </p>
                <p className="class-leads-list__meta">
                  {classFactionName(item)} · {t.classes.types[item.type]} · {t.classes.partner}{' '}
                  <TalentMention talent={partnerOf(item, talent)} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Rules />

      <p className="wiki-card__notes wiki-card__hint">{t.classes.hint}</p>
    </WikiCard>
  )
}

/** Когда герою предлагают таланты — справка плашкой, как формула удара героя. */
function Rules() {
  return (
    <section className="wiki-card__section class-rules">
      <h3 className="wiki-card__subtitle">{t.classes.rules}</h3>
      <dl className="class-rules__table">
        <div className="class-rules__row">
          <dt>{fill(t.classes.levels, { levels: guaranteedLevels() })}</dt>
          <dd>{t.classes.guaranteed}</dd>
        </div>
        {TALENT_RULES.chance.map(({ from, to, percent }) => (
          <div key={from} className="class-rules__row">
            <dt>{fill(t.classes.levelsRange, { from: String(from), to: String(to) })}</dt>
            <dd>
              {percent === 100
                ? t.classes.always
                : fill(t.classes.chance, { percent: String(percent) })}
            </dd>
          </div>
        ))}
      </dl>
      <p className="class-rules__note">{t.classes.rulesNote}</p>
    </section>
  )
}
