/**
 * Множественный выбор в фильтре раздела: значение включается или
 * выключается. Пустой выбор — «Все», поэтому снятое последним значение
 * и все значения разом — тоже «Все»: кнопка «Все» горит, а не все
 * кнопки по отдельности.
 */
export function toggleChoice<T>(selected: T[], value: T, total: number): T[] {
  const next = selected.includes(value)
    ? selected.filter((item) => item !== value)
    : [...selected, value]
  return next.length === total ? [] : next
}
