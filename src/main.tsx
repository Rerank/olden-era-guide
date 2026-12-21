import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Глобальный слой стилей: токены и сброс. Стили компонентов импортируют
// сами компоненты — по файлу на компонент, рядом с ним.
import './styles/variables.css'
import './styles/base.css'

import { lang } from './i18n'

/**
 * Запуск. На английской странице сначала подставляются английские тексты
 * справочника (data/en), и только потом загружается оболочка: так ни один
 * модуль не успеет прочитать русский текст. Оболочка — отдельным файлом и на
 * русской странице, ради этого порядка; браузер качает её параллельно (preload).
 */
async function start() {
  document.documentElement.lang = lang
  if (lang === 'en') {
    const { applyEnglish } = await import('./data/en')
    applyEnglish()
  }
  const { App } = await import('./app/App')
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void start()
