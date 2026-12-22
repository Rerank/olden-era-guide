import { describe, expect, test } from 'vitest'
import { ARTIFACT_SETS, ARTIFACT_SLOTS, ARTIFACTS } from './artifacts'
import { BUILDINGS } from './buildings'
import {
  ATTACK_TYPES,
  CREATURE_ABILITIES,
  CREATURE_DETAILS,
  CREATURE_PROPERTIES,
  CREATURE_TYPES,
  RESOURCES,
} from './creatureDetails'
import { CREATURE_TEMPLATES, FACTIONS } from './creatures'
import { ELITE_CLASSES, TALENTS } from './eliteClasses'
import { HEROES, SPEC_CATEGORIES } from './heroes'
import { LAWS } from './laws'
import { ARENAS, OBJECTS } from './objects'
import { SKILLS } from './skills'
import { SPELLS } from './spells'

/**
 * Целостность данных справочника — то, чего не видят типы: id не повторяются,
 * ссылки между разделами ведут на существующие записи, у каждой записи есть
 * иконка, а лишних иконок нет. Данные ведутся вручную: тест ловит переименование,
 * после которого ссылка осталась бы битой, и забытую или лишнюю иконку.
 *
 * Каждый тест возвращает список нарушителей — при падении сразу видно, кто.
 */

const ids = <T extends { id: string }>(items: T[]) => new Set(items.map((item) => item.id))
const duplicates = (values: string[]) => values.filter((value, i) => values.indexOf(value) !== i)
const missing = (values: string[], known: Set<string>) =>
  values.filter((value) => !known.has(value))

const CREATURE_IDS = ids(CREATURE_TEMPLATES)
const SPELL_IDS = ids(SPELLS)
const SKILL_IDS = ids(SKILLS)
const ARTIFACT_IDS = ids(ARTIFACTS)
const SET_IDS = ids(ARTIFACT_SETS)
/** фракции городов — у нейтралов нет ни героев, ни законов */
const TOWN_FACTIONS = new Set<string>(FACTIONS.map((f) => f.id).filter((id) => id !== 'neutral'))

describe('id не повторяются', () => {
  test('внутри каждого раздела', () => {
    expect(duplicates(SPELLS.map((s) => s.id))).toEqual([])
    expect(duplicates(SKILLS.map((s) => s.id))).toEqual([])
    expect(duplicates(SKILLS.flatMap((s) => s.subskills.map((sub) => sub.id)))).toEqual([])
    expect(duplicates(ARTIFACTS.map((a) => a.id))).toEqual([])
    expect(duplicates(ARTIFACT_SETS.map((s) => s.id))).toEqual([])
    expect(duplicates(HEROES.map((h) => h.id))).toEqual([])
    // классы и таланты — один список раздела, id общие
    expect(duplicates([...ELITE_CLASSES, ...TALENTS].map((item) => item.id))).toEqual([])
    expect(duplicates(OBJECTS.map((object) => object.id))).toEqual([])
    expect(duplicates(CREATURE_ABILITIES.map((a) => a.id))).toEqual([])
    expect(duplicates(CREATURE_PROPERTIES.map((p) => p.id))).toEqual([])
    for (const list of Object.values(BUILDINGS))
      expect(duplicates(list.map((b) => b.id))).toEqual([])
  })

  test('закон — один на фракцию: одинаковый id бывает только у разных фракций', () => {
    expect(duplicates(LAWS.map((law) => `${law.faction}:${law.id}`))).toEqual([])
  })
})

