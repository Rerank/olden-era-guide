/**
 * Сверка объектов карты (src/data/objects.ts) с базой установленной игры: шансы, охрана
 * и её порядок, расстановка в бою, частота посещений, награды, прирост жилищ, цены и курсы.
 *
 *   node scripts/game-objects.mjs
 *
 * Печатает, что разошлось: «в игре» и «у нас», — правки в данные вносятся вручную.
 * Заодно называет объекты игры, которых в данных нет. Тексты сверяет game-texts.mjs,
 * там же — где лежит архив игры.
 */
import { loadGameTexts } from './game-texts.mjs'
import { CREATURE_TEMPLATES } from '../src/data/creatures.ts'
import { ARENAS, OBJECTS } from '../src/data/objects.ts'
import { SKILLS } from '../src/data/skills.ts'

const game = loadGameTexts()

// ─── Записи базы: логика объекта по его русскому названию ───

/** Свитки в базе названы усилителями магии */
const LOGIC_NAMES = {
  silver_prayer: 'magic_amplifier_1',
  golden_prayer: 'magic_amplifier_2',
  platinum_prayer: 'magic_amplifier_3',
  bronze_prayer: 'magic_amplifier_4',
}
/**
 * Не в справочнике намеренно: ресурсы с земли, свитки, порталы, обзор карты и прочее без наград.
 * underground_lair («Подземный лабиринт») — заготовка: её нет ни в шаблонах, ни на картах игры
 */
const SKIPPED = new RegExp(
  '^(chest|camp_fire|resource_|portal|town_gate|watchtower|wind_rose|flattering_mirror|' +
    'remote_foothold|pocket_dimension|abandoned_outpost|gladiator_|fickle_shrine|campaign|' +
    'block_campaign|underground_lair|barracks_neutral_(2|5)$)',
)

const plain = (s) =>
  s
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/’/g, "'")
    .replace(/\u2011/g, '-')
    .replace(/\u00a0/g, ' ')

const LOGIC = new Map()
for (const record of game.records) {
  // объекты кампании и заготовки custom_ — для редактора карт
  if (!record._file.startsWith('DB/objects_logic/') || record._file.includes('campaign')) continue
  LOGIC.set(record.id, record)
}

const byRu = (items, name) => new Map(items.map((item) => [plain(name(item)), item.id]))
const CREATURES = byRu(CREATURE_TEMPLATES, (creature) => creature.name.ru)
const SKILL_IDS = byRu(SKILLS, (skill) => skill.ru)
const idBy = (ids, sid) => ids.get(plain(game.ru.get(`${sid}_name`) ?? sid)) ?? `?${sid}`
const creature = (sid) => idBy(CREATURES, sid)

// ─── База → вид наших данных ───

/** Кто может посетить и когда посещения сбрасываются → visit */
const VISITS = {
  'Unlimited/None': 'always',
  'OneTime/None': 'once',
  'OneTime/OnStartWeek': 'weekly',
  'EachHeroOneTime/None': 'hero',
  'EachHeroOneTime/OnStartDay': 'heroDaily',
  'EachHeroOneTime/OnStartWeek': 'heroWeekly',
}

const RARITIES = { common: 1, rare: 2, epic: 3, legendary: 4 }

const troops = (units = []) => units.map(({ sid, amount }) => [creature(sid), amount])

function rewardOf({ rewardType, parameters: p }) {
  switch (rewardType) {
    case 'SideResReward':
      return {
        resources: Object.fromEntries(
          p.flatMap((id, i) => (i % 2 ? [] : [[id, Number(p[i + 1])]])),
        ),
      }
    case 'HeroRandomItemsReward':
      return { artifacts: p.map((rarity) => RARITIES[rarity]) }
    case 'HeroUnitsReward':
      return { creatures: [[creature(p[0]), Number(p[1])]] }
    case 'HeroLevelUpReward':
      return { text: `герой ${p[0]}-го уровня` }
    default:
      // проклятия, опыт, навыки: сверяются текстом или не числа
      return {}
  }
}

/** Награды, которые дают вместе, — одной записью. */
const together = (rewards) =>
  rewards.reduce(
    (all, reward) => ({
      ...all,
      ...reward,
      ...(all.resources && reward.resources
        ? { resources: { ...all.resources, ...reward.resources } }
        : {}),
    }),
    {},
  )

const widen = (now, n) => {
  const [min, max] = [now].flat().length === 2 ? now : [now, now]
  return n < min || n > max ? [Math.min(min, n), Math.max(max, n)] : now
}

