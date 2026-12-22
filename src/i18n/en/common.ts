/**
 * Общие строки: оболочка (шапка, заголовки вкладок) и слова, которые нужны
 * нескольким экранам. В словаре они лежат прямо в t: t.gameTitle, t.pcs.
 */
export const common = {
  gameTitle: 'Heroes of Might and Magic: Olden Era',

  /**
   * Экраны: подпись в навигации и заголовок вкладки браузера. Ключи — Screen
   * из app/routes.ts. Заголовки копий index.html сборка берёт из русского
   * словаря; английский заголовок ставит сама страница при загрузке.
   */
  screens: {
    home: {
      nav: 'Home',
      documentTitle: 'Game reference — HoMM: Olden Era',
    },
    creatures: {
      nav: 'Creatures',
      documentTitle: 'Creatures — HoMM: Olden Era reference',
    },
    heroes: {
      nav: 'Heroes',
      documentTitle: 'Heroes — HoMM: Olden Era reference',
    },
    skills: {
      nav: 'Skills',
      documentTitle: 'Skills — HoMM: Olden Era reference',
    },
    classes: {
      nav: 'Elite Classes',
      documentTitle: 'Elite Classes and talents — HoMM: Olden Era reference',
    },
    spells: {
      nav: 'Spells',
      documentTitle: 'Spells — HoMM: Olden Era reference',
    },
    laws: {
      nav: 'Laws',
      documentTitle: 'Laws — HoMM: Olden Era reference',
    },
    artifacts: {
      nav: 'Artifacts',
      documentTitle: 'Artifacts — HoMM: Olden Era reference',
    },
    objects: {
      nav: 'Objects',
      documentTitle: 'Map Objects — HoMM: Olden Era reference',
    },
    calculator: {
      nav: 'Calculator',
      documentTitle: 'Incoming damage calculator — HoMM: Olden Era',
    },
    army: {
      nav: 'Armies',
      documentTitle: 'Army comparison — HoMM: Olden Era',
    },
    rating: {
      nav: 'Rating',
      documentTitle: 'Creature rating — HoMM: Olden Era',
    },
    buildings: {
      nav: 'Buildings',
      documentTitle: 'Building planner — HoMM: Olden Era',
    },
  },
  nav: 'Sections',
  /** title у названия игры в шапке: оно ведёт на главную */
  toHome: 'To the reference home page',
  /** переключатель языка интерфейса в шапке */
  language: 'Interface language',
  languages: { ru: 'Русский', en: 'English' },
  languageSoon: 'English is coming later',
  /** группы пунктов в шапке сайта — ключи ScreenGroup из app/routes.ts */
  screenGroups: {
    reference: 'Reference',
    tools: 'Tools',
  },
  more: 'Details',
  /** кнопка фильтра, снимающая выбор */
  all: 'All',
  /** цифра в поиске ищет по рангу — подсказка об этом прямо в поле */
  templateSearch: 'Name or tier (1–8)',
  decrease: 'decrease',
  increase: 'increase',
  close: 'Close',
  nothingFound: 'Nothing found',

  // Результаты
  resultTitle: 'Result',

  // Куски строки расшифровки: «10 units × 7–9 damage × … · out. +25%»
  pcs: 'units',
  damageIndex: 'Damage index',
  hardinessIndex: 'Hardiness index',
  powerIndex: 'Power index',
  and: 'and',

  /** названия ресурсов: подпись иконки */
  resources: {
    gold: 'Gold',
    wood: 'Wood',
    ore: 'Ore',
    gemstones: 'Gems',
    crystals: 'Crystals',
    mercury: 'Mercury',
    dust: 'Alchemical Dust',
    graal: 'Grail',
  },
}
