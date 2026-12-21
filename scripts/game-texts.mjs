/**
 * Тексты игры: сверка справочника с локализацией установленной игры.
 *
 *   node scripts/game-texts.mjs show <название>   все тексты игры об объекте (по-русски и по-английски)
 *
 * Источник — файлы локализации внутри игры: архив Core.zip в папке StreamingAssets, в нём
 * Lang/<язык>/texts/*.json — списки строк { sid, text }. У русского и английского файлов
 * ключи sid общие, поэтому русской строке однозначно соответствует английская. Тексты —
 * шаблоны: вместо чисел {0}, {1}…, что подставлять — Lang/args/*.json.
 *
 * Путь к архиву — по умолчанию папка Steam; другой — в переменной OLDEN_ERA_CORE.
 * Скрипт только читает архив, ничего не распаковывает и в проект не копирует.
 */
import { existsSync, readFileSync } from 'node:fs'
import { inflateRawSync } from 'node:zlib'

const DEFAULT_CORE =
  'C:/Program Files (x86)/Steam/steamapps/common/Heroes of Might and Magic Olden Era/' +
  'HeroesOldenEra_Data/StreamingAssets/Core.zip'

/** Файлы локализации, где описаний объектов справочника нет: сюжет, карты, обучение. */
const SKIPPED_FILES = ['campaign', 'cinematic', 'customMaps', 'dialogues', 'tutorial']

// ─── Чтение zip без зависимостей ───

/**
 * Минимальный читатель zip: оглавление в конце архива (End of Central Directory),
 * по нему — записи; данные хранятся как есть (метод 0) или сжаты deflate (метод 8).
 * Zip64 не поддерживается: архив игры ~14 МБ.
 */
function openZip(file) {
  const buf = readFileSync(file)
  let end = buf.length - 22
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--
  if (end < 0) throw new Error(`${file}: не zip`)

  const entries = new Map()
  let p = buf.readUInt32LE(end + 16)
  for (let i = buf.readUInt16LE(end + 10); i > 0; i--) {
    const nameLength = buf.readUInt16LE(p + 28)
    const name = buf.toString('utf8', p + 46, p + 46 + nameLength)
    entries.set(name, {
      method: buf.readUInt16LE(p + 10),
      size: buf.readUInt32LE(p + 20),
      offset: buf.readUInt32LE(p + 42),
    })
    p += 46 + nameLength + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32)
  }

  return {
    names: [...entries.keys()],
    read(name) {
      const entry = entries.get(name)
      if (!entry) throw new Error(`в архиве нет ${name}`)
      // локальный заголовок записи: 30 байт + имя + доп. поле, дальше — данные
      const start =
        entry.offset +
        30 +
        buf.readUInt16LE(entry.offset + 26) +
        buf.readUInt16LE(entry.offset + 28)
      const data = buf.subarray(start, start + entry.size)
      return entry.method === 0 ? data : inflateRawSync(data)
    },
  }
}

// ─── Тексты игры ───

/**
 * Загружает тексты игры: ru и en — sid → текст, args — sid → имена параметров,
 * file — sid → имя файла локализации (heroSkills, artifacts…).
 */
