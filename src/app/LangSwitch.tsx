import { ENGLISH_RELEASED, lang, switchLang, t, type Lang } from '../i18n'
import { showToast } from '../shared/ui/toastStore'
import './lang-switch.css'

const LANGS: Lang[] = ['ru', 'en']

/**
 * Язык интерфейса: два пункта в одной рамке. Смена языка перезагружает
 * страницу (см. i18n/index.ts): раздел и выбранный объект хранятся в адресе
 * и сохранятся. Пока английский не выпущен, пункт EN только говорит, что
 * он появится позже, — вернуться на русский можно всегда.
 */
export function LangSwitch() {
  return (
    <div className="lang-switch" role="group" aria-label={t.language}>
      {LANGS.map((option) => {
        const current = option === lang
        const available = ENGLISH_RELEASED || option === 'ru'

        return (
          <button
            key={option}
            type="button"
            className={'lang-switch__option' + (current ? ' lang-switch__option--current' : '')}
            aria-pressed={current}
            lang={option}
            title={t.languages[option]}
            onClick={
              current
                ? undefined
                : available
                  ? () => switchLang(option)
                  : () => showToast(t.languageSoon)
            }
          >
            {option.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
