import { lang, otherLang } from '../i18n'

/**
 * Объект справочника с названием на двух языках. У части объектов (типы атаки,
 * передвижение, типы существ) в данных только русское название: английское
 * добавляют английские тексты справочника (data/en) на английской странице.
 */
export type Named = { ru: string; en?: string }

/** Название на языке страницы */
export const nameOf = (item: Named) => item[lang] ?? item.ru

/** Название на втором языке — подпись под заголовком карточки */
export const otherNameOf = (item: Named) => item[otherLang] ?? item.ru