export function loadGameTexts(core = process.env.OLDEN_ERA_CORE ?? DEFAULT_CORE) {
  if (!existsSync(core)) {
    throw new Error(`Не найден архив игры: ${core}\nУкажи путь в переменной OLDEN_ERA_CORE.`)
  }
  const zip = openZip(core)
  const json = (name) =>
    JSON.parse(
      zip
        .read(name)
        .toString('utf8')
        .replace(/^\uFEFF/, ''),
    )

  const texts = (lang, file) => {
    const out = new Map()
    for (const name of zip.names) {
      const match = name.match(new RegExp(`^Lang/${lang}/texts/(\\w+)\\.json$`))
      if (!match || SKIPPED_FILES.includes(match[1])) continue
      for (const token of json(name).tokens ?? []) {
        out.set(token.sid, token.text)
        file?.set(token.sid, match[1])
      }
    }
    return out
  }

  const file = new Map()
  const ru = texts('russian', file)
  const en = texts('english')
  const args = new Map()
  for (const name of zip.names.filter((n) => n.startsWith('Lang/args/'))) {
    for (const item of json(name).tokensArgs ?? []) args.set(item.sid, item.args)
  }

  // База игры: объекты с id из DB/<папка>/…json. Какой ключ текста у объекта на каком
  // уровне — только здесь: в локализации бывают и старые, неиспользуемые варианты.
  const db = new Map()
  // все записи, включая повторы id: какую из одинаковых брать, иногда решает файл
  const records = []
  for (const name of zip.names) {
    const folder = name.match(/^DB\/([^/]+)\/.*\.json$/)?.[1]
    if (!folder || SKIPPED_DB.includes(folder)) continue
    let data
    try {
      data = json(name)
    } catch {
      continue // в базе есть файлы с комментариями — они не нужны
    }
    for (const item of Array.isArray(data?.array) ? data.array : [data]) {
      if (!item || typeof item.id !== 'string') continue
      records.push({ ...item, _file: name })
      // У одного id бывает несколько записей. В одном файле побеждает последняя, как у игры
      // («Разложение»: −30% в последней, так было и в таблицах); в разных файлах — полная
      // (предмет в DB/items и его логика на карте в DB/objects_logic)
      const known = db.get(item.id)
      if (!known || known._file === name || Object.keys(item).length > Object.keys(known).length) {
        db.set(item.id, { ...item, _file: name })
      }
    }
  }
  // Скрипты, которые вычисляют числа для подстановок в тексты: DB/info/**/*.script
  const scripts = new Map()
  for (const name of zip.names.filter((n) => n.endsWith('.script'))) {
    parseScripts(
      zip
        .read(name)
        .toString('utf8')
        .replace(/^\uFEFF/, ''),
      scripts,
    )
  }
  return { ru, en, args, file, db, records, scripts }
}

// ─── Скрипты игры: числа для подстановок ───

/**
 * Разбор файла скриптов. Блок — «<тип> <имя> { команды }», команда — «Функция ( арг, … )»,
 * аргумент — имя переменной, число или строка в кавычках. Тип задаёт формат числа
 * (modPercentNumeric — доля, показывается процентами). Комментарии — «//».
 */
function parseScripts(source, out) {
  const text = source.replace(/\/\/[^\n]*/g, '')
  for (const block of text.matchAll(/(\w+)\s+([\w.]+)\s*\{([^}]*)\}/g)) {
    const statements = []
    for (const call of block[3].matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
      const args = [...call[2].matchAll(/"([^"]*)"|([^,\s]+)/g)].map((m) =>
        m[1] !== undefined ? { str: m[1] } : { name: m[2] },
      )
      statements.push({ fn: call[1], args })
    }
    out.set(block[2], { type: block[1], statements })
  }
}

/** Значение по пути «battleMagic.magicDealers[1].minBaseDmg» внутри объекта базы */
function getPath(object, path) {
  let value = object
  for (const part of path.split(/\.|\[(\d+)\]/).filter((p) => p !== undefined && p !== '')) {
    if (value == null) return undefined
    value = value[part]
  }
  return value
}

const toNumber = (value) =>
  typeof value === 'string' && value.trim() !== '' && !isNaN(value) ? Number(value) : value

/**
 * Вычисляет скрипт в контексте объекта. ctx — что считать «текущим»:
 *   magic, level  — заклинание и номер уровня (0–3)
 *   item, itemSet, law, spec, skill, subSkill, ability, unit, buff, heroAbility — объекты базы
 *   (для law/skill/subSkill — уже нужного уровня).
 * Неизвестное (параметры конкретного героя, сила магии) — undefined: такое число игра
 * знает только в бою, и подстановку придётся заполнить по-другому.
 */
