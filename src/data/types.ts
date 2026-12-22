/**
 * Типы данных справочника: заклинания, навыки, законы, артефакты, герои
 * и подробности о существах, объекты карты, а также постройки городов для планировщика.
 * Сами данные — файлы spells.ts, skills.ts, laws.ts, artifacts.ts, heroes.ts,
 * creatureDetails.ts, buildings.ts и objects.ts рядом; они ведутся вручную. Тексты — как в игре,
 * на русском; английские названия есть у всего, что поиск должен находить по-английски.
 *
 * Записи ссылаются друг на друга по id: герой — на навыки, заклинания
 * и существ, артефакт — на набор и заклинания свитка. Что ссылки целы,
 * проверяет reference.test.ts. Фракции — общие с калькулятором, FACTIONS
 * из creatures.ts.
 *
 * Иконка — путь внутри папки раздела в src/assets/images: «Daylight/Healing_Water.webp»
 * у заклинания лежит в src/assets/images/spells/.
 */
import type { FactionId } from './creatures'

/** Перечни, которые задаёт игра. Остальные id проверяет тест ссылок. */
export type SchoolId = 'daylight' | 'nightshade' | 'arcane' | 'primal' | 'neutral'
export type SkillLevel = 'basic' | 'advanced' | 'expert'
export type SkillCategoryId = 'might' | 'magic' | 'general' | 'faction'
export type HeroType = 'might' | 'magic'

/** Группа в списке: школа магии, категория навыков, слот артефакта. */
export interface Group<Id extends string = string> {
  id: Id
  name: string
}

// ─── Заклинания ───

export interface School extends Group<SchoolId> {
  /** короткое название для узких мест: «Дня», «Ночи» */
  short: string
}

export interface Spell {
  id: string
  ru: string
  en: string
  school: SchoolId
  rank: number
  /** походное — применяется на карте, а не в бою */
  adventure: boolean
  mana: number
  /**
   * Уровни 1–4: первый — полное описание, следующие — изменение к предыдущему;
   * null — у уровня изменений нет
   */
  levels: [string, ...Array<string | null>]
  /** искусная версия; null — её нет */
  masterful: string | null
  /** с какого уровня герой может изучить; null — с любого */
  heroLevel: number | null
  icon: string
}

// ─── Навыки ───

export interface SkillLevelInfo {
  level: SkillLevel
  /** название уровня: «Основы нападения» */
  name: string
  effect: string
  icon: string
}

export interface Subskill {
  id: string
  ru: string
  en: string
  /** уровень навыка, на котором поднавык выбирают */
  level: SkillLevel
  effect: string
  icon: string
  /**
   * навык, с которым эффект поднавыка вдвое сильнее; null — такого нет. Удвоение
   * называет и сам текст эффекта, а по этому полю карточка того навыка собирает
   * «Усиливает чужие поднавыки»
   */
  doubledBy: string | null
}

export interface Skill {
  id: string
  ru: string
  en: string
  category: SkillCategoryId
  /** кому доступен: всем, только воинам или магам, или героям одной фракции */
  access: 'all' | 'warrior' | 'mage' | FactionId
  /** чем навык полезен — одной строкой */
  summary: string
  levels: SkillLevelInfo[]
  subskills: Subskill[]
  /** правило игры, которое навык меняет, — отдельным блоком в карточке; у большинства нет */
  mechanic?: SkillMechanic
  /** кнопки в бою: молитвы «Праведности», стойки «Силы Триумвирата»… — не заклинания */
  actions?: SkillAction[]
}

/**
 * Кнопка навыка на панели героя в бою. Значения по уровням навыка — в тексте
 * через «/»: «+2/4/6» — базовый, продвинутый и экспертный уровень.
 */
export interface SkillAction {
  ru: string
  en: string
  /** заряды концентрации; null — бесплатно */
  energy: number | null
  text: string
}

/** Правило игры рядом с навыком: формула удара героя у «Ратного дела». */
export interface SkillMechanic {
  title: string
  formula: string
  /** из чего формула складывается, пример */
  notes: string[]
}

