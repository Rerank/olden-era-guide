import type { Screen } from '../../app/routes'
import { SECTION_ICONS } from '../../app/sectionIcons'
import { ARTIFACT_SETS, ARTIFACTS } from '../../data/artifacts'
import { CREATURE_TEMPLATES, FACTIONS } from '../../data/creatures'
import { ELITE_CLASSES, TALENTS } from '../../data/eliteClasses'
import { HEROES } from '../../data/heroes'
import { LAWS } from '../../data/laws'
import { OBJECTS } from '../../data/objects'
import { SKILLS } from '../../data/skills'
import { SCHOOLS, SPELLS } from '../../data/spells'
import { fill, t } from '../../i18n'
import { count } from '../../shared/plural'

/** Экраны с плиткой на главной — все, кроме неё самой. */
export type TileScreen = Exclude<Screen, 'home'>

type Tile = {
  icon: string
  /**
   * Сколько в разделе объектов: «57 заклинаний · 5 школ». Считается из тех же
   * данных, что у раздела, поэтому при обновлении данных главная не врёт.
   * У инструментов числа нет.
   */
  count?: string
}

/** Иконки и числа плиток; название и описание — в словаре, t.home.tiles. */
const specCount = new Set(HEROES.map((hero) => hero.spec.en)).size
const subskillCount = SKILLS.reduce((sum, skill) => sum + skill.subskills.length, 0)

const dwellingCount = OBJECTS.filter((object) => object.group === 'dwelling').length

/** фракции без нейтралов: «6 фракций и нейтралы» */
const factionCount = FACTIONS.filter((faction) => faction.id !== 'neutral').length

export const TILES: Record<TileScreen, Tile> = {
  creatures: {
    icon: SECTION_ICONS.creatures,
    count: `${count(CREATURE_TEMPLATES.length, t.creatures.count)} · ${fill(t.creatures.factions, { count: String(factionCount) })}`,
  },
  heroes: {
    icon: SECTION_ICONS.heroes,
    count: `${count(HEROES.length, t.heroes.count)} · ${count(specCount, t.heroes.specCount)}`,
  },
  skills: {
    icon: SECTION_ICONS.skills,
    count: `${count(SKILLS.length, t.skills.count)} · ${count(subskillCount, t.skills.subskillCount)}`,
  },
  classes: {
    icon: SECTION_ICONS.classes,
    count: `${count(ELITE_CLASSES.length, t.classes.classCount)} · ${count(TALENTS.length, t.classes.talentCount)}`,
  },
  spells: {
    icon: SECTION_ICONS.spells,
    count: `${count(SPELLS.length, t.spells.count)} · ${count(SCHOOLS.length, t.home.counts.schools)}`,
  },
  laws: {
    icon: SECTION_ICONS.laws,
    count: `${count(LAWS.length, t.laws.count)} · ${count(new Set(LAWS.map((law) => law.faction)).size, t.laws.factionCount)}`,
  },
  artifacts: {
    icon: SECTION_ICONS.artifacts,
    count: `${count(ARTIFACTS.length, t.artifacts.count)} · ${count(ARTIFACT_SETS.length, t.artifacts.setCount)}`,
  },
  objects: {
    icon: SECTION_ICONS.objects,
    count: `${count(OBJECTS.length, t.objects.count)} · ${count(dwellingCount, t.objects.dwellingCount)}`,
  },
  calculator: { icon: SECTION_ICONS.calculator },
  army: { icon: SECTION_ICONS.army },
  rating: { icon: SECTION_ICONS.rating },
  buildings: { icon: SECTION_ICONS.buildings },
}