export function runScript(game, name, ctx, depth = 0) {
  const script = game.scripts.get(name)
  if (!script || depth > 10) return undefined
  const vars = new Map()
  const val = (arg) =>
    arg.str !== undefined ? arg.str : vars.has(arg.name) ? vars.get(arg.name) : toNumber(arg.name)
  // нет поля в базе — 0, как у игры (у неулучшаемого предмета нет upgrade.increment);
  // неизвестное только в бою — NaN, и результат тогда тоже неизвестен
  const num = (arg) => {
    const value = val(arg)
    return value === undefined || value === null ? 0 : Number(value)
  }
  const set = (arg, value) => vars.set(arg.name, toNumber(value))
  const current = {
    CurrentMagicBattleRoot: ctx.magic,
    CurrentMagicBattle: getPath(ctx.magic, `battleMagic.magicDealers[${ctx.level ?? 0}]`),
    // у походных заклинаний параметры уровня — в worldMagic.magicSettings
    CurrentMagicWorld: getPath(
      ctx.magic,
      `worldMagic.magicSettings[${getPath(ctx.magic, `worldMagic.settingPerLevels[${ctx.level ?? 0}]`) ?? ctx.level ?? 0}]`,
    ),
    CurrentItem: ctx.item,
    CurrentItemSet: ctx.itemSet,
    CurrentFractionLawConfig: ctx.law,
    CurrentHeroSpecializationConfig: ctx.spec,
    CurrentSkillParameter: ctx.skill,
    CurrentSubSkill: ctx.subSkill,
    CurrentAbility: ctx.ability,
    CurrentUnitConfig: ctx.unit,
    CurrentUnitData: ctx.unit,
    CurrentUnitStats: ctx.unit?.stats,
    CurrentBuff: ctx.buff,
    CurrentHeroAbility: ctx.heroAbility,
  }
  for (const { fn, args } of script.statements) {
    const [target, ...rest] = args
    if (fn in current) set(target, getPath(current[fn], val(rest[0])))
    else if (fn === 'CurrentMagicLevel') set(target, (ctx.level ?? 0) + 1)
    else if (fn.startsWith('Db')) {
      // DbBuff(var, id, path), DbAbility(var, id, level, path)
      const object = game.db.get(String(val(rest[0])))
      const path = val(rest[rest.length - 1])
      const base = rest.length === 3 ? getPath(object, `levels[${num(rest[1])}]`) : object
      set(target, getPath(base, path))
    } else if (fn === 'Add') set(target, num(rest[0]) + num(rest[1]))
    else if (fn === 'Sub') set(target, num(rest[0]) - num(rest[1]))
    else if (fn === 'Mul' || fn === 'Multiply') set(target, num(rest[0]) * num(rest[1]))
    else if (fn === 'Div') set(target, num(rest[0]) / num(rest[1]))
    else if (fn === 'Avg') set(target, (num(rest[0]) + num(rest[1])) / 2)
    else if (fn === 'Floor') set(target, Math.floor(num(rest[0])))
    else if (fn === 'Text' || fn === 'Return') set(target, val(rest[0] ?? target))
    else if (fn === 'Invoke') set(target, runScript(game, String(val(rest[0])), ctx, depth + 1))
    else if (fn === 'LocSid') set(target, game.ru.get(String(val(rest[0]))))
    else set(target, NaN) // герой, сила магии, квесты — вне боя неизвестны
  }
  const result = vars.get('return')
  if (result === undefined || (typeof result === 'number' && isNaN(result))) return undefined
  return formatValue(script.type, result)
}

/** Число по типу блока: проценты — из долей, дробные — с одним знаком; запятая — позже, по языку */
function formatValue(type, value) {
  if (typeof value !== 'number') return String(value)
  const round = (n, digits) => String(Number(n.toFixed(digits)))
  if (/PercentF1/.test(type)) return round(value * 100, 1)
  if (/Percent/.test(type)) return round(value * 100, 0)
  if (/Int/i.test(type)) return round(value, 0)
  return round(value, 2)
}

