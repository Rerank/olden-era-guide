import { ARTIFACT_SETS, ARTIFACTS } from '../../data/artifacts'
import { CREATURE_PROPERTIES, MOVEMENT } from '../../data/creatureDetails'
import { CREATURE_TEMPLATES } from '../../data/creatures'
import { ELITE_CLASSES, TALENTS } from '../../data/eliteClasses'
import { HEROES } from '../../data/heroes'
import { LAWS } from '../../data/laws'
import { OBJECTS } from '../../data/objects'
import { SKILLS } from '../../data/skills'
import { SPELLS } from '../../data/spells'
import { fill, lang, t } from '../../i18n'
import { artifactById, artifactIcon, slotName } from '../artifacts/artifacts'
import { classesOf, classFactionName, classIcon, pairText } from '../classes/classes'
import { creatureIcon } from '../creatures/creatureIcons'
import { plainText } from '../creatures/creatureMarkup'
import {
  abilitiesOf,
  attackGroup,
  FAMILIES,
  FAMILY_COUNT,
  factionName,
} from '../creatures/creatures'
import { heroFactionName, heroIcon } from '../heroes/heroes'
import { lawIcon } from '../laws/lawIcons'
import { objectIcon, sectionTitle } from '../objects/objects'
import { count } from '../plural'
import { ROMAN } from '../roman'
import { parentOf, skillIcon, subskillPlace } from '../skills/skills'
import { spellIcon } from '../spells/spellIcons'
import { normalizeName, type SearchEntry } from './search'
import { nameOf } from '../names'
import { stripMarks } from '../wiki/marks'

/**
 * Всё, что находит поиск по справочнику, — записи из данных разделов.
 *
 * Модуль тянет за собой данные всех разделов, поэтому шапка грузит его
 * лениво, при первом открытии поиска (SiteSearch.tsx): калькулятору
 * справочник не нужен, пока его не ищут.
 *
 * Новый раздел добавляет сюда свои записи, а свой вид — в SEARCH_TYPES
 * в search.ts.
 */