/**
 * Варианты с ненулевым шансом. Отличаются только количеством ресурсов — складываются
 * в один с диапазоном, как в наших данных.
 */
function variantsOf(record) {
  const rows = new Map()
  for (const { rollChance, guardUnits, rewardSet } of record.variants ?? []) {
    if (!rollChance) continue
    const all = rewardSet.rewards.map(rewardOf)
    const rewards =
      rewardSet.rewardSetApplyType === 'OnlySelected' && all.length > 1 ? all : [together(all)]
    const guard = troops(guardUnits)
    const shape = JSON.stringify([
      guard,
      rewards.map((r) => [r.artifacts, r.creatures, r.text, Object.keys(r.resources ?? {})]),
    ])

    const row = rows.get(shape)
    if (!row) {
      rows.set(shape, { weight: rollChance, ...(guard.length > 0 && { guard }), rewards })
      continue
    }
    row.weight += rollChance
    rewards.forEach(({ resources = {} }, i) => {
      const known = row.rewards[i].resources
      for (const id in resources) known[id] = widen(known[id], resources[id])
    })
  }
  return [...rows.values()]
}

/** Занятые клетки сетки игры: [столбец, строка], по порядку номеров в них. */
const cellsOf = (map, columns) =>
  map
    .flatMap((n, i) => (n ? [{ n, cell: [i % columns, Math.floor(i / columns)] }] : []))
    .sort((a, b) => a.n - b.n)
    .map(({ cell }) => cell)

/**
 * Расстановка в бою: клетки охраны для каждого числа отрядов, какое у объекта бывает,
 * и область игрока. Вариантов области девять — по числу tacticsPlacementSize: у героя
 * без «Тактики» оно 3, навык прибавляет до трёх. Нет арены — отдельной у объекта нет.
 */
function placementOf(record) {
  const arena = game.db.get(`battleArena_interactObject_${record.id}`)
  if (!arena) return undefined
  const { sizeX, variants } = game.db.get(arena.spawnRight[0])
  const areas = game.db
    .get(arena.tacticsPlacementSid)
    .variants.slice(3, 7)
    .map(({ left }) => cellsOf(left, arena.sizeX))
  const counts = new Set(record.variants.map(({ guardUnits }) => guardUnits.length))
  return {
    hero: areas[0],
    ...(text(areas[0]) !== text(areas[3]) && { tactics: true }),
    guard: Object.fromEntries(
      variants
        .filter(({ units }) => counts.has(units))
        // узкая сетка охраны прижата к правому краю поля
        .map(({ units, map }) => [
          units,
          cellsOf(map, sizeX).map(([column, row]) => [column + arena.sizeX - sizeX, row]),
        ]),
    ),
  }
}

/** Поля объекта по базе — только те, что у нас в данных и есть чем проверить. */
function fromGame(object, record) {
  const out = {}
  if (record.visitType) out.visit = VISITS[`${record.visitType}/${record.visitorsResetType}`]

  const cost = record.variants?.[0]?.rewardSet?.rewardCost ?? record.costResArray
  if (cost?.length > 0) out.cost = Object.fromEntries(cost.map((c) => [c.name, c.cost]))

  const hired = record.unitsData?.units?.[0]
  if (hired) {
    out.dwelling = {
      creature: creature(hired.sids[0]),
      weekly: hired.weeklyIncrement,
      growth: Number(record.bonuses?.[0]?.parameters?.[1] ?? 0),
      guard: troops(record.guardUnits),
    }
  }

  if (record.resName) out.gives = { [record.resName]: record.resValue }
  if (object.id === 'pandorasbox') {
    // пять видов наград — наш пересказ 25 вариантов: сверяются только их веса
    const kinds = new Map()
    for (const { rollChance, rewardSet } of record.variants) {
      const kind = rewardSet.rewards[0].rewardType
      if (rollChance) kinds.set(kind, (kinds.get(kind) ?? 0) + rollChance)
    }
    out.weights = [...kinds.values()].sort((a, b) => b - a)
  } else if (object.variants) out.variants = variantsOf(record)
  else if (object.gives && record.variants) out.gives = variantsOf(record)[0].rewards[0].resources

  if (object.variants?.some(({ guard }) => guard)) {
    if (!record.applyDifficultyModifier) out.fixedGuard = true
    out.arena = placementOf(record)
  }
  if (object.skills) {
    out.skills = record.variants.map((v) => idBy(SKILL_IDS, v.rewardSet.rewards[0].parameters[0]))
  }
  if (object.spellRanks) {
    out.spellRanks = record.variants[0].rewardSet.rewards.map((reward) =>
      reward.parameters.slice(1).map((pair) => pair.split(':').map(Number)),
    )
  }
  if (record.extraCharges) {
    out.tiers = { kind: 'upgrade', values: record.extraCharges.map((k) => k * 100) }
  }
  if (object.tiers?.kind === 'chance') out.tiers = { kind: 'chance', values: tierChances(record) }
  if (record.exchangeRate) out.exchange = { to: { dust: record.exchangeRate } }
  if (record.itemsCountPerRarity) {
    out.sells = record.itemsCountPerRarity.flatMap((n, i) => Array(n).fill(i + 1))
  }
  const converter = record.unitsConverterData?.unitsConverter
  if (converter) {
    // в базе есть и безымянные заготовки драконов
    const named = converter.filter(({ sid }) => game.ru.has(`${sid}_name`))
    out.cost = Object.fromEntries(converter[0].costResArray.map((c) => [c.name, c.cost]))
    out.converts = {
      to: creature(converter[0].sidConvert),
      from: named.map(({ sid, countUnit }) => [creature(sid), countUnit]),
    }
  }
  return out
}