/**
 * Значения подстановок текста sid в контексте объекта. Аргумент «a|b» — число a
 * или, если у текста есть «запасной» вид b (формула вроде «50 + 5 × сила магии»),
 * то он: на сайте нужна формула, а не число для конкретного героя.
 */
export function resolveArgs(game, sid, ctx) {
  return (game.args.get(sid) ?? []).map((arg) => {
    const [main, alt] = arg.split('|')
    if (alt && game.ru.has(alt)) return { alt, values: resolveArgs(game, alt, ctx) }
    return runScript(game, main, ctx)
  })
}

/** Сокращение силы магии в формулах сайта: «50 + 5 × СМ» / «50 + 5 × SP» */
export const POWER = { ru: 'СМ', en: 'SP' }

/**
 * Готовый текст игры: шаблон sid на языке lang с вычисленными числами.
 * Формула-«запасной вид» («[ 50 + 5 × сила магии героя ]») записывается, как на сайте:
 * «50 + 5 × СМ». Дробные — с запятой по-русски. Если какое-то число вычислить нельзя —
 * null: текст надо собрать вручную.
 */
export function renderText(game, sid, ctx, lang = 'ru') {
  return renderLevels(game, sid, [ctx], lang)
}

/**
 * Текст для нескольких уровней сразу, как пишет справочник: где значения уровней
 * различаются — через «/» («Защита +2/4»), одинаковые — одним числом.
 */
export function renderLevels(game, sid, ctxs, lang = 'ru') {
  const template = game[lang].get(sid)
  if (template === undefined) return null
  const perLevel = ctxs.map((ctx) =>
    resolveArgs(game, sid, ctx).map((value) => {
      if (value && typeof value === 'object') {
        const formula = renderText(game, value.alt, ctx, lang)
        return formula === null ? undefined : formulaOf(formula, lang)
      }
      return value
    }),
  )
  if (perLevel.flat().some((v) => v === undefined)) return null
  const values = (perLevel[0] ?? []).map((_, i) =>
    [...new Set(perLevel.map((v) => v[i]))].join('/'),
  )
  return fillSlots(template, values, lang)
}

/**
 * Шаблон игры с готовыми значениями подстановок → текст, как на сайте: дробные
 * с запятой по-русски, знак не удваивается, разметка убрана (жирный — **…**,
 * если bold), окончания согласованы с числами, сила магии — сокращением.
 */
