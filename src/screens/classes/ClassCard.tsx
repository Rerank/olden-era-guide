import type { EliteClass, Talent } from '../../data/types'
import { fill, t } from '../../i18n'
import { classesOfFaction, classFactionName, classIcon, pairOf } from '../../shared/classes/classes'
import { ClassMention, TalentMention } from '../../shared/classes/ClassMention'
import { RichText } from '../../shared/wiki/RichText'
import { WikiCard } from '../../shared/wiki/WikiCard'
import { nameOf, otherNameOf } from '../../shared/names'

type Props = {
  item: EliteClass
  /** место в списке под фильтрами; -1 — фильтры его прячут */
  index: number
  total: number
  onStep: (delta: 1 | -1) => void
  onClose: () => void
}

/**
 * Карточка элитного класса: эффект, «Как получить» — два таланта пары
 * плашками через «+», — и другие классы той же фракции с их парами.
 */
export function ClassCard({ item, index, total, onStep, onClose }: Props) {
  const [first, second] = pairOf(item)
  const others = classesOfFaction(item.faction).filter((other) => other.id !== item.id)

  return (
    <WikiCard
      selectedId={item.id}
      index={index}
      total={total}
      prevLabel={t.classes.prev}
      nextLabel={t.classes.next}
      onStep={onStep}
      onClose={onClose}
    >
      <header className="wiki-card__header">
        <img className="wiki-card__icon" src={classIcon(item.icon)} alt="" width={72} height={72} />
        <div>
          <h1 className="wiki-card__name">{nameOf(item)}</h1>
          <p className="wiki-card__en">{otherNameOf(item)}</p>
          <p className="wiki-card__tags">
            <span>{t.classes.classTag}</span>
            <span className="wiki-card__dot">·</span>
            <span>{classFactionName(item)}</span>
            <span className="wiki-card__dot">·</span>
            <span>{t.classes.types[item.type]}</span>
          </p>
        </div>
      </header>

      <section className="wiki-card__section">
        <h3 className="wiki-card__subtitle">{t.classes.effect}</h3>
        <p className="wiki-card__effect">
          <RichText text={item.effect} />
        </p>
      </section>

      <section className="wiki-card__section">
        <h3 className="wiki-card__subtitle">
          {t.classes.howTo}
          <span className="wiki-card__subtitle-note">{t.classes.howToNote}</span>
        </h3>
        <div className="class-recipe">
          <RecipeTalent talent={first} />
          <span className="class-recipe__plus" aria-hidden="true">
            +
          </span>
          <RecipeTalent talent={second} />
        </div>
        <p className="class-note">{t.classes.howToRule}</p>
      </section>

      <section className="wiki-card__section">
        <h3 className="wiki-card__subtitle">
          {fill(t.classes.others, {
            faction: t.laws.genitive[item.faction as keyof typeof t.laws.genitive],
          })}
        </h3>
        <ul className="class-links">
          {others.map((other) => {
            const [a, b] = pairOf(other)
            return (
              <li key={other.id} className="class-links__item">
                <ClassMention item={other} />
                <span className="class-links__meta">{t.classes.types[other.type]}</span>
                <span className="class-links__pair">
                  <TalentMention talent={a} /> + <TalentMention talent={b} />
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <p className="wiki-card__notes wiki-card__hint">{t.classes.hint}</p>
    </WikiCard>
  )
}

/** Талант пары плашкой: значок, название ссылкой и бонус. */
function RecipeTalent({ talent }: { talent: Talent }) {
  return (
    <div className="class-recipe__talent">
      <img
        className="class-recipe__icon"
        src={classIcon(talent.icon)}
        alt=""
        width={48}
        height={48}
      />
      <div>
        <p className="class-recipe__name">
          <TalentMention talent={talent} bare />
        </p>
        <p className="class-recipe__effect">
          <RichText text={talent.effect} />
        </p>
      </div>
    </div>
  )
}
