import { useEffect, useId, useRef, useState } from 'react'
import { t } from '../i18n'
import { Link } from './Link'
import { HOME_SCREEN, SCREEN_GROUPS, type Screen } from './routes'
import { SECTION_ICONS, type IconScreen } from './sectionIcons'
import './nav-menu.css'

/**
 * Пункты экранов выпадающим меню — когда строкой они в шапку не помещаются
 * (решает SiteHeader). Кнопка показывает открытый раздел и его значок, меню —
 * оба набора пунктов колонками, со значками, как на плитках главной.
 *
 * Закрывается щелчком мимо, клавишей Esc (фокус возвращается на кнопку)
 * и переходом: SiteHeader меняет ключ меню вместе с экраном, а щелчок
 * по пункту открытого раздела закрывает меню сам.
 */
export function NavMenu({ screen }: { screen: Screen }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="nav-menu" ref={rootRef}>
      <button
        ref={toggleRef}
        type="button"
        className="nav-menu__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {screen === HOME_SCREEN ? (
          // на главной открытого раздела нет — три черты и просто «Разделы»
          <>
            <svg className="nav-menu__toggle-icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 5h14M3 10h14M3 15h14" />
            </svg>
            {t.nav}
          </>
        ) : (
          <>
            <img
              className="nav-menu__toggle-icon"
              src={SECTION_ICONS[screen as IconScreen]}
              alt=""
              width={20}
              height={20}
            />
            {t.screens[screen].nav}
          </>
        )}
        <svg className="nav-menu__chevron" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>

      <nav id={panelId} className="nav-menu__panel" aria-label={t.nav} hidden={!open}>
        {SCREEN_GROUPS.map(({ group, screens }) => (
          <div
            key={group}
            className="nav-menu__group"
            role="group"
            aria-label={t.screenGroups[group]}
          >
            <p className="nav-menu__title" aria-hidden="true">
              {t.screenGroups[group]}
            </p>
            {screens.map((target) => {
              const current = target === screen
              return (
                <Link
                  key={target}
                  to={target}
                  className={'nav-menu__link' + (current ? ' nav-menu__link--current' : '')}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <img
                    className="nav-menu__icon"
                    // у пунктов шапки главной нет — значок есть у каждого
                    src={SECTION_ICONS[target as IconScreen]}
                    alt=""
                    width={24}
                    height={24}
                  />
                  {t.screens[target].nav}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
    </div>
  )
}
