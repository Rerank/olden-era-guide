import { LAW_RANK_THRESHOLDS } from '../../data/laws'
import type { Law } from '../../data/types'
import { fill, t } from '../../i18n'
import { lawIcon } from '../../shared/laws/lawIcons'
import { count, plural } from '../../shared/plural'
import { ROMAN } from '../../shared/roman'
import { Button } from '../../shared/ui/Button'
import { Panel, PanelTitle } from '../../shared/ui/Panel'
import {
  allSeals,
  lawKey,
  lawsOf,
  levelOf,
  parseLawEffect,
  RANKS,
  SEALS_PER_GAME,
  type Levels,
  type Plan,
} from './lawPlan'
import { nameOf } from '../../shared/names'
import { numClass, toneClass } from '../../shared/wiki/marks'

type Props = {
  faction: string
  planning: boolean
  levels: Levels
  plan: Plan
  /** id закона, открытого из поиска, — подсвечен */
  highlight: string | null
  onLevel: (key: string, level: number) => void
  onReset: () => void
}

/**
 * Дерево законов фракции: шапка со сводкой (прилипает к верху окна —
 * счёт печатей нужен всё время), подписи столбцов и ранги I–V строками.
 */
export function LawTree({ faction, planning, levels, plan, highlight, onLevel, onReset }: Props) {
  const laws = lawsOf(faction)
  const genitive = t.laws.genitive[faction as keyof typeof t.laws.genitive]

  return (
    <Panel
      className="law-tree"
      aria-labelledby="law-tree-title"
      headerClassName="law-tree__header"
      header={
        <>
          <PanelTitle id="law-tree-title">
            {fill(t.laws.treeTitle, { faction: genitive })}
          </PanelTitle>
          <div className="law-plan">
            {planning ? (
              <PlanSummary plan={plan} onReset={onReset} />
            ) : (
              <p className="law-plan__meta">
                {fill(t.laws.summary, {
                  laws: count(laws.length, t.laws.count),
                  seals: count(allSeals(faction), t.laws.seals),
                })}
              </p>
            )}
          </div>
        </>
      }
    >
      <div className="law-tree__columns" aria-hidden="true">
        <span>{t.laws.columns.rank}</span>
        <span>
          {t.laws.columns.faction}{' '}
          <span className="law-tree__columns-note">{t.laws.columns.factionNote}</span>
        </span>
        <span>
          {t.laws.columns.army}{' '}
          <span className="law-tree__columns-note">{t.laws.columns.armyNote}</span>
        </span>
      </div>

      {RANKS.map((rank) => {
        const inRank = laws.filter((law) => law.rank === rank)
        const locked = planning && !plan.open(rank)
        const column = (category: Law['category'], label: string) => (
          <div className="law-rank__col" data-label={label}>
            {inRank
              .filter((law) => law.category === category)
              .map((law) => (
                <LawRow
                  key={law.id}
                  law={law}
                  planning={planning}
                  level={planning ? levelOf(levels, law) : 0}
                  locked={locked}
                  highlighted={law.id === highlight}
                  onLevel={(level) => onLevel(lawKey(law), level)}
                />
              ))}
          </div>
        )

        return (
          <section
            key={rank}
            className={'law-rank' + (locked ? ' law-rank--locked' : '')}
            aria-label={fill(t.laws.rank, { rank: ROMAN[rank - 1] })}
          >
            <div className="law-rank__head">
              <span className="law-rank__num">{ROMAN[rank - 1]}</span>
              <span className="law-rank__rule">
                <RankRule rank={rank} planning={planning} plan={plan} />
              </span>
            </div>
            {column('faction', t.laws.columns.faction)}
            {column('army', t.laws.columns.army)}
          </section>
        )
      })}

      <p className="law-tree__notes">{t.laws.notes}</p>
    </Panel>
  )
}

/** Когда открывается ранг; в планировщике — открыт ли уже и сколько не хватает. */
function RankRule({ rank, planning, plan }: { rank: number; planning: boolean; plan: Plan }) {
  if (rank === 1) return t.laws.openNow
  const threshold = planning ? plan.threshold(rank) : LAW_RANK_THRESHOLDS[rank - 1]
  const rule = fill(t.laws.after, {
    count: `${threshold} ${plural(threshold, t.laws.sealsAfter)}`,
  })
  if (!planning) return rule

  return (
    <>
      {rule} ·{' '}
      {plan.open(rank) ? (
        <span className="law-rank__open">{t.laws.opened}</span>
      ) : (
        <span className="law-rank__closed">
          {fill(t.laws.need, { count: String(threshold - plan.spentBelow(rank)) })}
        </span>
      )}
    </>
  )
}

