/**
 * Иконки справочника: новые PNG → WebP в src/assets/images/<раздел>/.
 *
 * Запуск из корня проекта — после того как запись с иконкой добавлена в данные:
 *   node scripts/icons.mjs <раздел> <папка с PNG> [размер]
 * Разделы: spells, skills, laws, artifacts, heroes, buildings, objects.
 *
 * Какие иконки нужны, знают данные: берутся все пути к .webp из src/data/<раздел>.ts
 * (поля icon и portrait). Делаются только те, которых ещё нет в проекте, — в папке
 * с PNG достаточно новых картинок. Путь сохраняется: «Might/Combat/Execution.webp»
 * делается из «<папка>/Might/Combat/Execution.png». Иконки, на которые данные больше
 * не ссылаются, удаляются — лишних файлов в репозитории не остаётся.
 *
 * WebP с потерями, качество 85, прозрачность без потерь: иконка 128×128 весит
 * 3–8 КБ вместо 20–40 КБ в PNG, на глаз разницы нет. Размер — как у соседних иконок
 * раздела (у навыков, заклинаний, артефактов и объектов 128 px): картинку крупнее или мельче
 * приводит к нему необязательный третий параметр.
 */
import { access, mkdir, readdir, readFile, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SECTIONS = ['spells', 'skills', 'laws', 'artifacts', 'heroes', 'buildings', 'objects']
const [section, sourceDir, sizeArg] = process.argv.slice(2)
const size = sizeArg ? Number(sizeArg) : null
if (!SECTIONS.includes(section) || !sourceDir || (sizeArg && !(size > 0))) {
  console.error(`Запуск: node scripts/icons.mjs <${SECTIONS.join('|')}> <папка с PNG> [размер]`)
  process.exit(1)
}

const exists = (file) =>
  access(file).then(
    () => true,
    () => false,
  )

const root = path.resolve(import.meta.dirname, '..')
const data = await readFile(path.join(root, 'src', 'data', `${section}.ts`), 'utf8')
const icons = [
  ...new Set([...data.matchAll(/"(?:icon|portrait)": "([^"]+\.webp)"/g)].map((m) => m[1])),
]
const outDir = path.join(root, 'src', 'assets', 'images', section)

// иконки, которых в проекте ещё нет: у каждой должен найтись PNG
const added = []
const notFound = []
for (const icon of icons) {
  const target = path.join(outDir, icon)
  if (await exists(target)) continue
  const source = path.join(sourceDir, icon.replace(/\.webp$/, '.png'))
  if (!(await exists(source))) {
    notFound.push(source)
    continue
  }
  await mkdir(path.dirname(target), { recursive: true })
  let image = sharp(source)
  if (size) image = image.resize(size, size, { fit: 'contain', background: '#0000' })
  const info = await image.webp({ quality: 85, alphaQuality: 100, effort: 6 }).toFile(target)
  added.push(`${icon} (${Math.round(info.size / 1024)} КБ)`)
}

// иконки, которых в данных больше нет
const wanted = new Set(icons.map((icon) => path.join(outDir, icon)))
const removed = []
for (const entry of await readdir(outDir, { recursive: true, withFileTypes: true })) {
  const file = path.join(entry.parentPath, entry.name)
  if (entry.isFile() && !wanted.has(file)) {
    await rm(file)
    removed.push(path.relative(outDir, file))
  }
}

console.log(`${section}: добавлено ${added.length}, удалено ${removed.length}`)
for (const icon of added) console.log(`  + ${icon}`)
for (const icon of removed) console.log(`  − ${icon}`)
if (notFound.length) {
  console.error(`Нет PNG для новых иконок:\n${notFound.map((file) => `  ${file}`).join('\n')}`)
  process.exit(1)
}
