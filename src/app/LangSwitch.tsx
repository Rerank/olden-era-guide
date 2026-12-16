import { lang, t, type Lang } from '../i18n'
import { showToast } from '../shared/ui/toastStore'
import './lang-switch.css'

const LANGS: Lang[] = ['ru', 'en']

/**
 * Язык интерфейса: два пункта в одной рамке. Пока язык один — английский
 * пункт только говорит, что он появится позже. Когда переводы будут, здесь
 * появится переключение, а разметка останется той же.
 */
export function LangSwitch() {
  return (
    <div className="lang-switch" role="group" aria-label={t.language}>
      {LANGS.map((option) => {
        const current = option === lang

        return (
          <button
            key={option}
            type="button"
            className={'lang-switch__option' + (current ? ' lang-switch__option--current' : '')}
            aria-pressed={current}
            lang={option}
            title={t.languages[option]}
            onClick={current ? undefined : () => showToast(t.languageSoon)}
          >
            {option.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
