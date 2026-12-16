/**
 * Прокручивает карточку справочника к её части — поднавыку, набору, — не
 * трогая прокрутку страницы. Нативный scrollIntoView сдвинул бы заодно
 * и страницу: у карточки на ПК своя прокрутка, но страница вокруг неё
 * тоже прокручивается.
 *
 * center — часть посередине карточки (подсвеченный поднавык), start — у её
 * верха, под полосой с «К списку» и стрелками (набор артефакта).
 * Карточка без своей прокрутки не сдвинется: scrollTop упрётся в ноль.
 */
export function revealInCard(target: HTMLElement, align: 'center' | 'start') {
  const card = target.closest<HTMLElement>('.wiki-card')
  if (!card) return

  const cardBox = card.getBoundingClientRect()
  const box = target.getBoundingClientRect()

  if (align === 'center') {
    card.scrollTop += box.top - cardBox.top - (cardBox.height - box.height) / 2
  } else {
    // на узком экране полоса прилипает к верху карточки и закрыла бы начало
    const bar = card.querySelector<HTMLElement>('.wiki-card__bar')?.offsetHeight ?? 0
    card.scrollTop += box.top - cardBox.top - bar
  }
}
