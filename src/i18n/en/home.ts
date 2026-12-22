/** Главная: заголовок и плитки разделов и инструментов. */
export const home = {
  title: 'Game reference',
  /** «57 spells · 5 schools» — формы для числа, см. shared/plural.ts */
  counts: {
    schools: { one: 'school', few: 'schools', many: 'schools' },
  },

  /**
   * Плитки: название, что внутри, у разделов справочника — число объектов.
   * Ключи инструментов — Screen из app/routes.ts.
   */
  tiles: {
    creatures: {
      name: 'Creatures',
      text: 'Stats, properties, abilities and upgrade lines',
    },
    heroes: {
      name: 'Heroes',
      text: 'Specializations, starting skills, magic and army',
    },
    skills: {
      name: 'Skills',
      text: 'Skill levels and subskills to choose from',
    },
    classes: {
      name: 'Elite Classes',
      text: 'Talents and the talent pairs that unlock a class',
    },
    spells: {
      name: 'Spells',
      text: 'Effects with Spell Power taken into account and upgrades by level',
    },
    laws: {
      name: 'Laws',
      text: 'Faction law tree and a Law Point planner',
    },
    artifacts: {
      name: 'Artifacts',
      text: 'Effects, upgrades and set bonuses',
    },
    objects: {
      name: 'Map Objects',
      text: 'Guards and rewards, dwellings, mines, shrines and markets',
    },
    calculator: {
      name: 'Damage calculator',
      text: 'How an exchange of blows between two stacks ends: damage, losses and retaliation',
    },
    army: {
      name: 'Army comparison',
      text: 'Each army in a few summary numbers: which one is stronger',
    },
    rating: {
      name: 'Creature rating',
      text: 'Creatures of one tier, one by one and as stacks of weekly growth',
    },
    buildings: {
      name: 'Building planner',
      text: 'How many resources and days your towns’ buildings will take — and whether you’ll make it by the end of the week',
    },
  },
}
