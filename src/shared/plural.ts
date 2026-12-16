import { lang } from '../i18n'

/**
 * Формы слова для числа: «1 заклинание», «2 заклинания», «5 заклинаний».
 * Какую форму брать, решает Intl.PluralRules — правила языка встроены
 * в браузер, и для английского понадобятся только его формы, без кода.
 */
export type PluralForms = {
  one: string
  few: string
  many: string
}

const rules = new Intl.PluralRules(lang)

/** Слово в форме для числа n: plural(57, заклинания) → «заклинаний». */
export function plural(n: number, forms: PluralForms) {
  const category = rules.select(n)
  // «other» у русского — дробные числа: «1,5 раунда» — как «few»
  return category === 'one' || category === 'many' ? forms[category] : forms.few
}

/** Число со словом: count(57, заклинания) → «57 заклинаний». */
export const count = (n: number, forms: PluralForms) => `${n} ${plural(n, forms)}`
