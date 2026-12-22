import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'
import searchIcon from '../../assets/images/search.svg'
import { navigate } from '../../app/router'
import type { Screen } from '../../app/routes'
import { fill, t } from '../../i18n'
import { isTyping } from '../keyboard'
import { matches, NARROW } from '../media'
import { revealOption } from '../ui/revealOption'
import { CARD_STATE } from '../wiki/useWikiSelection'
import {
  search,
  SEARCH_LIMIT,
  shownEntries,
  type SearchEntry,
  type SearchResult,
  type Snippet,
} from './search'
import './site-search.css'

/**
 * Записи поиска тянут данные всех разделов — грузятся один раз на всё
 * приложение, при первом открытии поиска, а не с шапкой.
 */
let loading: Promise<SearchEntry[]> | null = null
const loadEntries = () => (loading ??= import('./entries').then((module) => module.SEARCH_ENTRIES))

function useEntries(wanted: boolean) {
  const [entries, setEntries] = useState<SearchEntry[] | null>(null)

  useEffect(() => {
    if (!wanted || entries) return
    let current = true
    void loadEntries().then((loaded) => {
      if (current) setEntries(loaded)
    })
    return () => {
      current = false
    }
  }, [wanted, entries])

  return entries
}

type Props = {
  /**
   * bar — поле в шапке; на узком экране его заменяет лупа, открывающая поиск
   * на весь экран. hero — крупное поле на главной, на виду всегда, а нажатие
   * на узком экране раскрывает его на весь экран — место под результаты
   * и клавиатуру.
   */
  variant: 'bar' | 'hero'
  /** открытый экран: результаты его раздела идут первыми */
  screen?: Screen
}

/**
 * Поиск по всему справочнику: поле и выпадающие результаты — сначала
 * совпадения по названиям группами разделов, ниже — по описаниям; открытый
 * раздел — первым. Выбор открывает объект в его разделе как переход: «Назад» вернёт.
 *
 * Клавиатура: Ctrl K или «/» — к полю, ↑ ↓ — выбор, Enter — открыть,
 * Esc — закрыть. Поле — combobox, результаты — listbox: скринридер
 * слышит выбранный результат, пока фокус остаётся в поле.
 */
export function SiteSearch({ variant, screen }: Props) {
  const id = useId()
  const listId = `${id}-results`
  const optionId = (index: number) => `${id}-option-${index}`
  const inputRef = useRef<HTMLInputElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [active, setActive] = useState(0)

  const entries = useEntries(open)
  const result = entries && search(entries, query, screen)
  const shown = shownEntries(result)
  // результатов стало меньше, чем было, — подсветка не уходит за конец
  const activeIndex = Math.min(active, Math.max(shown.length - 1, 0))

  /** Поиск на весь экран: сначала показать поле, потом поставить в него фокус. */
  function openFullscreen() {
    // flushSync — чтобы фокус встал в том же нажатии: иначе телефон
    // не выдвинет клавиатуру
    // Результаты открываются сразу, а не по событию focus: оно не приходит,
    // если окно браузера само не в фокусе
    flushSync(() => {
      setFullscreen(true)
      setOpen(true)
    })
    inputRef.current?.focus()
  }

  function close() {
    setOpen(false)
    setFullscreen(false)
    setQuery('')
    inputRef.current?.blur()
  }

  function choose(entry: SearchEntry) {
    close()
    navigate(entry.screen, { query: entry.query, state: CARD_STATE })
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (shown.length === 0) return
      const delta = event.key === 'ArrowDown' ? 1 : -1
      setActive((activeIndex + delta + shown.length) % shown.length)
    } else if (event.key === 'Enter') {
      if (shown[activeIndex]) choose(shown[activeIndex])
    } else if (event.key === 'Escape') {
      close()
    }
  }

  // выбранный стрелками результат — в поле зрения списка
  useEffect(() => {
    const option = document.getElementById(optionId(activeIndex))
    if (resultsRef.current && option) revealOption(resultsRef.current, option, false)
  })

  // Ctrl K (по коду клавиши — работает и в русской раскладке) и «/» — к полю.
  // Спрятанный экран эффектов не держит, поэтому слушает только видимое поле
  const onShortcut = useEffectEvent((event: globalThis.KeyboardEvent) => {
    const ctrlK = (event.ctrlKey || event.metaKey) && event.code === 'KeyK'
    const slash =
      event.code === 'Slash' &&
      !isTyping(event.target) &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    if (!ctrlK && !slash) return

    event.preventDefault()
    if (variant === 'bar' && matches(NARROW)) openFullscreen()
    else inputRef.current?.focus()
  })

  useEffect(() => {
    addEventListener('keydown', onShortcut)
    return () => removeEventListener('keydown', onShortcut)
  }, [])

  // поиск на весь экран: страница под ним не прокручивается
  useEffect(() => {
    if (!fullscreen) return
    document.body.classList.add('is-search-open')
    return () => document.body.classList.remove('is-search-open')
  }, [fullscreen])

  const content = open && (
    <Results
      query={query}
      result={result}
      activeIndex={activeIndex}
      listId={listId}
      optionId={optionId}
      onActivate={setActive}
      onChoose={choose}
    />
  )

  const className = [
    'site-search',
    `site-search--${variant}`,
    fullscreen && 'site-search--fullscreen',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <div className={className}>
        <div className="site-search__field">
          <img className="site-search__icon" src={searchIcon} alt="" />
          <input
            ref={inputRef}
            className="site-search__input"
            type="search"
            role="combobox"
            aria-label={t.search.label}
            aria-expanded={Boolean(content)}
            aria-controls={content ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={
              content && shown[activeIndex] ? optionId(activeIndex) : undefined
            }
            placeholder={variant === 'hero' ? t.search.heroPlaceholder : t.search.placeholder}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onFocus={() => {
              setOpen(true)
              if (variant === 'hero' && matches(NARROW)) setFullscreen(true)
            }}
            // на весь экран результаты остаются и без фокуса: клавиатуру
            // телефона прячут, чтобы листать их
            onBlur={() => !fullscreen && setOpen(false)}
            onKeyDown={onKeyDown}
          />
          <kbd className="site-search__key">{t.search.shortcut}</kbd>
          <button type="button" className="site-search__cancel" onClick={close}>
            {t.search.cancel}
          </button>
        </div>

        {content && (
          <div ref={resultsRef} className="site-search__results">
            {content}
          </div>
        )}
      </div>

      {variant === 'bar' && (
        <button
          type="button"
          className="site-search__open"
          aria-label={t.search.open}
          onClick={openFullscreen}
        >
          <img src={searchIcon} alt="" />
        </button>
      )}
    </>
  )
}

