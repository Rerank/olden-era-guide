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
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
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
 * если bold; подсветка — пометками {good:…} и {bad:…}, если marks), окончания
 * согласованы с числами, сила магии — сокращением.
 */
export function fillSlots(template, values, lang, { bold = false, marks = false } = {}) {
  // диапазон в значении — через тире: «8–12», в базе он через дефис
  const dashed = (v) => String(v).replace(/(\d)-(\d)/g, '$1–$2')
  const decimal = (v) => (lang === 'ru' ? dashed(v).replace(/(\d)\.(\d)/g, '$1,$2') : dashed(v))
  const text = template.replace(SLOT, (match, i, offset) => {
    let value = decimal(values[Number(i)] ?? match)
    // знак уже стоит в шаблоне («–{0} к атаке»), а значение в базе отрицательное
    // или уменьшение уже сказано словом («lose {0} Speed»)
    if (/[–−-]$|\bloses? $/.test(template.slice(0, offset))) value = value.replace(/^-/, '')
    return value
  })
  // формула вместо числа клеток: «в пределах 2 × радиус обзора героя клеток» — без «клеток»
  const tidy = plain(text, { bold, marks })
    .replace(/(радиус обзора героя)(\uE001?) клет(?:ок|ки|ку)/g, '$1$2')
    .replace(/(hero[’']s sight radius)(\uE001?) square(?:s|\(s\))/gi, '$1$2')
    .replace(/(hero[’']s sight) radius(\uE001?)-square radius/gi, '$1-square radius$2')
    .replace(/(hero[’']s sight)(\uE001?) square(?:s|\(s\))/gi, '$1 radius$2')
    // у игры «Usable 1 times per day» — число в шаблоне не согласовано
    .replace(/\b1 times\b/g, '1 time')
  const done = inflect(powerAbbr(tidy, lang), lang)
  return marks ? tidyMarks(toMarks(done)) : done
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
    .replace(/уровень героя/g, 'hero’s Level')
    .replace(/ - /g, ' – ')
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
      const before = text.slice(Math.max(0, offset - 40), offset).replace(/[\uE000-\uE002]/g, '')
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
    ? text.replace(/([\d×][\uE000-\uE002]?\s*)сил[аыуе] магии( героя)?/g, `$1${POWER.ru}`)
    : text.replace(
        /([\d×][\uE000-\uE002]?\s*)(?:(?:the )?hero[’']s )?Spell Power/g,
        `$1${POWER.en}`,
      )
}

// ─── Подсветка эффектов ───

/**
 * Наши пометки подсветки в текстах данных — {good:…} и {bad:…}
 * (src/shared/wiki/marks.ts). Ставит их команда marks по подсветке игры.
 */
export const OUR_MARK = /\{(good|bad):([^{}]*)\}/g

/** Подсветка игры → наш тон. Attention_Yellow и прочие стили — просто текст. */
const GAME_TONES = { Positive_effect: 'good', Negative_effect: 'bad' }

/*
 * Пока текст собирается (подстановки, согласование, «СМ»), пометка — служебными
 * символами: их не задевают замены текста. В пометки их превращает toMarks в конце.
 */
const OPEN = { good: '\uE000', bad: '\uE002' }
const CLOSE = '\uE001'

/** Служебные символы → {good:…} / {bad:…}; пробелы — за пределы пометки, пустая — прочь. */
export function toMarks(text) {
  return text.replace(
    /([\uE000\uE002])(\s*)([\s\S]*?)(\s*)\uE001/g,
    (_, open, lead, inner, trail) =>
      inner ? `${lead}{${open === OPEN.good ? 'good' : 'bad'}:${inner}}${trail}` : lead + trail,
  )
}

/** Текст без наших пометок. */
export const stripMarks = (text) => text.replace(OUR_MARK, '$2')

/** Папки базы без объектов справочника: диалоги, отряды карт, арены, ИИ, обучение. */
const SKIPPED_DB = ['ai_battle', 'ai_pick', 'ai_world', 'arenas', 'dialogs', 'guides', 'squads']

/**
 * Текст игры без разметки: стили и курсив, значки [icon:…], неразрывные дефисы и пробелы.
 * Значок стоит рядом со словом («+10% [icon:PDMG] урона») — убирается вместе с пробелом.
 * marks — подсветку игры оставить: служебными символами, пометками их делает toMarks.
 */
export function plain(text, { bold = false, marks = false } = {}) {
  return (
    text
      // наши пометки подсветки в текстах данных — сравнение с игрой идёт по словам
      .replace(OUR_MARK, '$2')
      // подсветка игры: с marks — служебными символами (toMarks сделает из них пометки)
      .replace(/<style=([\w-]+)>([\s\S]*?)<\/style>/g, (_, style, inner) =>
        marks && GAME_TONES[style] ? OPEN[GAME_TONES[style]] + inner + CLOSE : inner,
      )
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
    // «{1} клеток» после формулы радиуса у нас без «клеток» (fillSlots) — слово необязательно
    const literal = (p) =>
      p
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/([а-яa-z])\\\(([а-яa-z/]{1,7})\\\)/g, '$1(?:[а-яa-z]{0,3}|\\($2\\))')
        .replace(/^ клет(?:ок|ки|ку)/, '(?: клет(?:ок|ки|ку))?')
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
      const shown = (text) => toMarks(plain(text, { marks: true })).replace(/\n/g, ' / ')
      console.log(`  ru: ${shown(game.ru.get(sid))}`)
      console.log(`  en: ${shown(game.en.get(sid) ?? '—')}`)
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
  'objects',
  'skills',
  'spells',
]

/**
 * Английский текст игры для нашего русского: тот же шаблон по ключу sid с теми же
 * значениями подстановок. null — такого шаблона в игре нет (наш текст или дополнение).
 * marks — с подсветкой игры пометками {good:…} / {bad:…}.
 */
export function gameEnglish(game, index, ru, depth = 0, { marks = false } = {}) {
  for (const { sid, values } of matchText(index, ru)) {
    const template = game.en.get(sid)
    if (!template) continue
    const english = values.map((value) => translateValue(game, index, value, depth))
    // значение не перевелось (шаблон слишком общий — «При улучшении: ещё {0}.» проглотил
    // русскую фразу) — это не тот текст игры
    if (english.some((value) => value === null)) continue
    return latinLookalikes(fillSlots(template, english, 'en', { bold: ru.includes('**'), marks }))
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
    // с подсветкой игры: она — часть текста игры, как и слова. Слова те же, что в файле, —
    // строка остаётся как есть: в ней могут быть и наши пометки (команда marks, вручную)
    const generated = gameEnglish(game, index, ru, 0, { marks: true })
    const same =
      generated !== null &&
      current[key] !== undefined &&
      stripMarks(generated) === stripMarks(current[key])
    const fromGame = same ? current[key] : generated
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
  for (const name of DATA_MODULES) {
    if (only && only !== name) continue
    const texts = await englishOf(game, index, name)
    writeEnglish(
      name,
      texts.filter((t) => t.en !== null).map((t) => [t.key, t.en]),
    )
    const missing = texts.filter((t) => t.en === null)
    const own = texts.filter((t) => t.en !== null && !t.fromGame)
    console.log(
      `${name}: из игры ${texts.length - missing.length - own.length}, свои ${own.length}, нет ${missing.length}`,
    )
    for (const t of missing) console.log(`  нет английского: ${t.key} — ${t.ru}`)
  }
}

// ─── Команда marks: подсветка игры → пометки в наших текстах ───

/**
 * Символы текста для сравнения с игрой и их места в исходном тексте. Регистр, «ё»,
 * виды тире и кавычек не важны, любые пробелы и переносы — один пробел.
 */
function comparable(text) {
  const chars = []
  const at = []
  for (let i = 0; i < text.length; i++) {
    if (/\s/.test(text[i])) {
      if (chars.length && chars.at(-1) !== ' ') {
        chars.push(' ')
        at.push(i)
      }
      continue
    }
    chars.push(
      text[i]
        .toLowerCase()
        .replace('ё', 'е')
        .replace(/[–—−‐‑]/, '-')
        .replace(/[«»“”„]/, '"')
        .replace(/[’`]/, "'"),
    )
    at.push(i)
  }
  if (chars.at(-1) === ' ') {
    chars.pop()
    at.pop()
  }
  return { chars, at }
}

/**
 * Какой символ нашего текста соответствует каждому символу текста игры (−1 — никакой).
 * Тексты совпадают — по порядку; иначе — по наибольшей общей подпоследовательности.
 */
function alignChars(game, ours) {
  if (game.join('') === ours.join('')) return game.map((_, i) => i)
  const n = game.length
  const m = ours.length
  const w = m + 1
  const lcs = new Uint16Array((n + 1) * w)
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i * w + j] =
        game[i] === ours[j]
          ? lcs[(i + 1) * w + j + 1] + 1
          : Math.max(lcs[(i + 1) * w + j], lcs[i * w + j + 1])
    }
  }
  const map = new Array(n).fill(-1)
  for (let i = 0, j = 0; i < n && j < m;) {
    if (game[i] === ours[j]) map[i++] = j++
    else if (lcs[(i + 1) * w + j] >= lcs[i * w + j + 1]) i++
    else j++
  }
  return map
}

/**
 * Переносит пометки из текста игры в наш: слова остаются наши, добавляются только
 * пометки — там, где в нашем тексте стоит то же самое. null — не вышло (значения
 * в нашем тексте другого нет или оно другое): такую строку смотреть руками.
 */
export function transferMarks(marked, target) {
  let text = ''
  const spans = []
  let last = 0
  for (const m of marked.matchAll(OUR_MARK)) {
    text += marked.slice(last, m.index)
    spans.push({ tone: m[1], from: text.length, to: text.length + m[2].length })
    text += m[2]
    last = m.index + m[0].length
  }
  text += marked.slice(last)
  if (!spans.length) return target

  const game = comparable(text)
  const ours = comparable(target)
  const map = alignChars(game.chars, ours.chars)
  const inserts = []
  for (const { tone, from, to } of spans) {
    // первый и последний сравнимые символы пометки в тексте игры
    const first = game.at.findIndex((at) => at >= from)
    const end = game.at.findLastIndex((at) => at < to)
    if (first < 0 || end < first) continue
    const a = map[first]
    const b = map[end]
    if (a < 0 || b < a) return null
    // в нашем тексте между ними — то же, что внутри пометки игры
    if (ours.chars.slice(a, b + 1).join('') !== game.chars.slice(first, end + 1).join('')) {
      return null
    }
    inserts.push({ at: ours.at[a], text: `{${tone}:` }, { at: ours.at[b] + 1, text: '}' })
  }
  // с конца, чтобы места не сдвигались; на одном месте — сначала открытие следующей,
  // потом закрытие предыдущей: «…}{good:…»
  inserts.sort((x, y) => y.at - x.at || (x.text === '}' ? 1 : -1))
  let out = target
  for (const { at, text: piece } of inserts) out = out.slice(0, at) + piece + out.slice(at)
  return out
}

/**
 * Пометка не пересекает границ **…** и [ … ] — разметки текстов существ: формула
 * или выделение целиком в пометке — пометкой внутри них; знак и процент рядом
 * с формулой («+[ 4 × численность отряда ]») — своими пометками.
 */
function tidyMarks(text) {
  return text
    .replace(
      /\{(good|bad):([^{}[\]]*)\[ ([^\]{}]*) \]([^{}[\]]*)\}/g,
      (_, tone, before, inner, after) =>
        (before ? `{${tone}:${before}}` : '') +
        `[ {${tone}:${inner}} ]` +
        (after ? `{${tone}:${after}}` : ''),
    )
    .replace(/\{(good|bad):\*\*([^*{}]*)\*\*\}/g, '**{$1:$2}**')
}

/** Пометка, которая всё же пересекает **…** или [ … ], — описание для отчёта. */
const crossing = (text) =>
  [...text.matchAll(OUR_MARK)].find((m) => /\*\*|[[\]]/.test(m[2]))?.[0] ?? null

/** Наше правило: «удваивается» в предложении об удвоении поднавыка — тоже хорошее. */
const DOUBLING = {
  ru: /(^|[^:А-Яа-яЁё])(удваивается)(?![А-Яа-яЁё])/,
  en: /(^|[^:A-Za-z])(doubled)(?![A-Za-z])/,
}
const markDoubling = (text, lang) => text.replace(DOUBLING[lang], '$1{good:$2}')

/** Сколько в шаблоне своего текста, без подстановок и разметки, — мера его конкретности. */
const literalLength = (template) => plain(template).replace(SLOT, '').length

/** Номера подстановок, которые игра подсвечивает: внутри <style=…_effect>…</style>. */
const slotsInStyles = (template) =>
  [...template.matchAll(/<style=(?:Positive|Negative)_effect>([\s\S]*?)<\/style>/g)].flatMap((m) =>
    [...m[1].matchAll(SLOT)].map((slot) => Number(slot[1])),
  )

/**
 * Значение подсвеченной подстановки — число или формула («50 + 5 × СМ», «[ 24 ×
 * численность отряда ]»). Другие слова в нём — признак, что шаблон проглотил фразу.
 */
const FORMULA_WORDS = /^(см|численность|отряда|радиус|обзора|героя|уровень|уровня|за|каждые)$/
const valueLike = (value) =>
  /^\[.*\]$/.test(value.trim()) ||
  (value.match(/[А-Яа-яЁё]+/g) ?? []).every((word) => FORMULA_WORDS.test(word.toLowerCase()))

/**
 * Текст игры с подсветкой для нашего текста: { ru, en } — на обоих языках, 'plain' —
 * текст в игре есть, но без подсветки, null — такого текста в игре нет.
 */
function gameMarked(game, index, text) {
  let plainText = false
  // сначала самые конкретные шаблоны: «При улучшении: ещё {0}.» подходит почти ко всему
  const matches = matchText(index, text)
    .map((match) => ({ ...match, template: game.ru.get(match.sid) }))
    .sort((a, b) => literalLength(b.template) - literalLength(a.template))
  for (const { values, template, sid } of matches) {
    if (!/<style=(Positive|Negative)_effect>/.test(template)) {
      plainText = true
      continue
    }
    // в подсвеченную подстановку попала фраза — шаблон слишком общий, это не тот текст
    if (!slotsInStyles(template).every((slot) => valueLike(values[slot] ?? ''))) continue
    const bold = text.includes('**')
    const ru = fillSlots(template, values, 'ru', { bold, marks: true })
    // английский нужен только ради мест подсветки: перевод обязателен для подсвеченных
    // подстановок, остальные — пустыми, если не переводятся (выравнивание их переживёт)
    const enTemplate = game.en.get(sid)
    const styled = new Set(slotsInStyles(template))
    const enValues = values.map((value, slot) => {
      const english = translateValue(game, index, value, 0)
      return english ?? (styled.has(slot) ? null : '')
    })
    const en =
      enTemplate && enValues.every((value) => value !== null)
        ? latinLookalikes(fillSlots(enTemplate, enValues, 'en', { bold, marks: true }))
        : null
    return { ru, en }
  }
  return plainText ? 'plain' : null
}

/**
 * Строки, которые сверяются с игрой вместе: специализация героя у нас — эффект и рост
 * отдельно, а в игре это один текст. Остальное — по одной строке.
 */
function unitsOf(name, keys) {
  if (name !== 'heroes') return keys.map((key) => [key])
  const groups = new Map()
  for (const key of keys) {
    const base = key.replace(/\.spec\.(effect|growth)$/, '')
    groups.set(base, [...(groups.get(base) ?? []), key])
  }
  return [...groups.values()]
}

/** Ключи строк, где действует правило «удваивается»: поднавыки с doubledBy. */
function doublingKeys(name, data) {
  if (name !== 'skills') return new Set()
  return new Set(
    data.SKILLS.flatMap((skill) =>
      skill.subskills.flatMap((sub, i) =>
        sub.doubledBy ? [`${skill.id}.subskills.${i}.effect`] : [],
      ),
    ),
  )
}

/**
 * Заменяет строки в исходнике модуля данных: формат файла не меняется. Строка ищется
 * целиком, в кавычках, как её пишет файл: JSON-стиль или одинарные (prettier).
 */
function replaceLiterals(file, changes) {
  let source = readFileSync(file, 'utf8')
  const single = (text) =>
    `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`
  const missed = []
  for (const [before, after] of changes) {
    const pair = [
      [JSON.stringify(before), JSON.stringify(after)],
      [single(before), single(after)],
    ].find(([literal]) => source.includes(literal))
    if (!pair) missed.push(before)
    else source = source.split(pair[0]).join(pair[1])
  }
  writeFileSync(file, source)
  return missed
}

/**
 * marks [модуль] — пометки подсветки в текстах данных и английских текстах. Для каждой
 * строки — её текст в игре (тот же поиск шаблона, что у english), подсветка игры
 * переносится в наш текст: слова остаются наши, добавляются только пометки. Плюс наше
 * правило «удваивается». Повторный запуск ничего не меняет. Что не перенеслось —
 * списком: это смотреть руками (наши дополнения подсветки и не получают).
 */
async function marks(game, only) {
  const { textFields } = await import('../src/data/en/overlay.ts')
  const index = templateIndex(game)
  // разделитель строк одной группы: его нет в тексте игры, и пометка через него не пройдёт
  const JOIN = '\u0007'
  for (const name of DATA_MODULES) {
    if (only && only !== name) continue
    const data = await import(`../src/data/${name}.ts?t=${Date.now()}`)
    const current = (await import(`../src/data/en/${name}.ts?t=${Date.now()}`)).EN
    const all = textFields(data)
    const ru = new Map(all.filter(([key]) => !key.endsWith('.en')))
    const en = { ...current }
    const doubling = doublingKeys(name, data)
    const failed = []
    let plainCount = 0

    // группа строк → пометки на обоих языках; группа не нашлась — по одной строке
    const apply = (keys) => {
      const ruBase = keys.map((key) => stripMarks(ru.get(key)))
      const found = gameMarked(game, index, ruBase.join(' '))
      if (found === 'plain') plainCount++
      if (!found || found === 'plain') return found
      const ruNew = transferMarks(found.ru, ruBase.join(JOIN))
      if (ruNew === null) return null
      ruNew.split(JOIN).forEach((text, i) => ru.set(keys[i], text))
      const enBase = keys.map((key) => (en[key] === undefined ? null : stripMarks(en[key])))
      if (found.en && enBase.every((text) => text !== null)) {
        const enNew = transferMarks(found.en, enBase.join(JOIN))
        if (enNew === null) failed.push(`en ${keys.join(' + ')}: ${enBase.join(' / ')}`)
        else enNew.split(JOIN).forEach((text, i) => (en[keys[i]] = text))
      }
      return found
    }

    // без текста в игре или без переноса остаются строки с числами — их в отчёт; строку,
    // размеченную вручную (у игры такого текста нет), команда не трогает и не выводит
    const report = (key) => {
      const text = ru.get(key)
      if (/\d/.test(text) && !/\{(good|bad):/.test(text)) failed.push(`ru ${key}: ${text}`)
    }
    // строка целиком не нашлась — по предложениям: к тексту игры бывает дописана фраза
    // из другого («Не действует на киринов»), а текст игры бывает из двух предложений.
    // Поэтому — окна из нескольких предложений подряд, самое длинное подходящее.
    // Английский — если предложений столько же (окна те же)
    const bySentences = (key) => {
      const split = (text) => text.split(/((?<=[.!?])\s+)/)
      const ruParts = split(stripMarks(ru.get(key)))
      const enParts = en[key] === undefined ? null : split(stripMarks(en[key]))
      if (ruParts.length < 3) return null
      const pairs = enParts?.length === ruParts.length
      const joined = (parts, from, to) => parts.slice(from, to + 1).join('')
      // предложений в английском столько же — окна те же; иначе подсвеченные окна игры
      // собираются в один текст и переносятся на весь наш английский разом
      const enWindows = []
      let matched = false
      for (let i = 0; i < ruParts.length;) {
        let to = ruParts.length - 1
        let found = null
        for (; to >= i; to -= 2) {
          found = gameMarked(game, index, joined(ruParts, i, to))
          if (found) break
        }
        if (!found) {
          i += 2
          continue
        }
        matched = true
        if (found !== 'plain') {
          const ruNew = transferMarks(found.ru, joined(ruParts, i, to))
          const enNew = pairs && found.en ? transferMarks(found.en, joined(enParts, i, to)) : null
          // окно — одним куском, остальные места окна пустеют
          if (ruNew !== null) ruParts.splice(i, to - i + 1, ruNew, ...Array(to - i).fill(''))
          if (enNew !== null) enParts.splice(i, to - i + 1, enNew, ...Array(to - i).fill(''))
          if (!pairs && found.en) enWindows.push(found.en)
        }
        i = to + 2
      }
      if (!matched) return null
      ru.set(key, ruParts.join(''))
      if (pairs) en[key] = enParts.join('')
      else if (enParts && enWindows.length) {
        en[key] = transferMarks(enWindows.join(' '), stripMarks(en[key])) ?? en[key]
      }
      return true
    }
    for (const keys of unitsOf(name, [...ru.keys()])) {
      if (apply(keys) !== null) continue
      // у игры рост специализации бывает первым: «Ежедневно приносит… Повышает…»
      if (keys.length === 2 && apply([...keys].reverse()) !== null) continue
      for (const key of keys) {
        if (keys.length > 1 && apply([key]) !== null) continue
        if (bySentences(key) === null) report(key)
      }
    }

    for (const key of doubling) {
      ru.set(key, markDoubling(ru.get(key), 'ru'))
      if (en[key] !== undefined) en[key] = markDoubling(en[key], 'en')
    }
    for (const [key, text] of ru) ru.set(key, tidyMarks(text))
    for (const key of Object.keys(en)) en[key] = tidyMarks(en[key])

    // запись: русские строки — в исходнике модуля, английские — файлом целиком
    const before = new Map(all)
    const changes = new Map(
      [...ru]
        .filter(([key, text]) => before.get(key) !== text)
        .map(([key, text]) => [before.get(key), text]),
    )
    const missed = replaceLiterals(`src/data/${name}.ts`, changes)
    const enChanged = Object.keys(en).filter((key) => en[key] !== current[key])
    if (enChanged.length) {
      writeEnglish(
        name,
        all.filter(([key]) => en[key] !== undefined).map(([key]) => [key, en[key]]),
      )
    }

    const marked = (texts) => texts.filter((text) => /\{(good|bad):/.test(text)).length
    console.log(
      `${name}: с подсветкой ru ${marked([...ru.values()])}, en ${marked(Object.values(en))};` +
        ` изменено ru ${changes.size}, en ${enChanged.length}; в игре без подсветки ${plainCount}`,
    )
    for (const text of missed) console.log(`  не нашлась в файле: ${text}`)
    for (const [key, text] of [...ru, ...Object.entries(en)]) {
      const bad = crossing(text)
      if (bad) console.log(`  пометка пересекает разметку: ${key} — ${bad}`)
    }
    for (const line of failed) console.log(`  не перенеслось: ${line}`)
  }
}

/** Записывает src/data/en/<модуль>.ts: [[ключ, текст]] в порядке данных. */
function writeEnglish(name, entries) {
  const lines = entries.map(([key, text]) => `  ${JSON.stringify(key)}: ${JSON.stringify(text)},`)
  writeFileSync(
    `src/data/en/${name}.ts`,
    `// Английские тексты к src/data/${name}.ts — см. overlay.ts. Тексты игры обновляет\n` +
      `// scripts/game-texts.mjs (команда english), остальные — вручную.\n` +
      `export const EN: Record<string, string> = {\n${lines.join('\n')}\n}\n`,
  )
}

const COMMANDS = { show, english, marks }

// Запуск из командной строки; при импорте модуля (тесты, другие скрипты) ничего не делает
if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, '/')}`) {
  const [command, ...rest] = process.argv.slice(2)
  if (!COMMANDS[command]) {
    console.log('Команды: show <название> · english [модуль] · marks [модуль]')
    process.exit(1)
  }
  await COMMANDS[command](loadGameTexts(), rest.join(' '))
}