const ENTRIES: SearchEntry[] = [
  // существо находят имя и, ниже, тексты его способностей
  ...CREATURE_TEMPLATES.map((creature): SearchEntry => ({
    type: 'creature',
    screen: 'creatures',
    query: { id: creature.id },
    title: nameOf(creature.name),
    icon: creatureIcon(creature.id),
    square: true,
    meta: fill(t.search.meta.creature, {
      faction: factionName(creature),
      tier: ROMAN[creature.tier - 1],
      attack: t.creatures.attackGroups[attackGroup(creature)].toLocaleLowerCase(lang),
    }),
    name: normalizeName(`${creature.name.ru} ${creature.name.en}`),
    text: abilitiesOf(creature)
      .map((ability) => `${nameOf(ability)}: ${plainText(ability.text)}`)
      .join(' · '),
  })),
  // свойство («дуэлянт», «полёт») — выбор ставит фильтр списка существ
  ...FAMILIES.map((family): SearchEntry => {
    const props = CREATURE_PROPERTIES.filter((prop) => prop.family === family)
    const move = MOVEMENT.find((item) => nameOf(item) === family)
    return {
      type: 'prop',
      screen: 'creatures',
      query: { prop: family },
      title: family,
      meta: fill(t.search.meta.prop, {
        count: count(FAMILY_COUNT.get(family) ?? 0, t.creatures.count),
      }),
      name: normalizeName([family, ...props.map((prop) => prop.en)].join(' ')),
      text: plainText(move ? move.text : props[0].text),
    }
  }),
  // героя находит и его специализация: в игре героя выбирают по ней
  ...HEROES.map((hero): SearchEntry => ({
    type: 'hero',
    screen: 'heroes',
    query: { id: hero.id },
    title: nameOf(hero),
    icon: heroIcon(hero.portrait),
    square: true,
    meta: fill(t.search.meta.hero, {
      faction: heroFactionName(hero),
      type: t.heroes.types[hero.type].name,
      spec: nameOf(hero.spec),
    }),
    name: normalizeName(`${hero.ru} ${hero.en} ${hero.spec.ru} ${hero.spec.en}`),
    text: [hero.spec.effect, hero.spec.growth].filter(Boolean).join(' · '),
  })),
  ...SPELLS.map((spell): SearchEntry => ({
    type: 'spell',
    screen: 'spells',
    query: { id: spell.id },
    title: nameOf(spell),
    icon: spellIcon(spell.icon),
    meta: fill(t.search.meta.spell, {
      rank: ROMAN[spell.rank - 1],
      mana: String(spell.mana),
    }),
    name: normalizeName(`${spell.ru} ${spell.en}`),
    text: [...spell.levels, spell.masterful].filter(Boolean).join(' · '),
  })),
  ...SKILLS.map((skill): SearchEntry => ({
    type: 'skill',
    screen: 'skills',
    query: { id: skill.id },
    title: nameOf(skill),
    icon: skillIcon(skill.levels[0].icon),
    meta: skill.summary,
    name: normalizeName(`${skill.ru} ${skill.en}`),
    text: skill.levels.map((level) => level.effect).join(' · '),
  })),
  // поднавык открывается карточкой своего навыка, где он подсвечен
  ...SKILLS.flatMap((skill) => skill.subskills).map((sub): SearchEntry => ({
    type: 'subskill',
    screen: 'skills',
    query: { id: parentOf(sub).id, sub: sub.id },
    title: nameOf(sub),
    icon: skillIcon(sub.icon),
    square: true,
    meta: subskillPlace(sub),
    name: normalizeName(`${sub.ru} ${sub.en}`),
    text: sub.effect,
  })),
  // элитный класс находят и его таланты: «воитель» покажет классы, где он нужен
  ...ELITE_CLASSES.map((item): SearchEntry => ({
    type: 'eliteClass',
    screen: 'classes',
    query: { id: item.id },
    title: nameOf(item),
    icon: classIcon(item.icon),
    square: true,
    meta: fill(t.search.meta.eliteClass, {
      faction: classFactionName(item),
      type: t.classes.types[item.type],
    }),
    name: normalizeName(`${item.ru} ${item.en}`),
    text: [item.effect, pairText(item)].join(' · '),
  })),
  ...TALENTS.map((talent): SearchEntry => ({
    type: 'talent',
    screen: 'classes',
    query: { id: talent.id },
    title: nameOf(talent),
    icon: classIcon(talent.icon),
    meta: fill(t.search.meta.talent, {
      classes: count(classesOf(talent).length, t.classes.classCountOf),
    }),
    name: normalizeName(`${talent.ru} ${talent.en}`),
    text: talent.effect,
  })),
  // закон открывается деревом своей фракции, где он подсвечен
  ...LAWS.map((law): SearchEntry => ({
    type: 'law',
    screen: 'laws',
    query: { faction: law.faction, law: law.id },
    title: nameOf(law),
    icon: lawIcon(law.icon),
    square: true,
    meta: fill(t.search.meta.law, {
      faction: t.laws.genitive[law.faction as keyof typeof t.laws.genitive],
      rank: ROMAN[law.rank - 1],
      category: t.search.meta.lawCategories[law.category],
    }),
    name: normalizeName(`${law.ru} ${law.en}`),
    text: law.effect,
  })),
  ...ARTIFACTS.map((artifact): SearchEntry => ({
    type: 'artifact',
    screen: 'artifacts',
    query: { id: artifact.id },
    title: nameOf(artifact),
    icon: artifactIcon(artifact.icon),
    meta: fill(t.search.meta.artifact, {
      rarity: t.artifacts.rarities[artifact.rarity].name,
      slot: slotName(artifact).toLocaleLowerCase(lang),
    }),
    name: normalizeName(`${artifact.ru} ${artifact.en}`),
    text: [artifact.effect, artifact.upgrade].filter(Boolean).join(' · '),
  })),
  // набор открывается карточкой первого предмета, прокрученной к набору
  ...ARTIFACT_SETS.map((set): SearchEntry => ({
    type: 'set',
    screen: 'artifacts',
    query: { id: set.members[0], set: '1' },
    title: fill(t.search.set, { name: nameOf(set) }),
    icon: artifactIcon(artifactById(set.members[0]).icon),
    meta: count(set.members.length, t.artifacts.items),
    name: normalizeName(`${set.ru} ${set.en}`),
    text: set.bonuses.map((bonus) => bonus.text).join(' · '),
  })),
  ...OBJECTS.map((object): SearchEntry => ({
    type: 'object',
    screen: 'objects',
    query: { id: object.id },
    title: nameOf(object),
    icon: objectIcon(object.icon),
    square: true,
    meta: fill(t.search.meta.object, { group: sectionTitle(object) }),
    name: normalizeName(`${object.ru} ${object.en}`),
    text: [object.text, object.note].filter(Boolean).join(' · '),
  })),
]

/**
 * Все записи поиска. Текст — без пометок подсветки ({good:…}, shared/wiki/marks.ts):
 * поиск сравнивает слова, а отрывок под названием показывается без цвета.
 */
export const SEARCH_ENTRIES: SearchEntry[] = ENTRIES.map((entry) => ({
  ...entry,
  text: stripMarks(entry.text),
}))