/** Сводка планировщика: потрачено, открытые ранги, сколько до следующего и ошибки плана. */
function PlanSummary({ plan, onReset }: { plan: Plan; onReset: () => void }) {
  const open = RANKS.filter(plan.open)
  const next = RANKS.find((rank) => !plan.open(rank))
  const opened =
    open.length === RANKS.length
      ? t.laws.allOpen
      : open.length === 1
        ? fill(t.laws.oneOpen, { rank: ROMAN[0] })
        : fill(t.laws.someOpen, { first: ROMAN[0], last: ROMAN[open.length - 1] })

  const warnings = [
    plan.total > SEALS_PER_GAME && t.laws.tooMany,
    plan.invalid.length > 0 &&
      fill(t.laws.invalid, { count: count(plan.invalid.length, t.laws.count) }),
  ].filter(Boolean)

  return (
    <>
      <p className="law-plan__line">
        <b className="law-plan__spent">{plan.total}</b>{' '}
        {fill(t.laws.spentOf, { total: String(SEALS_PER_GAME) })} · {opened}
        {next &&
          ` · ${fill(t.laws.toNext, {
            rank: ROMAN[next - 1],
            count: count(plan.threshold(next) - plan.spentBelow(next), t.laws.seals),
          })}`}
      </p>
      {warnings.length > 0 && <p className="law-plan__warning">{warnings.join(' · ')}</p>}
      <Button variant="small" quiet disabled={plan.total === 0} onClick={onReset}>
        {t.laws.reset}
      </Button>
    </>
  )
}

type RowProps = {
  law: Law
  planning: boolean
  /** выбранный уровень; вне планировщика — 0 */
  level: number
  /** ранг закрыт: новые уровни взять нельзя */
  locked: boolean
  highlighted: boolean
  onLevel: (level: number) => void
}

/**
 * Закон: иконка, название с эффектом, цена уровней в печатях. В планировщике
 * под эффектом — кнопки уровней: взятые красные, щелчок по верхнему взятому
 * снимает его — отдельная кнопка «не брать» не нужна.
 */
function LawRow({ law, planning, level, locked, highlighted, onLevel }: RowProps) {
  const className = [
    'law',
    highlighted && 'law--highlight',
    level > 0 && 'law--taken',
    locked && level > 0 && 'law--invalid',
  ]
    .filter(Boolean)
    .join(' ')
  const price = law.costs
    .map((cost, i) => fill(t.laws.priceLevel, { level: String(i + 1), cost: String(cost) }))
    .join(', ')

  return (
    <article className={className} id={`law-${law.faction}-${law.id}`}>
      <img
        className="law__icon"
        src={lawIcon(law.icon)}
        alt=""
        width={40}
        height={40}
        loading="lazy"
      />
      <div className="law__body">
        <h4 className="law__name">{nameOf(law)}</h4>
        <p className="law__effect">
          <LawEffect text={law.effect} level={level} />
        </p>
      </div>
      <span className="law__price" title={fill(t.laws.price, { list: price })}>
        {law.costs.join(' + ')}
      </span>

      {planning && (
        <div
          className="law__steps"
          role="group"
          aria-label={fill(t.laws.steps, { name: nameOf(law) })}
        >
          {law.costs.map((_, i) => {
            const value = i + 1
            const taken = value <= level
            return (
              <Button
                key={value}
                variant="small"
                quiet={!taken}
                className="law__step"
                aria-pressed={taken}
                title={value === level ? t.laws.drop : fill(t.laws.take, { level: String(value) })}
                disabled={locked && value > level}
                onClick={() => onLevel(value === level ? value - 1 : value)}
              >
                {fill(t.laws.step, { level: String(value) })}
              </Button>
            )
          })}
        </div>
      )}
    </article>
  )
}

/**
 * Эффект: значения через «/» — по уровням. В планировщике значение
 * выбранного уровня выделено, остальные притихают. Прочие числа — моноширинные.
 */
function LawEffect({ text, level }: { text: string; level: number }) {
  return parseLawEffect(text).map((part, index) => {
    if (part.kind === 'text') {
      return part.tone ? (
        <span key={index} className={toneClass(part.tone)}>
          {part.text}
        </span>
      ) : (
        part.text
      )
    }
    if (part.kind === 'number') {
      return (
        <span key={index} className={numClass(part.tone)}>
          {part.text}
        </span>
      )
    }
    // подсветка игры — цветом всей группы; притихшие уровни планировщика так и остаются тихими
    return (
      <span key={index} className={'law-values' + (part.tone ? ` law-values--${part.tone}` : '')}>
        {part.values.map((value, i) => (
          <span key={i}>
            {i > 0 && <span className="law-values__sep">/</span>}
            <span
              className={
                'law-values__v' +
                (level === 0 ? '' : i === level - 1 ? ' law-values__v--on' : ' law-values__v--off')
              }
            >
              {value}
            </span>
          </span>
        ))}
      </span>
    )
  })
}
