/**
 * В фокусе поле ввода: клавиши — его, а не страницы. Стрелки листают
 * справочник и «/» открывает поиск, только пока ничего не набирают.
 */
export const isTyping = (target: EventTarget | null) =>
  target instanceof Element && target.closest('input, textarea, [contenteditable]') !== null
