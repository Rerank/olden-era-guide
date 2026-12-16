/**
 * Иконки заклинаний: путь из данных («Daylight/Healing_Water.webp») → адрес
 * картинки. Файлы лежат в src/assets/images/spells по школам; что у каждого
 * заклинания иконка есть, проверяет src/data/reference.test.ts.
 *
 * ?no-inline — как у иконок существ (shared/creatures/creatureIcons.ts):
 * мелкие файлы Vite иначе вшил бы в JS строками base64.
 */
const files = import.meta.glob<string>('../../assets/images/spells/*/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

const PREFIX = '../../assets/images/spells/'

/** Адрес иконки заклинания по пути из данных. */
export const spellIcon = (icon: string): string => files[PREFIX + icon]
