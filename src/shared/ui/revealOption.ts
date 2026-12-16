/**
 * Прокручивает список к опции, не трогая прокрутку страницы. Нативный
 * scrollIntoView сдвинул бы заодно и страницу, если бы решил, что опция
 * должна оказаться посередине экрана.
 */
export function revealOption(list: HTMLElement, option: HTMLElement, center: boolean) {
  const listBox = list.getBoundingClientRect()
  const box = option.getBoundingClientRect()

  if (center) {
    list.scrollTop += box.top - listBox.top - (listBox.height - box.height) / 2
    return
  }

  // верх списка закрыт прилипшим заголовком группы — его высота в scroll-padding-top
  const covered = Number.parseFloat(getComputedStyle(list).scrollPaddingTop) || 0
  if (box.top < listBox.top + covered) list.scrollTop -= listBox.top + covered - box.top
  else if (box.bottom > listBox.bottom) list.scrollTop += box.bottom - listBox.bottom
}
