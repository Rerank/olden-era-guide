import armyIcon from '../../assets/images/sections/Army_Comparison.webp'
import artifactsIcon from '../../assets/images/sections/Artifacts.webp'
import buildingsIcon from '../../assets/images/sections/Buildings.webp'
import ratingIcon from '../../assets/images/sections/Creature_Ranking.webp'
import creaturesIcon from '../../assets/images/sections/Creatures.webp'
import calculatorIcon from '../../assets/images/sections/Damage_Calculator.webp'
import heroesIcon from '../../assets/images/sections/Heroes.webp'
import lawsIcon from '../../assets/images/sections/Laws.webp'
import skillsIcon from '../../assets/images/sections/Skills.webp'
import spellsIcon from '../../assets/images/sections/Spells.webp'
import type { Screen } from '../../app/routes'
import { ARTIFACT_SETS, ARTIFACTS } from '../../data/artifacts'
import { CREATURE_TEMPLATES, FACTIONS } from '../../data/creatures'
import { HEROES } from '../../data/heroes'
import { LAWS } from '../../data/laws'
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

/** фракции без нейтралов: «6 фракций и нейтралы» */
const factionCount = FACTIONS.filter((faction) => faction.id !== 'neutral').length

export const TILES: Record<TileScreen, Tile> = {
  creatures: {
    icon: creaturesIcon,
    count: `${count(CREATURE_TEMPLATES.length, t.creatures.count)} · ${fill(t.creatures.factions, { count: String(factionCount) })}`,
  },
  heroes: {
    icon: heroesIcon,
    count: `${count(HEROES.length, t.heroes.count)} · ${count(specCount, t.heroes.specCount)}`,
  },
  skills: {
    icon: skillsIcon,
    count: `${count(SKILLS.length, t.skills.count)} · ${count(subskillCount, t.skills.subskillCount)}`,
  },
  spells: {
    icon: spellsIcon,
    count: `${count(SPELLS.length, t.spells.count)} · ${count(SCHOOLS.length, t.home.counts.schools)}`,
  },
  laws: {
    icon: lawsIcon,
    count: `${count(LAWS.length, t.laws.count)} · ${count(new Set(LAWS.map((law) => law.faction)).size, t.laws.factionCount)}`,
  },
  artifacts: {
    icon: artifactsIcon,
    count: `${count(ARTIFACTS.length, t.artifacts.count)} · ${count(ARTIFACT_SETS.length, t.artifacts.setCount)}`,
  },
  calculator: { icon: calculatorIcon },
  army: { icon: armyIcon },
  rating: { icon: ratingIcon },
}

/** Раздел, которого ещё нет: данные о постройках пока собираются. */
export const BUILDINGS_ICON = buildingsIcon