type ResultsProps = {
  query: string
  /** null — запрос пуст или записи ещё грузятся */
  result: SearchResult | null
  activeIndex: number
  listId: string
  optionId: (index: number) => string
  onActivate: (index: number) => void
  onChoose: (entry: SearchEntry) => void
}

/** Содержимое выпадающего списка: подсказка, «ничего» или группы результатов. */
function Results({
  query,
  result,
  activeIndex,
  listId,
  optionId,
  onActivate,
  onChoose,
}: ResultsProps) {
  if (query.trim() === '') {
    return (
      <p className="site-search__hint">
        {t.search.hint} <kbd>↑</kbd> <kbd>↓</kbd> {t.search.keys.choose} <kbd>Enter</kbd>{' '}
        {t.search.keys.open}
      </p>
    )
  }
  // записи ещё грузятся — доли секунды
  if (result === null) return null
  if (shownEntries(result).length === 0) {
    return <p className="site-search__empty">{t.search.nothing}</p>
  }

  // номер результата по порядку — для стрелок и aria-activedescendant
  let index = 0
  const option = (entry: SearchEntry, second: ReactNode) => {
    const current = index++
    return (
      <SearchOption
        key={`${entry.type}-${entry.title}-${current}`}
        id={optionId(current)}
        entry={entry}
        active={current === activeIndex}
        onActivate={() => onActivate(current)}
        onChoose={() => onChoose(entry)}
      >
        {second}
      </SearchOption>
    )
  }

  const { byName, byText } = result

  return (
    <>
      <ul id={listId} className="site-search__list" role="listbox" aria-label={t.search.results}>
        {byName.map((group) => (
          <SearchGroup
            key={group.type}
            id={`${listId}-${group.type}`}
            title={
              t.search.groups[group.type] + (group.total > SEARCH_LIMIT ? ` · ${group.total}` : '')
            }
          >
            {group.entries.map((entry) =>
              option(entry, <span className="site-search__item-meta">{entry.meta}</span>),
            )}
          </SearchGroup>
        ))}

        {byText.total > 0 && (
          <SearchGroup id={`${listId}-text`} title={`${t.search.inText} · ${byText.total}`}>
            {byText.hits.map(({ entry, snippet }) =>
              option(entry, <SnippetText snippet={snippet} />),
            )}
          </SearchGroup>
        )}
      </ul>

      {byText.total > SEARCH_LIMIT && (
        <p className="site-search__more">
          {fill(t.search.more, { count: String(byText.total - SEARCH_LIMIT) })}
        </p>
      )}
    </>
  )
}

function SearchGroup({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <li role="presentation">
      <div className="site-search__group" id={id} role="presentation">
        {title}
      </div>
      <ul className="site-search__options" role="group" aria-labelledby={id}>
        {children}
      </ul>
    </li>
  )
}

type OptionProps = {
  id: string
  entry: SearchEntry
  active: boolean
  onActivate: () => void
  onChoose: () => void
  /** строка под названием: где объект или отрывок описания */
  children: ReactNode
}

function SearchOption({ id, entry, active, onActivate, onChoose, children }: OptionProps) {
  return (
    <li
      id={id}
      className={'site-search__item' + (active ? ' site-search__item--active' : '')}
      role="option"
      aria-selected={active}
      // mousemove, а не mouseenter: иначе прокрутка колесом под неподвижной
      // мышью перехватывала бы подсветку у клавиатуры
      onMouseMove={() => !active && onActivate()}
      // фокус остаётся в поле, иначе список закрылся бы раньше щелчка
      onMouseDown={(event) => event.preventDefault()}
      onClick={onChoose}
    >
      {entry.icon ? (
        <img
          className={
            'site-search__item-icon' + (entry.square ? ' site-search__item-icon--square' : '')
          }
          src={entry.icon}
          alt=""
        />
      ) : (
        // у записи без картинки (свойство существ) — ромб на месте значка
        <span className="site-search__item-icon site-search__item-glyph" aria-hidden="true">
          ◆
        </span>
      )}
      <span className="site-search__item-name">{entry.title}</span>
      {children}
    </li>
  )
}

function SnippetText({ snippet }: { snippet: Snippet }) {
  return (
    <span className="site-search__item-snippet">
      {snippet.before}
      <mark>{snippet.match}</mark>
      {snippet.after}
    </span>
  )
}
