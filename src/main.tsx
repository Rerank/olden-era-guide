import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Глобальный слой стилей: токены и сброс. Стили компонентов импортируют
// сами компоненты — по файлу на компонент, рядом с ним.
import './styles/variables.css'
import './styles/base.css'

import { lang } from './i18n'

/**
 * Запуск. Сначала язык страницы — в <html lang>, и только потом загружается
 * оболочка: модули данных справочника смотрят на этот атрибут, когда загружаются,
 * и на английской странице сами подставляют свои английские тексты
 * (data/en/overlay.ts). Поэтому оболочка — отдельным файлом, а не статическим
 * импортом: иначе её модули выполнились бы раньше этой строки.
 */
async function start() {
  document.documentElement.lang = lang
  const { App } = await import('./app/App')
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void start()
