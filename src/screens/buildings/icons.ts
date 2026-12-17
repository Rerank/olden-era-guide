/**
 * Иконки построек — по имени файла из данных: «H_build_bank.webp» лежит
 * в src/assets/images/buildings/. Значки ресурсов — в shared/resources.ts.
 * ?no-inline — как у существ: иначе Vite вшил бы мелкие картинки в JS
 * строками base64.
 */
const files = import.meta.glob<string>('../../assets/images/buildings/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const buildingIcon = (file: string) => files[`../../assets/images/buildings/${file}`]
