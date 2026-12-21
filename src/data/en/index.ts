/**
 * Подстановка английских текстов в данные справочника — только для английской
 * страницы: main.tsx загружает этот модуль до отрисовки (русскоязычный посетитель
 * его не скачивает). Модули данных — одиночки, поэтому, пока экраны ещё не
 * загружены, тексты меняются для всех, кто прочитает данные потом.
 */
import * as artifacts from '../artifacts'
import * as buildings from '../buildings'
import * as creatureDetails from '../creatureDetails'
import * as eliteClasses from '../eliteClasses'
import * as heroes from '../heroes'
import * as laws from '../laws'
import * as skills from '../skills'
import * as spells from '../spells'
import { EN as artifactsEn } from './artifacts'
import { EN as buildingsEn } from './buildings'
import { EN as creatureDetailsEn } from './creatureDetails'
import { EN as eliteClassesEn } from './eliteClasses'
import { EN as heroesEn } from './heroes'
import { EN as lawsEn } from './laws'
import { applyOverlay } from './overlay'
import { EN as skillsEn } from './skills'
import { EN as spellsEn } from './spells'

/** Модуль данных и его английские тексты — для подстановки и для теста полноты */
export const ENGLISH_MODULES = [
  { name: 'artifacts', data: artifacts, en: artifactsEn },
  { name: 'buildings', data: buildings, en: buildingsEn },
  { name: 'creatureDetails', data: creatureDetails, en: creatureDetailsEn },
  { name: 'eliteClasses', data: eliteClasses, en: eliteClassesEn },
  { name: 'heroes', data: heroes, en: heroesEn },
  { name: 'laws', data: laws, en: lawsEn },
  { name: 'skills', data: skills, en: skillsEn },
  { name: 'spells', data: spells, en: spellsEn },
] as const

export function applyEnglish() {
  for (const { name, data, en } of ENGLISH_MODULES) {
    const missing = applyOverlay(data, en)
    if (missing.length && import.meta.env.DEV) {
      console.warn(`en/${name}: тексты без места в данных`, missing)
    }
  }
}
