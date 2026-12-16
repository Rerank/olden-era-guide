import { useEffect, useState } from 'react'
import { navigate, useQueryParam, useScreen } from '../../app/router'
import { lang, t } from '../../i18n'
import { LAW_FACTIONS } from '../../shared/laws/lawIcons'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { Panel } from '../../shared/ui/Panel'
import { Toggle } from '../../shared/ui/Toggle'
import { lawKey, lawsOf, planOf } from './lawPlan'
import { LawTree } from './LawTree'
// панель фильтров и числа в тексте — как у остальных разделов справочника
import '../../shared/wiki/wiki-layout.css'
import '../../shared/wiki/wiki-text.css'
import './laws.css'

/**
 * Раздел «Законы»: дерево законов фракции и планировщик печатей.
 *
 * Карточки нет: закон короткий, и дерево фракции, как в игре, видно
 * целиком — ранги I–V строками, «Фракция» и «Армия» столбцами.
 * Планировщик включается тумблером: уровни законов выбираются прямо
 * в дереве, а сводка считает печати и открытые ранги. У каждой фракции
 * свой план.
 *
 * Адрес: `laws/?faction=temple`, с подсвеченным законом —
 * `laws/?faction=temple&law=eliteswordsmen` (так открывает поиск).
 */
export function LawsScreen() {
  const factionParam = useQueryParam('faction')
  const lawParam = useQueryParam('law')
  const current = useScreen() === 'laws'
  const urlFaction =
    current && LAW_FACTIONS.some((faction) => faction.id === factionParam)
      ? factionParam
      : undefined

  const [faction, setFaction] = useState(urlFaction ?? LAW_FACTIONS[0].id)
  // адрес сменился («Назад», поиск) — фракция догоняет его прямо при отрисовке
  const [seenFaction, setSeenFaction] = useState(urlFaction)
  if (urlFaction !== seenFaction) {
    setSeenFaction(urlFaction)
    if (urlFaction) setFaction(urlFaction)
  }

  const highlight =
    urlFaction === faction && lawsOf(faction).some((law) => law.id === lawParam) ? lawParam! : null

  const [planning, setPlanning] = useState(false)
  const [levels, setLevels] = useState<ReadonlyMap<string, number>>(new Map())
  const plan = planOf(faction, levels)

  // закон из поиска — в поле зрения: дерево длинное
  useEffect(() => {
    if (highlight) {
      document.getElementById(`law-${faction}-${highlight}`)?.scrollIntoView({ block: 'center' })
    }
  }, [faction, highlight])

  /** Фракция — просто выбор, не переход: «Назад» его не отменяет. */
  function chooseFaction(id: string) {
    setFaction(id)
    navigate('laws', { query: { faction: id }, replace: true })
  }

  function setLevel(key: string, level: number) {
    const next = new Map(levels)
    next.set(key, level)
    setLevels(next)
  }

  /** Сбросить план текущей фракции — планы других остаются. */
  function resetPlan() {
    setLevels(
      new Map([...levels].filter(([key]) => !lawsOf(faction).some((law) => lawKey(law) === key))),
    )
  }

  return (
    <>
      <Panel className="wiki-filters" aria-label={t.laws.panel}>
        <FilterRow id="laws-faction-label" label={t.laws.faction}>
          {LAW_FACTIONS.map((item) => (
            <Chip
              key={item.id}
              pressed={item.id === faction}
              onClick={() => chooseFaction(item.id)}
            >
              {item.name[lang]}
            </Chip>
          ))}
        </FilterRow>
        <div className="law-planner">
          <Toggle id="laws-planner" checked={planning} onChange={setPlanning} />
          <label className="law-planner__label" htmlFor="laws-planner">
            {t.laws.planner}
          </label>
          <span className="law-planner__hint">{t.laws.plannerHint}</span>
        </div>
      </Panel>

      <LawTree
        faction={faction}
        planning={planning}
        levels={levels}
        plan={plan}
        highlight={highlight}
        onLevel={setLevel}
        onReset={resetPlan}
      />
    </>
  )
}