// ─── Законы ───

export interface Law {
  /** id закона; одинаковый закон у разных фракций — с одним id */
  id: string
  faction: FactionId
  ru: string
  en: string
  /** ранг I–V */
  rank: number
  /** столбец дерева: законы фракции или законы армии */
  category: 'faction' | 'army'
  effect: string
  /** цена каждого уровня в печатях */
  costs: number[]
  icon: string
}

// ─── Артефакты ───

export interface ArtifactLevel {
  level: number
  /** цена этого уровня в алхимической пыли */
  cost: number
  /** сколько пыли потрачено до него всего */
  total: number
}

export interface Artifact {
  id: string
  ru: string
  en: string
  slot: string
  /** 1 — обычный, 2 — редкий, 3 — эпический, 4 — легендарный, 5 — мифический (с патча 0.82.24) */
  rarity: 1 | 2 | 3 | 4 | 5
  effect: string
  /** эффект улучшения; null — артефакт не улучшается */
  upgrade: string | null
  /** цена улучшения в пыли, у многоуровневых — первого; null — не улучшается */
  dust: number | null
  /** набор, в который входит; null — ни в какой */
  set: string | null
  /** цены многоуровневого улучшения; null — улучшение одно */
  levels: ArtifactLevel[] | null
  /** id заклинаний свитка; null — не свиток */
  scrolls: string[] | null
  icon: string
}

export interface ArtifactSet {
  id: string
  ru: string
  en: string
  /** id артефактов набора */
  members: string[]
  /** бонусы по числу собранных предметов */
  bonuses: Array<{ count: number; text: string }>
}

// ─── Герои ───

export interface HeroSpecialization {
  ru: string
  en: string
  /** категория для фильтра — из SPEC_CATEGORIES */
  category: string
  effect: string
  /**
   * рост с уровнем героя; пустая строка — рост сказан в той же фразе, что и эффект
   * («+5% к силе некромантии и ещё +2% за уровни героя: каждые 5»)
   */
  growth: string
  icon: string
  /** существо специализации (id из creatures.ts) — у специализаций на существ */
  creature?: string
}

export interface Hero {
  id: string
  ru: string
  en: string
  faction: FactionId
  type: HeroType
  /** атака, защита, сила магии, знания */
  stats: [number, number, number, number]
  portrait: string
  spec: HeroSpecialization
  /** стартовые навыки; faction — фракционный навык */
  skills: Array<{ id: string; level: SkillLevel; faction?: boolean }>
  /** стартовое заклинание; masterful — искусная версия */
  spell: { id: string; masterful: boolean } | null
  /** заклинания, которые герой знает сверх стартового */
  extraSpells: string[]
  /** стартовая армия: существо (id из creatures.ts) и численность «11–16» */
  army: Array<{ creature: string; count: string }>
}

// ─── Таланты и элитные классы ───

/**
 * Талант — с патча 0.82.24 героя ведут к элитному классу не навыки,
 * а таланты: пара талантов открывает класс. Доступен всем героям.
 */
export interface Talent {
  id: string
  ru: string
  en: string
  /** бонус, который талант даёт сам по себе */
  effect: string
  icon: string
}

export interface EliteClass {
  id: string
  ru: string
  en: string
  faction: FactionId
  /** кому доступен: воинам, магам или и тем и другим */
  type: HeroType | 'both'
  /** пара талантов (id из TALENTS), которая открывает класс */
  talents: [string, string]
  effect: string
  icon: string
}

// ─── Существа: то, чего нет в creatures.ts ───

/** Тип атаки: ближний бой, выстрел или атака на расстоянии (через гекс). */
export interface AttackType {
  id: string
  group: 'melee' | 'ranged' | 'reach'
  ru: string
  text: string
}

/** Тип существа: живое, нежить, воплощение… — без описания мира, только правило. */
export interface CreatureType {
  id: string
  ru: string
  /** можно ли поднять погибших в нежить */
  note: string
}