/** Шанс ранга у наёмников: доля веса существ ранга, в целых процентах. */
function tierChances({ units }) {
  const tier = new Map(CREATURE_TEMPLATES.map((c) => [c.id, c.tier]))
  const weights = []
  for (const { sids, rollChance } of units) {
    const i = tier.get(creature(sids[0])) - 1
    weights[i] = (weights[i] ?? 0) + rollChance
  }
  const sum = weights.reduce((a, b) => a + b, 0)
  return weights.map((weight) => Math.round((weight / sum) * 100))
}

/** Наши данные в том же виде: проклятия, опыт и порядок обмена в базе записаны иначе. */
function ours(object, field) {
  if (field === 'weights') return object.variants.map(({ weight }) => weight).sort((a, b) => b - a)
  if (field === 'exchange') return { to: object.exchange.to }
  if (field === 'arena') {
    if (!object.arena) return undefined
    const { guard, ...arena } = ARENAS[object.arena]
    const counts = object.variants.map((variant) => variant.guard.length)
    return { ...arena, guard: Object.fromEntries(counts.map((n) => [n, guard[n]])) }
  }
  if (field !== 'variants') return object[field]
  return object.variants.map(({ rewards, ...variant }) => ({
    ...variant,
    rewards: rewards.map((reward) => ({ ...reward, curses: undefined })),
  }))
}

// ─── Сравнение ───

/** Ключи — по алфавиту: порядок ресурсов в базе и в данных разный */
const sorted = (value) =>
  Array.isArray(value)
    ? value.map(sorted)
    : value && typeof value === 'object'
      ? Object.fromEntries(
          Object.keys(value)
            .sort()
            .map((key) => [key, sorted(value[key])]),
        )
      : value
const text = (value) => JSON.stringify(sorted(value))

const names = [...game.ru.keys()].filter(
  (sid) => sid.endsWith('_name') && game.file.get(sid) === 'mapObjects',
)
const known = new Map(OBJECTS.map((object) => [plain(object.ru), object]))
let checked = 0
let wrong = 0

for (const sid of names) {
  const id = sid.slice(0, -'_name'.length)
  if (SKIPPED.test(id)) continue
  const object = known.get(plain(game.ru.get(sid)))
  if (!object) {
    console.log(`нет в данных: ${game.ru.get(sid)} (${id})`)
    wrong++
    continue
  }
  known.delete(plain(object.ru))
  const record = LOGIC.get(LOGIC_NAMES[id] ?? id)
  if (!record) {
    console.log(`нет в базе игры: ${object.ru} (${id})`)
    wrong++
    continue
  }
  checked++
  for (const [field, value] of Object.entries(fromGame(object, record))) {
    if (text(value) === text(ours(object, field))) continue
    wrong++
    console.log(
      `${object.ru} — ${field}\n  в игре: ${text(value)}\n  у нас:  ${text(ours(object, field))}`,
    )
  }
}
for (const object of known.values()) {
  console.log(`у нас есть, в игре нет: ${object.ru}`)
  wrong++
}
console.log(`Проверено объектов: ${checked}, расхождений: ${wrong}`)
process.exitCode = wrong > 0 ? 1 : 0
