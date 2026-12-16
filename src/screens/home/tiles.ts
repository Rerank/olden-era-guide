import armyIcon from '../../assets/images/sections/Army_Comparison.webp'
import artifactsIcon from '../../assets/images/sections/Artifacts.webp'
import buildingsIcon from '../../assets/images/sections/Buildings.webp'
import ratingIcon from '../../assets/images/sections/Creature_Ranking.webp'
import calculatorIcon from '../../assets/images/sections/Damage_Calculator.webp'
import heroesIcon from '../../assets/images/sections/Heroes.webp'
import skillsIcon from '../../assets/images/sections/Skills.webp'
import spellsIcon from '../../assets/images/sections/Spells.webp'
import type { Screen } from '../../app/routes'
import { ARTIFACT_SETS, ARTIFACTS } from '../../data/artifacts'
import { HEROES } from '../../data/heroes'
import { SKILLS } from '../../data/skills'
import { SCHOOLS, SPELLS } from '../../data/spells'
import { t } from '../../i18n'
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

export const TILES: Record<TileScreen, Tile> = {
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