describe('ссылки ведут на существующие записи', () => {
  test('элитный класс: фракция и пара талантов', () => {
    const factions = new Set(FACTIONS.map((faction) => faction.id))
    const talents = ids(TALENTS)
    expect(
      missing(
        ELITE_CLASSES.map((item) => item.faction),
        factions,
      ),
    ).toEqual([])
    expect(
      missing(
        ELITE_CLASSES.flatMap((item) => item.talents),
        talents,
      ),
    ).toEqual([])
    // пара — два разных таланта, и каждый талант нужен хоть одному классу
    expect(ELITE_CLASSES.filter((item) => item.talents[0] === item.talents[1])).toEqual([])
    const used = new Set(ELITE_CLASSES.flatMap((item) => item.talents))
    expect(TALENTS.filter((talent) => !used.has(talent.id)).map((talent) => talent.id)).toEqual([])
  })

  test('элитные классы фракции: четыре — воин, маг и два общих, у Роя все общие', () => {
    for (const faction of new Set(ELITE_CLASSES.map((item) => item.faction))) {
      const types = ELITE_CLASSES.filter((item) => item.faction === faction)
        .map((item) => item.type)
        .sort()
      expect(types, faction).toEqual(
        faction === 'hive' ? ['both', 'both', 'both', 'both'] : ['both', 'both', 'magic', 'might'],
      )
    }
  })

  test('герой: фракция, навыки, заклинания, существа армии и специализации', () => {
    const categories = new Set(SPEC_CATEGORIES)

    expect(HEROES.filter((h) => !TOWN_FACTIONS.has(h.faction)).map((h) => h.id)).toEqual([])
    expect(
      missing(
        HEROES.flatMap((h) => h.skills.map((s) => s.id)),
        SKILL_IDS,
      ),
    ).toEqual([])
    const spells = HEROES.flatMap((h) => [...(h.spell ? [h.spell.id] : []), ...h.extraSpells])
    expect(missing(spells, SPELL_IDS)).toEqual([])
    const creatures = HEROES.flatMap((h) => [
      ...h.army.map((unit) => unit.creature),
      ...(h.spec.creature ? [h.spec.creature] : []),
    ])
    expect(missing(creatures, CREATURE_IDS)).toEqual([])
    expect(HEROES.filter((h) => !categories.has(h.spec.category)).map((h) => h.id)).toEqual([])
  })

  test('навык: доступ фракции и навык, который усиливает поднавык', () => {
    const access = SKILLS.map((s) => s.access).filter(
      (a) => !['all', 'warrior', 'mage'].includes(a),
    )
    expect(missing(access, TOWN_FACTIONS)).toEqual([])
    const doubledBy = SKILLS.flatMap((s) => s.subskills.flatMap((sub) => sub.doubledBy ?? []))
    expect(missing(doubledBy, SKILL_IDS)).toEqual([])
  })

  test('закон: фракция города', () => {
    expect(LAWS.filter((law) => !TOWN_FACTIONS.has(law.faction)).map((law) => law.id)).toEqual([])
  })

  test('артефакт: слот, набор и заклинания свитка; состав набора сходится с артефактами', () => {
    const slots = ids(ARTIFACT_SLOTS)
    expect(ARTIFACTS.filter((a) => !slots.has(a.slot)).map((a) => a.id)).toEqual([])
    expect(
      missing(
        ARTIFACTS.flatMap((a) => a.set ?? []),
        SET_IDS,
      ),
    ).toEqual([])
    expect(
      missing(
        ARTIFACTS.flatMap((a) => a.scrolls ?? []),
        SPELL_IDS,
      ),
    ).toEqual([])
    expect(
      missing(
        ARTIFACT_SETS.flatMap((s) => s.members),
        ARTIFACT_IDS,
      ),
    ).toEqual([])

    const mismatched = ARTIFACT_SETS.filter((set) =>
      set.members.some((id) => ARTIFACTS.find((a) => a.id === id)?.set !== set.id),
    )
    expect(mismatched.map((s) => s.id)).toEqual([])
  })

  test('существо: подробности есть у каждого существа калькулятора, и только у них', () => {
    expect(missing([...CREATURE_IDS], new Set(Object.keys(CREATURE_DETAILS)))).toEqual([])
    expect(missing(Object.keys(CREATURE_DETAILS), CREATURE_IDS)).toEqual([])
  })

  test('существо: цена в золоте в калькуляторе — та же, что в подробностях справочника', () => {
    const gold = (id: string) =>
      CREATURE_DETAILS[id].cost.find(([resource]) => resource === 'gold')?.[1]
    expect(CREATURE_TEMPLATES.filter((c) => c.gold !== gold(c.id)).map((c) => c.id)).toEqual([])
  })

  test('существо: тип атаки, ответный удар, тип существа, свойства, способности и цена', () => {
    const details = Object.values(CREATURE_DETAILS)
    const attacks = ids(ATTACK_TYPES)
    expect(
      missing(
        details.map((d) => d.attack),
        attacks,
      ),
    ).toEqual([])
    expect(
      missing(
        details.map((d) => d.counter[0]),
        attacks,
      ),
    ).toEqual([])
    expect(
      missing(
        details.map((d) => d.type),
        ids(CREATURE_TYPES),
      ),
    ).toEqual([])
    expect(
      missing(
        details.flatMap((d) => d.props),
        ids(CREATURE_PROPERTIES),
      ),
    ).toEqual([])
    expect(
      missing(
        details.flatMap((d) => d.abilities),
        ids(CREATURE_ABILITIES),
      ),
    ).toEqual([])
    const resources = new Set(Object.keys(RESOURCES))
    expect(
      missing(
        details.flatMap((d) => d.cost.map(([resource]) => resource)),
        resources,
      ),
    ).toEqual([])
  })

  test('объекты карты: существа и навыки — из справочника, у навыка героя нет повторов', () => {
    const creatures = OBJECTS.flatMap(({ variants = [], dwelling, converts }) => [
      ...variants.flatMap(({ guard = [], rewards }) => [
        ...guard,
        ...rewards.flatMap((reward) => reward.creatures ?? []),
      ]),
      ...(dwelling ? [[dwelling.creature] as const, ...dwelling.guard] : []),
      ...(converts ? [[converts.to] as const, ...converts.from] : []),
    ]).map(([id]) => id)
    expect(missing(creatures, CREATURE_IDS)).toEqual([])

    const skills = OBJECTS.flatMap((object) => object.skills ?? [])
    expect(missing(skills, SKILL_IDS)).toEqual([])
    expect(duplicates(skills)).toEqual([])
  })

  test('объекты карты: группы идут подряд, у вариантов есть вес и награда, отрядов охраны не больше семи', () => {
    // список и фильтр берут порядок групп из данных: разорванная группа вышла бы дважды
    const runs = OBJECTS.map((object) => object.group).filter(
      (group, i, all) => group !== all[i - 1],
    )
    expect(duplicates(runs)).toEqual([])

    const wrong = OBJECTS.filter(({ variants }) =>
      variants?.some(
        ({ weight, guard, rewards }) =>
          !(weight > 0) ||
          rewards.length === 0 ||
          (guard && (guard.length < 1 || guard.length > 7)),
      ),
    )
    expect(wrong.map((object) => object.id)).toEqual([])
    // охрана — либо у всех вариантов объекта, либо ни у одного: столбец таблицы один на всех
    const partly = OBJECTS.filter(
      ({ variants = [] }) => new Set(variants.map(({ guard }) => Boolean(guard))).size > 1,
    )
    expect(partly.map((object) => object.id)).toEqual([])
  })

  test('расстановка в бою: у каждого отряда охраны своя клетка на поле, не занятая игроком', () => {
    for (const { id, arena, variants = [] } of OBJECTS) {
      if (!arena) continue
      const { hero, guard: cells } = ARENAS[arena]
      for (const { guard = [] } of variants) {
        expect(cells[guard.length], `${id}: ${guard.length}`).toHaveLength(guard.length)
        expect(duplicates([...hero, ...cells[guard.length]].map(String)), id).toEqual([])
      }
    }
    // поле 13 × 11, чётные строки (с нуля) на клетку короче
    const outside = Object.values(ARENAS)
      .flatMap(({ hero, guard }) => [...hero, ...Object.values(guard).flat()])
      .filter(([column, row]) => row > 10 || column > (row % 2 ? 12 : 11))
    expect(outside).toEqual([])
  })

  test('жилище на карте: прибавка к приросту есть у фракционных и только у них', () => {
    const faction = new Map(CREATURE_TEMPLATES.map((c) => [c.id, c.faction]))
    const wrong = OBJECTS.filter(
      ({ dwelling }) =>
        dwelling && dwelling.growth > 0 !== (faction.get(dwelling.creature) !== 'neutral'),
    )
    expect(wrong.map((object) => object.id)).toEqual([])
  })

  test('постройки: у каждой фракции городов, требования — в той же фракции, найм — существа калькулятора', () => {
    expect(Object.keys(BUILDINGS).sort()).toEqual([...TOWN_FACTIONS].sort())
    for (const [faction, list] of Object.entries(BUILDINGS)) {
      const known = ids(list)
      expect(
        missing(
          list.flatMap((b) => b.requires),
          known,
        ),
        faction,
      ).toEqual([])
      expect(
        missing(
          list.flatMap((b) => b.hires ?? []),
          CREATURE_IDS,
        ),
        faction,
      ).toEqual([])
      // прирост в описании жилища — тот же, что у нанимаемых существ в калькуляторе и рейтинге
      const growth = new Map(CREATURE_TEMPLATES.map((c) => [c.id, c.growth]))
      expect(
        list.filter((b) => b.hires?.some((id) => growth.get(id) !== b.weekly)).map((b) => b.id),
        faction,
      ).toEqual([])
      // клетки дерева не повторяются, требования стоят выше зависимой — линии идут сверху вниз
      expect(duplicates(list.map((b) => `${b.x}:${b.y}`)), faction).toEqual([])
      const row = new Map(list.map((b) => [b.id, b.y]))
      expect(
        list.filter((b) => b.requires.some((r) => row.get(r)! >= b.y)).map((b) => b.id),
        faction,
      ).toEqual([])
    }
  })
})