/** Передвижение: полёт или скачок; по земле — отсутствие записи. */
export interface Movement {
  id: 'fly' | 'teleport'
  ru: string
  text: string
}

/** Общее свойство существ: «Снайпер», «Полёт»… — один текст на всех, у кого оно есть. */
export interface CreatureProperty {
  id: string
  ru: string
  en: string
  /** название без ступени: «Невосприимчивость к заклинаниям» у ступеней I–V */
  family: string
  text: string
}

/** Собственная способность существа. Повторы у линии улучшения хранятся один раз. */
export interface CreatureAbility {
  id: string
  ru: string
  en: string
  kind: 'active' | 'passive'
  /** тип активной способности: «Особая способность», «Атака»… */
  type?: string
  /** сколько зарядов концентрации нужно; null — нисколько */
  energy?: number | null
  /** перезарядка в раундах; null — без перезарядки */
  cd?: number | null
  /** условия применения: «Не завершает ход.» */
  flags?: string | null
  /** на кого не действует; null — ограничений нет */
  except: string | null
  text: string
}

/** Подробности о существе — по id из creatures.ts. Числа для расчёта лежат там. */
export interface CreatureDetails {
  initiative: number
  speed: number
  /** боевой дух: [значение, минимум, максимум] */
  morale: [number, number, number]
  /** удача: [значение, минимум, максимум] */
  luck: [number, number, number]
  /** цена найма: [ресурс, количество] */
  cost: Array<[string, number]>
  /** тип атаки — id из ATTACK_TYPES */
  attack: string
  /** ответный удар: [тип атаки, множитель урона; 1 — полный] */
  counter: [string, number]
  /** тип существа — id из CREATURE_TYPES */
  type: string
  /** передвижение; null — по земле */
  move: Movement['id'] | null
  /** общие свойства — id из CREATURE_PROPERTIES */
  props: string[]
  /** собственные способности — id из CREATURE_ABILITIES */
  abilities: string[]
}

/** Число или диапазон [от, до]: «8–12 дерева». */
export type Amount = number | [min: number, max: number]

/** Ресурсы игры: золото, шесть ресурсов и грааль — цены построек, награды объектов карты. */
export type ResourceId =
  'gold' | 'wood' | 'ore' | 'gemstones' | 'crystals' | 'mercury' | 'dust' | 'graal'

/**
 * Постройка города — клетка дерева строительства фракции. Данные — buildings.ts,
 * по фракциям (id из FACTIONS, без нейтралов); id постройки уникален внутри
 * фракции: «Build_Tier_6_L2» — жилище 6-го ранга, второй уровень.
 */
export interface Building {
  id: string
  ru: string
  en: string
  /** что даёт — как в игре */
  text: string
  /** файл в src/assets/images/buildings */
  icon: string
  /** клетка в дереве строительства: столбец 0–8, строка 0–4 */
  x: number
  y: number
  /** что нужно построить раньше — id построек той же фракции */
  requires: string[]
  /** цена; пустая — у построенного с начала игры */
  cost: Partial<Record<ResourceId, number>>
  /** построено с начала игры на всех шаблонах карт — цену в игре не узнать */
  startBuilt?: true
  /** кого нанимает жилище — id из creatures.ts */
  hires?: string[]
  /** недельный прирост нанимаемых */
  weekly?: number
  /** улучшения на выбор — одно из трёх: у главного здания II–III и укреплений */
  upgrades?: string[]
}

// ─── Объекты карты ───

/** Группы раздела «Объекты»; порядок групп — порядок записей в objects.ts. */
export type ObjectGroupId =
  'battle' | 'income' | 'hero' | 'magic' | 'bonus' | 'find' | 'dwelling' | 'trade'

/**
 * Как часто объект можно посетить: once — один раз за игру, weekly — раз в неделю
 * первому герою, hero… — каждому герою (один раз, раз в неделю, раз в день), always —
 * без ограничений, owned — действует, пока объект ваш, lair — сражение раз в неделю,
 * restocked — набор обновляется каждую неделю.
 */
