import { createContext } from 'react'

/**
 * Фильтр раздела «Существа» по семейству свойств — его ставит упоминание
 * свойства в тексте (PropMention). Даёт сам раздел: свойства упоминают
 * только тексты существ, а они стоят только в нём.
 */
export const ShowFamilyContext = createContext<(family: string) => void>(() => {})
