import armyIcon from '../assets/images/sections/Army_Comparison.svg'
import artifactsIcon from '../assets/images/sections/Artifacts.svg'
import buildingsIcon from '../assets/images/sections/Buildings.svg'
import ratingIcon from '../assets/images/sections/Creature_Ranking.svg'
import creaturesIcon from '../assets/images/sections/Creatures.svg'
import classesIcon from '../assets/images/sections/Elite_Classes.svg'
import calculatorIcon from '../assets/images/sections/Damage_Calculator.svg'
import heroesIcon from '../assets/images/sections/Heroes.svg'
import lawsIcon from '../assets/images/sections/Laws.svg'
import objectsIcon from '../assets/images/sections/Objects.svg'
import skillsIcon from '../assets/images/sections/Skills.svg'
import spellsIcon from '../assets/images/sections/Spells.svg'
import type { Screen } from './routes'

/** Экраны со своим значком — все, кроме главной. */
export type IconScreen = Exclude<Screen, 'home'>

/**
 * Значки разделов и инструментов: плитки главной и выпадающее меню шапки.
 * Отдельным модулем, чтобы шапка не тянула за собой данные главной.
 */
export const SECTION_ICONS: Record<IconScreen, string> = {
  creatures: creaturesIcon,
  heroes: heroesIcon,
  skills: skillsIcon,
  classes: classesIcon,
  spells: spellsIcon,
  laws: lawsIcon,
  artifacts: artifactsIcon,
  objects: objectsIcon,
  calculator: calculatorIcon,
  army: armyIcon,
  rating: ratingIcon,
  buildings: buildingsIcon,
}