export type ObjectVisit =
  | 'once'
  | 'weekly'
  | 'hero'
  | 'heroWeekly'
  | 'heroDaily'
  | 'always'
  | 'owned'
  | 'lair'
  | 'restocked'

/** Отряд: существо (id из creatures.ts) и численность. */
export type Troop = [creature: string, count: number]

/** Награда: всё, что в ней есть, дают вместе. */
export interface ObjectReward {
  resources?: Partial<Record<ResourceId, Amount>>
  /** редкости артефактов, по числу на артефакт */
  artifacts?: Artifact['rarity'][]
  creatures?: Troop[]
  /** остальное — словами: опыт, уровень героя, заклинания */
  text?: string
  /** проклятия: вместе с наградой достаётся одно из них или ни одного */
  curses?: string[]
}

export interface ObjectVariant {
  /** вес варианта в игре; шанс — его доля в сумме весов объекта */
  weight: number
  /**
   * Охрана — в порядке базы игры: слева направо, как в её окне «Объект охраняется!».
   * Одинаковые отряды не складываются: по ряду отрядов игрок узнаёт вариант, а с ним
   * и награду, ещё до боя
   */
  guard?: Troop[]
  /** награда; несколько — одна из них на выбор */
  rewards: ObjectReward[]
}

export interface ObjectDwelling {
  /** кого нанимают — id из creatures.ts */
  creature: string
  weekly: number
  /** прибавка к недельному приросту в городах; 0 — у нейтральных жилищ её нет */
  growth: number
  guard: Troop[]
}

/** Клетка поля боя: столбец и строка, считая с нуля от левого верхнего угла. */
export type Cell = [column: number, row: number]

/**
 * Расстановка в бою за объект: around — игрок в центре, охрана вокруг; corners —
 * в противоположных углах; line — игрок слева, охрана справа, как в обычном бою.
 */
export type ArenaId = 'around' | 'corners' | 'line'

export interface Arena {
  /** куда игрок ставит свои отряды, если у героя нет «Тактики» */
  hero: Cell[]
  /** «Тактика» расширяет эту область; нет — клетки одни и те же */
  tactics?: true
  /** клетки охраны по числу отрядов; порядок клеток — как у отрядов в guard */
  guard: Record<number, Cell[]>
}

/** Объект на карте приключений: шахта, жилище, хранилище с охраной, рынок… */
export interface MapObject {
  id: string
  ru: string
  en: string
  group: ObjectGroupId
  /** что делает — как в игре */
  text: string
  /** null — у рынка, таверны и других мест покупки и обмена */
  visit: ObjectVisit | null
  icon: string
  /** что даёт, если это сказано в самом описании: шахты, хранилища, «Мираж» */
  gives?: Partial<Record<ResourceId, Amount>>
  cost?: Partial<Record<ResourceId, number>>
  /** расстановка в бою; нет — отдельной у объекта нет: жилища, банки драконов */
  arena?: ArenaId
  /** за что цена: за каждый навык или превращение; нет — за посещение */
  costPer?: 'skill' | 'conversion'
  variants?: ObjectVariant[]
  dwelling?: ObjectDwelling
  /** численность охраны не зависит от сложности нейтральных отрядов */
  fixedGuard?: true
  /** алтарь школы: у каждого из предложенных заклинаний — ранги и их шансы в процентах */
  spellRanks?: Array<Array<[rank: number, chance: number]>>
  /** навыки, один из которых достаётся герою, — id из SKILLS */
  skills?: string[]
  /** проценты по рангам существ I–VII: цена улучшения от обычной или шанс ранга */
  tiers?: { kind: 'upgrade' | 'chance'; values: number[] }
  /** обмен: единица любого из ресурсов from — на to */
  exchange?: { from: ResourceId[]; to: Partial<Record<ResourceId, number>> }
  /** редкости артефактов в продаже */
  sells?: Artifact['rarity'][]
  /** превращение: сколько каких существ нужно за одно существо to */
  converts?: { to: string; from: Troop[] }
  /** наше пояснение: чего нет в описании игры или что в нём неточно */
  note?: string
}
