import { useEffect, useState } from 'react'
import type { Screen } from './routes'
import { loadedScreen, loadScreen } from './screenComponents'

/**
 * Экран, чей код грузится отдельно. Скачан заранее — рисуется в том же кадре;
 * нет — на его месте пусто, пока код не придёт, — это доли секунды.
 *
 * Не React.lazy с Suspense намеренно: показав заглушку, React держит её не
 * меньше 300 мс, даже если код пришёл через 15, — первый экран, открытый
 * из кеша, ждал бы впустую в десять раз дольше, чем грузился.
 */
export function LoadedScreen({ screen }: { screen: Screen }) {
  // компонент хранится в состоянии обёрткой-функцией: саму функцию useState вызвал бы
  const [Component, setComponent] = useState(() => loadedScreen(screen))

  useEffect(() => {
    if (!Component) void loadScreen(screen).then((component) => setComponent(() => component))
  }, [Component, screen])

  return Component && <Component />
}