export function fillSlots(template, values, lang, { bold = false } = {}) {
  const decimal = (v) => (lang === 'ru' ? String(v).replace(/(\d)\.(\d)/g, '$1,$2') : String(v))
  const text = template.replace(SLOT, (match, i, offset) => {
    let value = decimal(values[Number(i)] ?? match)
    // знак уже стоит в шаблоне («–{0} к атаке»), а значение в базе отрицательное
    // или уменьшение уже сказано словом («lose {0} Speed»)
    if (/[–−-]$|\bloses? $/.test(template.slice(0, offset))) value = value.replace(/^-/, '')
    return value
  })
  // формула вместо числа клеток: «в пределах 2 × радиус обзора героя клеток» — без «клеток»
  const tidy = plain(text, { bold })
    .replace(/(радиус обзора героя) клет(?:ок|ки|ку)/g, '$1')
    .replace(/(hero[’']s sight) squares/gi, '$1 radius')
    // у игры «Usable 1 times per day» — число в шаблоне не согласовано
    .replace(/\b1 times\b/g, '1 time')
  return inflect(powerAbbr(tidy, lang), lang)
}

/**
 * Значение подстановки из русского текста → для английского шаблона: дробные с точкой,
 * формулы — английскими словами («50 + 5 × СМ» → «50 + 5 × SP»,
 * «[ 24 × численность отряда ]» → «[ 24 × amount of units ]»).
 */
export function valueToEnglish(value) {
  return String(value)
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/за каждые/g, 'per every')
    .replace(/численность отряда/g, 'amount of units')
    .replace(/радиус обзора героя/g, 'hero’s sight radius')
    .replace(/за уровни героя: каждые (\S+)/g, 'for every $1 hero levels')
    .replace(/СМ/g, POWER.en)
    .replace(/ и ещё /g, ' and ')
}

/** Русские слова с окончанием в скобках у игры: формы для 1, 2–4 и 5 */
const RU_FORMS = {
  'раз(а)': ['раз', 'раза', 'раз'],
  'существ(а)': ['существо', 'существа', 'существ'],
  'раунд(а)': ['раунд', 'раунда', 'раундов'],
  'ряд(а)': ['ряд', 'ряда', 'рядов'],
  'побед(ы)': ['победа', 'победы', 'побед'],
}

/**
 * Согласует с числом слова, которые игра пишет с окончанием в скобках:
 * «1 раз(а) в день» → «1 раз в день», «2 round(s)» → «2 rounds». Число — ближайшее
 * слева, через одно-два слова («every 2 hero level(s)»). Без числа — множественное.
 */
export function inflect(text, lang) {
  const rules = new Intl.PluralRules(lang)
  return text.replace(
    /([A-Za-zА-Яа-яЁё]+)\(([A-Za-zА-Яа-яЁё/]{1,8})\)/g,
    (match, word, ending, offset) => {
      const before = text.slice(Math.max(0, offset - 40), offset)
      const number = before.match(/(\d+(?:[.,]\d+)?)\s*(?:[^\d\s.,;:!?]+\s+){0,2}$/)?.[1]
      const category = number ? rules.select(Number(number.replace(',', '.'))) : 'other'
      if (lang === 'ru') {
        const forms = RU_FORMS[`${word}(${ending})`.toLowerCase()]
        if (!forms) return match
        const form = forms[category === 'one' ? 0 : category === 'few' ? 1 : 2]
        return word[0] === word[0].toUpperCase() ? form[0].toUpperCase() + form.slice(1) : form
      }
      const base = word.replace(/s$/, '') // «rounds(s)» — опечатка игры
      return category === 'one' ? base : base + ending
    },
  )
}

/** «[ 50 + 5 × сила магии героя ]» → «50 + 5 × СМ» */
function formulaOf(text, lang) {
  return powerAbbr(text.replace(/^\[\s*|\s*\]$/g, ''), lang).trim()
}

/**
 * Сила магии в формулах — сокращением, как на сайте: «за каждые 4 силы магии героя» →
 * «за каждые 4 СМ». Только после числа или знака «×» — в обычных фразах («+10% к силе
 * магии») слово остаётся.
 */
function powerAbbr(text, lang) {
  return lang === 'ru'
    ? text.replace(/([\d×]\s*)сил[аыуе] магии( героя)?/g, `$1${POWER.ru}`)
    : text.replace(/([\d×]\s*)(?:(?:the )?hero[’']s )?Spell Power/g, `$1${POWER.en}`)
}

/** Папки базы без объектов справочника: диалоги, отряды карт, арены, ИИ, обучение. */
const SKIPPED_DB = ['ai_battle', 'ai_pick', 'ai_world', 'arenas', 'dialogs', 'guides', 'squads']

/**
 * Текст игры без разметки: стили и курсив, значки [icon:…], неразрывные дефисы и пробелы.
 * Значок стоит рядом со словом («+10% [icon:PDMG] урона») — убирается вместе с пробелом.
 */
export function plain(text, { bold = false } = {}) {
  return (
    text
      // жирный у существ — разметка сайта **…** (creatureMarkup.ts), остальные теги — прочь
      .replace(/<b>([^<]*)<\/b>/g, bold ? '**$1**' : '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/\s*\[icon:[^\]]*\]/g, '')
      .replace(/\u2011|\u2010/g, '-')
      .replace(/\u00a0/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/ *\n */g, '\n')
      .trim()
  )
}

/** Ключ для сравнения названий: без регистра, «ё», типографских знаков и разметки. */
export const nameKey = (text) =>
  plain(text)
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[’`]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')

/**
 * Все sid, чей текст — это название (без регистра и разметки), по языку.
 * Одно название бывает у нескольких sid: у объекта и у его упоминаний в интерфейсе.
 */
export function findByName(game, name) {
  const key = nameKey(name)
  const hits = []
  for (const lang of ['ru', 'en']) {
    for (const [sid, text] of game[lang]) {
      if (text.length < 80 && nameKey(text) === key) hits.push(sid)
    }
  }
  return [...new Set(hits)]
}

/** Префикс ключей объекта: у названия sid вида «<объект>_name», «<объект>_name_1». */
export const prefixOf = (sid) => sid.replace(/_name(_\w+)?$/, '').replace(/_desc(ription)?$/, '')

// ─── Шаблоны: наш текст ↔ текст игры ───

/**
 * Ключ для сравнения текстов: без разметки, регистра и типографских различий
 * (кавычки, тире, минус, пробелы, «ё»). Наш текст и текст игры, совпадающие
 * по этому ключу, считаются одним и тем же текстом.
 */
export const textKey = (text) => caseKey(text).toLowerCase()

/**
 * То же, что textKey, но с регистром: по нему шаблон захватывает значения подстановок
 * как в тексте («СМ», а не «см») — их переносят в английский шаблон.
 */
export const caseKey = (text) =>
  plain(text)
    .replace(/ё/g, 'е')
    .replace(/Ё/g, 'Е')
    .replace(/[’`]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\*\*/g, '')
    .replace(/[«»“”„"]/g, '"')
    .replace(/−/g, '-')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/\s+/g, ' ')

/** Подстановка в шаблоне: {0}, {1}… */
const SLOT = /\{(\d+)\}/g

/**
 * Шаблоны всех текстов игры для поиска: ключ текста, где подстановки — «дыры».
 * Индекс — по первому слову от четырёх букв вне подстановок, чтобы не проверять
 * регулярным выражением все ~14 000 строк для каждого нашего текста.
 */
export function templateIndex(game) {
  const byWord = new Map()
  for (const [sid, text] of game.ru) {
    const key = textKey(text)
    if (key.length < 6) continue
    const parts = key.split(/\{\d+\}/)
    const slots = [...key.matchAll(SLOT)].map((m) => Number(m[1]))
    // Окончания в скобках («раз(а)», «round(s)») игра не согласует с числом — у нас
    // текст пишется по правилам, поэтому на их месте допускается любое короткое окончание
    // (или те же скобки, если текст взят как есть)
    const literal = (p) =>
      p
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/([а-яa-z])\\\(([а-яa-z/]{1,7})\\\)/g, '$1(?:[а-яa-z]{0,3}|\\($2\\))')
    // без учёта регистра: значения захватываются из текста с регистром (caseKey)
    const pattern = new RegExp('^' + parts.map(literal).join('(.+?)') + '$', 'i')
    const word = key.replace(SLOT, ' ').match(/[a-zа-я]{4,}/)?.[0] ?? ''
    const entry = { sid, slots, pattern }
    byWord.set(word, [...(byWord.get(word) ?? []), entry])
  }
  return byWord
}

/**
 * Тексты игры, совпадающие с нашим: [{ sid, values }], values — что стоит на месте
 * подстановок (по номеру подстановки). Пустой массив — такого текста в игре нет.
 */
export function matchText(index, text) {
  const key = textKey(text)
  const subject = caseKey(text) // значения — с регистром исходного текста
  const out = []
  for (const word of new Set(key.match(/[a-zа-я]{4,}/g) ?? [])) {
    for (const entry of index.get(word) ?? []) {
      const match = subject.match(entry.pattern)
      if (!match) continue
      const values = []
      entry.slots.forEach((slot, i) => (values[slot] ??= match[i + 1]))
      // одна подстановка в двух местах должна совпасть в обоих
      if (entry.slots.every((slot, i) => values[slot] === match[i + 1])) {
        out.push({ sid: entry.sid, values })
      }
    }
    if (out.length) break
  }
  return out
}

/**
 * Числа из нашего текста — кандидаты на место подстановок шаблона, по порядку.
 * Знак и проценты остаются в шаблоне («+{0}%»), поэтому берутся только цифры.
 * Формула силы магии («50 + 5 × СМ», «15% + 0,5% × СМ») — одно значение.
 */
export function numbersOf(text) {
  const out = []
  const re =
    /\d+(?:,\d+)?%?(?:\s*\+\s*\d+(?:,\d+)?%?\s*×\s*СМ)|\d+(?:,\d+)?\s*×\s*СМ|\d+(?:[ \u00a0]\d{3})*(?:,\d+)?/g
  for (const m of text.matchAll(re)) out.push(m[0].replace(/%$/, ''))
  return out
}

/**
 * Шаблон игры с нашими числами. Подстановки нумерованы, но в тексте могут идти
 * не по порядку или повторяться — числа ставятся в порядке первого появления.
 * Не хватает или лишние числа — null: такую замену надо делать руками.
 */
export function fillTemplate(template, numbers) {
  const order = [...new Set([...template.matchAll(SLOT)].map((m) => m[1]))]
  if (order.length !== numbers.length) return null
  const value = Object.fromEntries(order.map((slot, i) => [slot, numbers[i]]))
  return template.replace(SLOT, (_, slot) => value[slot])
}

// ─── Команды ───

function show(game, query) {
  const sids = findByName(game, query)
  if (!sids.length) {
    console.log(`Не нашлось: ${query}`)
    return
  }
  const prefixes = [...new Set(sids.map(prefixOf))]
  for (const prefix of prefixes) {
    const related = [...game.ru.keys()].filter(
      (sid) => sid === prefix || sid.startsWith(prefix + '_'),
    )
    console.log(`\n== ${prefix}  (${game.file.get(related[0] ?? sids[0])})`)
    for (const sid of related) {
      console.log(`${sid}`)
      console.log(`  ru: ${plain(game.ru.get(sid)).replace(/\n/g, ' / ')}`)
      console.log(`  en: ${plain(game.en.get(sid) ?? '—').replace(/\n/g, ' / ')}`)
      if (game.args.has(sid)) console.log(`  args: ${game.args.get(sid).join(', ')}`)
    }
  }
}

/** Модули данных справочника, у которых есть английские тексты в src/data/en/ */
const DATA_MODULES = [
  'artifacts',
  'buildings',
  'creatureDetails',
  'eliteClasses',
  'heroes',
  'laws',
  'skills',
  'spells',
]

/**
 * Английский текст игры для нашего русского: тот же шаблон по ключу sid с теми же
 * значениями подстановок. null — такого шаблона в игре нет (наш текст или дополнение).
 */
export function gameEnglish(game, index, ru, depth = 0) {
  for (const { sid, values } of matchText(index, ru)) {
    const template = game.en.get(sid)
    if (!template) continue
    const english = values.map((value) => translateValue(game, index, value, depth))
    // значение не перевелось (шаблон слишком общий — «При улучшении: ещё {0}.» проглотил
    // русскую фразу) — это не тот текст игры
    if (english.some((value) => value === null)) continue
    return latinLookalikes(fillSlots(template, english, 'en', { bold: ru.includes('**') }))
  }
  return null
}

const CYRILLIC = /[А-Яа-яЁё]/

/**
 * Значение подстановки на английский: числа и известные слова формул — valueToEnglish;
 * формула с другими русскими словами («[ 15 × (уровень героя - 1) ]») — по «запасному»
 * тексту игры с таким же шаблоном. null — перевести нельзя.
 */
function translateValue(game, index, value, depth) {
  if (value === undefined) return ''
  const simple = valueToEnglish(value)
  if (!CYRILLIC.test(simple)) return simple
  if (depth > 2) return null
  const english = gameEnglish(game, index, value, depth + 1)
  return english !== null && !CYRILLIC.test(english) ? english : null
}

/**
 * Кириллические двойники латинских букв внутри английских слов — опечатки игры
 * («They сounterattack twice» с русской «с»): на латинские.
 */
function latinLookalikes(text) {
  const pairs = {
    а: 'a',
    е: 'e',
    о: 'o',
    р: 'p',
    с: 'c',
    у: 'y',
    х: 'x',
    А: 'A',
    В: 'B',
    Е: 'E',
    К: 'K',
    М: 'M',
    Н: 'H',
    О: 'O',
    Р: 'P',
    С: 'C',
    Т: 'T',
    Х: 'X',
  }
  return text.replace(/[A-Za-z]*[аеорсухАВЕКМНОРСТХ][A-Za-z]*/g, (word) =>
    /[A-Za-z]/.test(word) ? word.replace(/[аеорсухАВЕКМНОРСТХ]/g, (c) => pairs[c]) : word,
  )
}

/** Английские тексты модуля: [[ключ, русский, английский или null]] и что было в файле */
async function englishOf(game, index, name) {
  const { textFields } = await import('../src/data/en/overlay.ts')
  const data = await import(`../src/data/${name}.ts`)
  const current = (await import(`../src/data/en/${name}.ts?t=${Date.now()}`)).EN
  return textFields(data).map(([key, ru]) => {
    const fromGame = gameEnglish(game, index, ru)
    return { key, ru, en: fromGame ?? current[key] ?? null, fromGame: fromGame !== null }
  })
}

/**
 * english [модуль] — обновляет src/data/en/<модуль>.ts: у текстов, которые есть в игре,
 * английский — из игры; остальные (наши дополнения, подписи сайта) остаются как были.
 * Чего нет ни там, ни там — выводится списком: это нужно перевести вручную.
 */
async function english(game, only) {
  const index = templateIndex(game)
  const { writeFileSync } = await import('node:fs')
  for (const name of DATA_MODULES) {
    if (only && only !== name) continue
    const texts = await englishOf(game, index, name)
    const lines = texts
      .filter((t) => t.en !== null)
      .map((t) => `  ${JSON.stringify(t.key)}: ${JSON.stringify(t.en)},`)
    writeFileSync(
      `src/data/en/${name}.ts`,
      `// Английские тексты к src/data/${name}.ts — см. overlay.ts. Тексты игры обновляет\n` +
        `// scripts/game-texts.mjs (команда english), остальные — вручную.\n` +
        `export const EN: Record<string, string> = {\n${lines.join('\n')}\n}\n`,
    )
    const missing = texts.filter((t) => t.en === null)
    const own = texts.filter((t) => t.en !== null && !t.fromGame)
    console.log(
      `${name}: из игры ${texts.length - missing.length - own.length}, свои ${own.length}, нет ${missing.length}`,
    )
    for (const t of missing) console.log(`  нет английского: ${t.key} — ${t.ru}`)
  }
}

const COMMANDS = { show, english }

// Запуск из командной строки; при импорте модуля (тесты, другие скрипты) ничего не делает
if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, '/')}`) {
  const [command, ...rest] = process.argv.slice(2)
  if (!COMMANDS[command]) {
    console.log('Команды: show <название> · english [модуль]')
    process.exit(1)
  }
  await COMMANDS[command](loadGameTexts(), rest.join(' '))
}
