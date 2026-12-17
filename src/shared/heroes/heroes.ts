import { FACTIONS } from '../../data/creatures'
import { HEROES } from '../../data/heroes'
import type { Hero, HeroType } from '../../data/types'
import { lang } from '../../i18n'

/**
 * Герои: портреты и значки специализаций, порядок списка, фракции.
 * Нужны разделу «Герои», поиску и существам (кто их специализация).
 */

/**
 * Портреты и значки специализаций: путь из данных («Temple/Ister.webp»,
 * «Temple/Specializations/Ister.webp») → адрес. ?no-inline — как у существ.
 */
const files = import.meta.glob<string>('../../assets/images/heroes/**/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const heroIcon = (icon: string): string => files[`../../assets/images/heroes/${icon}`]

const HERO_BY_ID = new Map(HEROES.map((hero) => [hero.id, hero]))
export const heroById = (id: string) => HERO_BY_ID.get(id)!

/** Фракции, у которых есть герои, — в порядке калькулятора; нейтралов среди них нет. */
export const HERO_FACTIONS = FACTIONS.filter((faction) =>
  HEROES.some((hero) => hero.faction === faction.id),
)

/** Герои в игре делятся только на воинов и магов; порядок — как в игре. */
export const HERO_TYPES: HeroType[] = ['might', 'magic']

const FACTION_ORDER = new Map(HERO_FACTIONS.map((faction, index) => [faction.id, index]))

/** Порядок списка: фракция, внутри — сначала воины, потом маги; дальше — порядок данных. */
export const ORDERED_HEROES = HEROES.map((hero, index) => ({ hero, index }))
  .sort(
    (a, b) =>
      FACTION_ORDER.get(a.hero.faction)! - FACTION_ORDER.get(b.hero.faction)! ||
      HERO_TYPES.indexOf(a.hero.type) - HERO_TYPES.indexOf(b.hero.type) ||
      a.index - b.index,
  )
  .map((entry) => entry.hero)

export const heroFactionName = (hero: Hero) =>
  FACTIONS.find((faction) => faction.id === hero.faction)!.name[lang]

/** Другие герои с той же специализацией — специализация общая у героев разных фракций. */
export const sameSpec = (hero: Hero) =>
  ORDERED_HEROES.filter((other) => other.spec.en === hero.spec.en && other.id !== hero.id)

/**
 * Герои, которые начинают игру с искусной версией заклинания, — у них это
 * специализация категории «Искусное заклинание».
 */
export const masterfulHeroes = (spellId: string) =>
  ORDERED_HEROES.filter((hero) => hero.spell?.masterful && hero.spell.id === spellId)
