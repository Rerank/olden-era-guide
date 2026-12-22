/**
 * Общие строки: оболочка (шапка, заголовки вкладок) и слова, которые нужны
 * нескольким экранам. В словаре они лежат прямо в t: t.gameTitle, t.pcs.
 */
export const common = {
  gameTitle: 'Heroes of Might and Magic: Olden Era',

  /**
   * Экраны: подпись в навигации и заголовок вкладки браузера. Ключи — Screen
   * из app/routes.ts. Заголовки читает и сборка: у копии index.html
   * для каждого экрана — свой, см. vite.config.ts. Заголовок главной
   * повторён в index.html.
   */
  screens: {
    home: {
      nav: 'Главная',
      documentTitle: 'Справочник по игре — HoMM: Olden Era',
    },
    creatures: {
      nav: 'Существа',
      documentTitle: 'Существа — справочник HoMM: Olden Era',
    },
    heroes: {
      nav: 'Герои',
      documentTitle: 'Герои — справочник HoMM: Olden Era',
    },
    skills: {
      nav: 'Навыки',
      documentTitle: 'Навыки — справочник HoMM: Olden Era',
    },
    classes: {
      nav: 'Элитные классы',
      documentTitle: 'Элитные классы и таланты — справочник HoMM: Olden Era',
    },
    spells: {
      nav: 'Заклинания',
      documentTitle: 'Заклинания — справочник HoMM: Olden Era',
    },
    laws: {
      nav: 'Законы',
      documentTitle: 'Законы — справочник HoMM: Olden Era',
    },
    artifacts: {
      nav: 'Артефакты',
      documentTitle: 'Артефакты — справочник HoMM: Olden Era',
    },
    objects: {
      nav: 'Объекты',
      documentTitle: 'Объекты на карте — справочник HoMM: Olden Era',
    },
    calculator: {
      nav: 'Калькулятор',
      documentTitle: 'Калькулятор входящего урона — HoMM: Olden Era',
    },
    army: {
      nav: 'Армии',
      documentTitle: 'Сравнение армий — HoMM: Olden Era',
    },
    rating: {
      nav: 'Рейтинг',
      documentTitle: 'Рейтинг существ — HoMM: Olden Era',
    },
    buildings: {
      nav: 'Постройки',
      documentTitle: 'Планировщик построек — HoMM: Olden Era',
    },
  },
  nav: 'Разделы',
  /** title у названия игры в шапке: оно ведёт на главную */
  toHome: 'На главную справочника',
  /** переключатель языка интерфейса в шапке; английского пока нет */
  language: 'Язык интерфейса',
  languages: { ru: 'Русский', en: 'English' },
  languageSoon: 'Английский язык появится позже',
  /** группы пунктов в шапке сайта — ключи ScreenGroup из app/routes.ts */
  screenGroups: {
    reference: 'Справочник',
    tools: 'Инструменты',
  },
  more: 'Подробнее',
  /** кнопка фильтра, снимающая выбор */
  all: 'Все',
  /** цифра в поиске ищет по рангу — подсказка об этом прямо в поле */
  templateSearch: 'Имя или ранг (1–8)',
  decrease: 'уменьшить',
  increase: 'увеличить',
  close: 'Закрыть',
  nothingFound: 'Ничего не найдено',

  // Результаты
  resultTitle: 'Итог',

  // Куски строки расшифровки: «10 шт × 7–9 урона × … · увел. исх. 25%»
  pcs: 'шт',
  damageIndex: 'Индекс урона',
  hardinessIndex: 'Индекс живучести',
  powerIndex: 'Индекс мощности',
  and: 'и',

  /** названия ресурсов: подпись иконки */
  resources: {
    gold: 'Золото',
    wood: 'Дерево',
    ore: 'Руда',
    gemstones: 'Драгоценные камни',
    crystals: 'Кристаллы',
    mercury: 'Ртуть',
    dust: 'Алхимическая пыль',
    graal: 'Грааль',
  },
}