/*
 * Иконки — по путям из данных: «Daylight/Healing_Water.webp» у заклинания
 * лежит в src/assets/images/spells/. Только пути, без загрузки файлов.
 */
const ICON_FILES: Record<string, string[]> = {
  spells: Object.keys(import.meta.glob('../assets/images/spells/**/*.webp')),
  skills: Object.keys(import.meta.glob('../assets/images/skills/**/*.webp')),
  laws: Object.keys(import.meta.glob('../assets/images/laws/**/*.webp')),
  artifacts: Object.keys(import.meta.glob('../assets/images/artifacts/**/*.webp')),
  heroes: Object.keys(import.meta.glob('../assets/images/heroes/**/*.webp')),
  buildings: Object.keys(import.meta.glob('../assets/images/buildings/**/*.webp')),
  objects: Object.keys(import.meta.glob('../assets/images/objects/**/*.webp')),
  'elite-classes': Object.keys(import.meta.glob('../assets/images/elite-classes/**/*.webp')),
}

const ICONS_IN_DATA: Record<string, string[]> = {
  spells: SPELLS.map((s) => s.icon),
  skills: SKILLS.flatMap((s) => [
    ...s.levels.map((l) => l.icon),
    ...s.subskills.map((sub) => sub.icon),
  ]),
  laws: LAWS.map((law) => law.icon),
  artifacts: ARTIFACTS.map((a) => a.icon),
  heroes: HEROES.flatMap((h) => [h.portrait, h.spec.icon]),
  buildings: Object.values(BUILDINGS).flatMap((list) => list.map((b) => b.icon)),
  objects: OBJECTS.map((object) => object.icon),
  'elite-classes': [...ELITE_CLASSES, ...TALENTS].map((item) => item.icon),
}

describe('иконки', () => {
  for (const section of Object.keys(ICON_FILES)) {
    const files = new Set(
      ICON_FILES[section].map((file) => file.slice(`../assets/images/${section}/`.length)),
    )
    const used = new Set(ICONS_IN_DATA[section])

    test(`${section}: у каждой записи есть файл иконки, лишних файлов нет`, () => {
      expect(missing([...used], files)).toEqual([])
      expect(missing([...files], used)).toEqual([])
    })
  }
})
