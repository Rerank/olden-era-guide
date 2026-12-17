/**
 * Иконки справочника: PNG из папки игровых иконок → WebP в src/assets/images/<раздел>/.
 *
 * Запуск из корня проекта (после генератора раздела):
 *   node scripts/import/icons.mjs <раздел> <папка с PNG>
 * Разделы: spells, skills, laws, artifacts, heroes, buildings.
 *
 * Какие иконки нужны, знают данные: берутся все пути к .webp из src/data/<раздел>.ts
 * (поля icon и portrait). Путь сохраняется: «Daylight/Healing_Water.webp» делается
 * из «Daylight/Healing_Water.png». Иконки, на которые данные больше не ссылаются,
 * удаляются — лишних файлов в репозитории не остаётся.
 *
 * WebP с потерями, качество 85, прозрачность без потерь: иконка 128×128 весит
 * 3–8 КБ вместо 20–40 КБ в PNG, на глаз разницы нет. Размер не меняется —
 * исходники 96–128 px, а в справочнике иконки показываются до 72 px, то есть
 * и на экранах с двойной плотностью картинки хватает.
 */
import { mkdir, readdir, readFile, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SECTIONS = ['spells', 'skills', 'laws', 'artifacts', 'heroes', 'buildings']
const [section, sourceDir] = process.argv.slice(2)
if (!SECTIONS.includes(section) || !sourceDir) {
  console.error(`Запуск: node scripts/import/icons.mjs <${SECTIONS.join('|')}> <папка с PNG>`)
  process.exit(1)
}

const root = path.resolve(import.meta.dirname, '..', '..')
const data = await readFile(path.join(root, 'src', 'data', `${section}.ts`), 'utf8')
const icons = [
  ...new Set([...data.matchAll(/"(?:icon|portrait)": "([^"]+\.webp)"/g)].map((m) => m[1])),
]
const outDir = path.join(root, 'src', 'assets', 'images', section)

let bytes = 0
for (const icon of icons) {
  const source = path.join(sourceDir, icon.replace(/\.webp$/, '.png'))
  const target = path.join(outDir, icon)
  await mkdir(path.dirname(target), { recursive: true })
  const info = await sharp(source)
    .webp({ quality: 85, alphaQuality: 100, effort: 6 })
    .toFile(target)
  bytes += info.size
}

// иконки, которых в данных больше нет
const wanted = new Set(icons.map((icon) => path.join(outDir, icon)))
let removed = 0
for (const entry of await readdir(outDir, { recursive: true, withFileTypes: true })) {
  const file = path.join(entry.parentPath, entry.name)
  if (entry.isFile() && !wanted.has(file)) {
    await rm(file)
    removed++
  }
}

console.log(
  `${section}: иконок ${icons.length}, ${Math.round(bytes / 1024)} КБ` +
    (removed ? `, удалено лишних: ${removed}` : ''),
)
