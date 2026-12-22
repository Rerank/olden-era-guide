/** Поиск по справочнику: поле в шапке, крупное поле на главной и результаты. */
export const search = {
  label: 'Search the reference',
  placeholder: 'Search the reference',
  /** крупное поле на главной — подсказывает, что можно искать */
  heroPlaceholder: 'Creature, hero, spell, artifact…',
  /** подсказка о сочетании клавиш внутри поля */
  shortcut: 'Ctrl K',
  /** лупа в шапке на узком экране: поле спрятано, она открывает поиск на весь экран */
  open: 'Search',
  cancel: 'Cancel',
  results: 'Search results',
  /** подсказка, пока ничего не набрано; ↑ ↓ и Enter — клавишами */
  hint: 'Searches the whole reference: names first, then descriptions. Try “dragon”, “Necromancy” or “revive”.',
  keys: { choose: '— select,', open: '— open.' },
  nothing: 'Nothing found',
  /** заголовок группы совпадений по описаниям: «In descriptions · 12» */
  inText: 'In descriptions',
  more: 'and {count} more — refine your search',

  /** группы совпадений по названию — ключи SearchType из shared/search/search.ts */
  groups: {
    creature: 'Creatures',
    prop: 'Creature properties',
    hero: 'Heroes',
    skill: 'Skills',
    subskill: 'Subskills',
    eliteClass: 'Elite Classes',
    talent: 'Talents',
    spell: 'Spells',
    law: 'Laws',
    artifact: 'Artifacts',
    set: 'Sets',
    object: 'Map Objects',
  },
  /** строка под названием */
  meta: {
    spell: 'Spell · tier {rank} · {mana} mana',
    /** «Temple · tier III · ranged» */
    creature: '{faction} · tier {tier} · {attack}',
    /** «Property · 36 creatures» */
    prop: 'Property · {count}',
    /** «Temple · warrior · Wayfarer» */
    hero: '{faction} · {type} · {spec}',
    /** «Temple law · tier I · faction» */
    law: '{faction} law · tier {rank} · {category}',
    lawCategories: { faction: 'faction', army: 'army' },
    /** «Elite Class · Temple · warriors only» */
    eliteClass: 'Elite Class · {faction} · {type}',
    /** «Talent · needed for 3 classes» */
    talent: 'Talent · needed for {classes}',
    /** «Rare · head» */
    artifact: '{rarity} · {slot}',
    /** «Object · Dwellings · Temple» */
    object: 'Object · {group}',
  },
  /** название набора в результатах: «Set “Titan’s Armor”» */
  set: 'Set “{name}”',
}
