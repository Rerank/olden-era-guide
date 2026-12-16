import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { lang, t } from '../../i18n'
import { FAMILY_COUNT } from '../../shared/creatures/creatures'
import { HOVER, matches } from '../../shared/media'
import { count } from '../../shared/plural'
import { Button } from '../../shared/ui/Button'

type Props = {
  /** все семейства свойств, по алфавиту */
  families: string[]
  /** отмеченные; пусто — фильтра нет */
  selected: string[]
  onChange: (selected: string[]) => void
}

const normalize = (text: string) => text.toLocaleLowerCase(lang).replace(/ё/g, 'е')

/**
 * Фильтр по свойствам — не кнопками, а выпадающим меню с галочками, как
 * фильтр в Excel: 26 кнопок заняли бы полпанели. Кнопка показывает
 * выбранное, меню — поиск, список с числом существ, «Сбросить» и «Готово».
 * Галочка действует сразу, без «Применить»: список видно за меню.
 * Отмеченные складываются через «или»: чем больше отмечено, тем больше строк.
 */
export function PropFilter({ families, selected, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [right, setRight] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const shown = families.filter((family) => normalize(family).includes(normalize(query.trim())))

  const value =
    selected.length === 0
      ? t.all
      : selected.length === 1
        ? selected[0]
        : count(selected.length, t.creatures.propCount)

  function toggleMenu() {
    if (!open) {
      setQuery('')
      setRight(false)
    }
    setOpen(!open)
  }

  function close() {
    setOpen(false)
    // фокус — обратно на кнопку фильтра: с клавиатуры продолжают с того же места
    rootRef.current?.querySelector('button')?.focus()
  }

  // У правого края окна меню раскрывается влево, а не за край. Строка поиска
  // получает фокус только при мыши: на телефоне фокус выдвинул бы клавиатуру
  // поверх списка, а свойств немного — их и так видно
  useLayoutEffect(() => {
    if (!open) return
    if ((menuRef.current?.getBoundingClientRect().right ?? 0) > innerWidth - 8) setRight(true)
    if (matches(HOVER)) searchRef.current?.focus()
  }, [open])

  // нажатие мимо меню закрывает его
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    addEventListener('pointerdown', onPointerDown)
    return () => removeEventListener('pointerdown', onPointerDown)
  }, [open])

  return (
    <div className="filter-row">
      <span className="filter-row__label" id="creatures-prop-label">
        {t.creatures.prop}
      </span>
      <div className="prop-filter" ref={rootRef}>
        <Button
          variant="small"
          // выбранный фильтр — тёмная кнопка, как нажатая «Все» у соседних рядов
          quiet={selected.length === 0}
          className="prop-filter__button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="creatures-prop-menu"
          aria-labelledby="creatures-prop-label creatures-prop-value"
          onClick={toggleMenu}
        >
          <span className="prop-filter__value" id="creatures-prop-value">
            {value}
          </span>
          <span className="prop-filter__arrow" aria-hidden="true">
            ▾
          </span>
        </Button>

        {open && (
          <div
            ref={menuRef}
            id="creatures-prop-menu"
            className={'prop-filter__menu' + (right ? ' prop-filter__menu--right' : '')}
            role="dialog"
            aria-label={t.creatures.propMenu}
            onKeyDown={(event) => event.key === 'Escape' && close()}
          >
            <input
              ref={searchRef}
              className="prop-filter__search"
              type="search"
              placeholder={t.creatures.propSearch}
              aria-label={t.creatures.propSearch}
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <div className="prop-filter__list">
              {shown.map((family) => (
                <label key={family} className="prop-filter__item">
                  <input
                    type="checkbox"
                    checked={selected.includes(family)}
                    onChange={(event) =>
                      onChange(
                        event.target.checked
                          ? [...selected, family]
                          : selected.filter((item) => item !== family),
                      )
                    }
                  />
                  <span className="prop-filter__name">{family}</span>
                  <span className="prop-filter__count">{FAMILY_COUNT.get(family)}</span>
                </label>
              ))}
              {shown.length === 0 && <p className="prop-filter__empty">{t.creatures.propNone}</p>}
            </div>
            <p className="prop-filter__hint">{t.creatures.propHint}</p>
            <div className="prop-filter__actions">
              <Button variant="small" quiet onClick={() => onChange([])}>
                {t.creatures.propClear}
              </Button>
              <Button variant="small" onClick={close}>
                {t.creatures.propDone}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
