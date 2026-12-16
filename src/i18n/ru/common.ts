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
    calculator: {
      nav: 'Калькулятор урона',
      documentTitle: 'Калькулятор входящего урона — HoMM: Olden Era',
    },
    army: {
      nav: 'Сравнение армий',
      documentTitle: 'Сравнение армий — HoMM: Olden Era',
    },
    rating: {
      nav: 'Рейтинг существ',
      documentTitle: 'Рейтинг существ — HoMM: Olden Era',
    },
  },
  nav: 'Экраны',
  /** группы пунктов в шапке сайта — ключи ScreenGroup из app/routes.ts */
  screenGroups: {
    reference: 'Справочник',
    tools: 'Инструменты',
  },
  more: 'Подробнее',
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
}
