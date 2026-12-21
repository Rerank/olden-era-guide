/**
 * Английские тексты справочника — «наложение» на русские данные.
 *
 * Данные в src/data/*.ts — русские. Английские тексты лежат рядом, в en/<модуль>.ts,
 * словарём «ключ → текст». На английской странице (lang === 'en') они до первой
 * отрисовки подставляются прямо в объекты данных (applyOverlay), поэтому компоненты
 * читают тексты как обычно и о языке не знают. Русскоязычный посетитель модули en/
 * не скачивает: их подключает main.tsx только для английского.
 *
 * Ключ — где лежит текст: «<запись>.<путь>».
 *   запись — id («healingwater»); в данных по фракциям — «фракция/id»
 *            («temple/taxcollectors», «temple/Build_Tavern_L1»); в словаре по id
 *            (CREATURE_DETAILS) — его ключ («frostdragon»);
 *   путь   — поля через точку, номера элементов массивов — числом
 *            («levels.0», «subskills.2.effect», «bonuses.1.text»).
 * У названия без английской пары (ru без en) ключ — «<запись>.en»: на английской
 * странице у объекта появляется поле en, а nameOf берёт его.
 *
 * Тот же обход (textFields) нужен тесту полноты и скрипту scripts/game-texts.mjs:
 * у каждой русской строки данных должен быть английский текст.
 */

type Json = unknown
type Record_ = Record<string, Json>

const CYRILLIC = /[А-Яа-яЁё]/

/** Записи модуля данных по ключу записи: id, «фракция/id», ключ словаря */
function recordsOf(exports: Record<string, Json>) {
  const records = new Map<string, Record_>()
  const add = (key: string, value: Json) => {
    if (value && typeof value === 'object' && !records.has(key)) records.set(key, value as Record_)
  }
  for (const value of Object.values(exports)) {
    if (Array.isArray(value)) {
      for (const item of value as Record_[]) {
        if (typeof item?.id !== 'string') continue
        // законы: один id в нескольких фракциях — ключ с фракцией
        if (typeof item.faction === 'string') add(`${item.faction}/${item.id}`, item)
        add(item.id, item)
      }
    } else if (value && typeof value === 'object') {
      for (const [key, inner] of Object.entries(value as Record_)) {
        // постройки: { фракция: [запись…] }; подробности существ: { id: запись }
        if (Array.isArray(inner)) {
          for (const item of inner as Record_[]) {
            if (typeof item?.id === 'string') add(`${key}/${item.id}`, item)
          }
        } else add(key, inner)
      }
    }
  }
  return records
}

/**
 * Все русские строки модуля данных: [ключ, текст]. Названия с английской парой
 * (ru рядом с en) пропускаются — они уже двуязычные.
 */
export function textFields(exports: Record<string, Json>): [string, string][] {
  const out: [string, string][] = []
  const seen = new Set<Json>()

  const walk = (value: Json, path: string) => {
    if (typeof value === 'string') {
      if (CYRILLIC.test(value)) out.push([path, value])
      return
    }
    if (!value || typeof value !== 'object' || seen.has(value)) return
    seen.add(value)
    if (Array.isArray(value)) {
      value.forEach((item, i) => walk(item, `${path}.${i}`))
      return
    }
    const object = value as Record_
    for (const [field, inner] of Object.entries(object)) {
      if (field === 'ru' && typeof inner === 'string') {
        if (!('en' in object)) out.push([`${path}.en`, inner])
        continue
      }
      walk(inner, `${path}.${field}`)
    }
  }

  // Запись с фракцией доступна и по «фракция/id», и по «id». Ключ — «id», если он
  // в модуле один (герои); «фракция/id» — только если повторяется (законы)
  const records = recordsOf(exports)
  const idCount = new Map<string, number>()
  for (const [key] of records) {
    if (!key.includes('/')) continue
    const id = key.slice(key.indexOf('/') + 1)
    idCount.set(id, (idCount.get(id) ?? 0) + 1)
  }
  const byObject = new Map<Record_, string>()
  for (const [key, record] of records) {
    if (byObject.has(record)) continue
    const id = key.slice(key.indexOf('/') + 1)
    const unique = key.includes('/') && idCount.get(id) === 1 && records.get(id) === record
    byObject.set(record, unique ? id : key)
  }
  for (const [record, key] of byObject) walk(record, key)

  // Экспорт — просто список строк (SPEC_CATEGORIES): ключ «ИМЯ_ЭКСПОРТА.номер»
  for (const [name, value] of Object.entries(exports)) {
    if (isStringList(value)) walk(value, name)
  }
  return out
}

const isStringList = (value: Json): value is string[] =>
  Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === 'string')

/** Подставляет английские тексты в данные. Ключ, который не нашёл места, — ошибка данных. */
export function applyOverlay(exports: Record<string, Json>, overlay: Record<string, string>) {
  const records = recordsOf(exports)
  const missing: string[] = []
  for (const [key, text] of Object.entries(overlay)) {
    const dot = key.indexOf('.')
    // список строк — экспорт целиком («SPEC_CATEGORIES.3»)
    const list = exports[key.slice(0, dot)]
    if (isStringList(list)) {
      const index = Number(key.slice(dot + 1))
      if (index < list.length) list[index] = text
      else missing.push(key)
      continue
    }
    const record = records.get(key.slice(0, dot))
    if (!record) {
      missing.push(key)
      continue
    }
    const parts = key.slice(dot + 1).split('.')
    const last = parts.pop()!
    let target: Json = record
    for (const part of parts) target = (target as Record_)?.[part]
    if (target && typeof target === 'object') (target as Record_)[last] = text
    else missing.push(key)
  }
  return missing
}
