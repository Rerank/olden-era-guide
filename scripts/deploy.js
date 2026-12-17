/**
 * Публикация сайта на GitHub Pages: содержимое dist → ветка gh-pages.
 * Запускается командой npm run deploy — после predeploy (проверки и сборка).
 *
 * Раньше это делал пакет gh-pages, но старые файлы он удаляет одной командой
 * git rm, перечисляя каждый путь отдельным аргументом. Когда в справочнике
 * стало больше тысячи файлов (иконки), строка вышла за предел Windows
 * в 32 767 символов — spawn ENAMETOOLONG. Здесь старые файлы удаляет сам
 * Node, а git получает только короткие команды.
 *
 * Шаги:
 * 1. git fetch — свежая версия опубликованного сайта из ветки gh-pages;
 * 2. git worktree add — ветка выкладывается во временную папку; клонировать
 *    репозиторий не нужно, git берёт объекты из основного;
 * 3. индекс git очищается (git rm --cached -r . — один аргумент), из папки
 *    удаляется всё, кроме служебного .git, туда копируется dist и пустой
 *    .nojekyll (иначе Jekyll на Pages выбросит файлы на «_»);
 * 4. git add -A заново вносит все файлы сайта под их точными именами;
 *    отличий от опубликованного нет — публиковать нечего;
 * 5. коммит «Сайт из main <коммит>» и пуш в gh-pages;
 * 6. временная папка убирается в любом случае, даже после ошибки.
 *
 * npm run deploy -- --dry-run — всё то же, но без коммита и пуша: только
 * показать, какие файлы на сайте изменятся.
 */
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const BRANCH = 'gh-pages'
const REMOTE = 'origin'
const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = join(ROOT, 'dist')
const dryRun = process.argv.includes('--dry-run')

/**
 * git с аргументами массивом — без оболочки, её кавычек и предела длины
 * строки. core.autocrlf=false: файлы сборки уходят как есть, без перевода
 * строк и без сотни предупреждений «LF will be replaced by CRLF».
 * quiet — вывод вернуть строкой; иначе он идёт прямо в консоль (fetch и push
 * показывают ход и ошибки доступа).
 */
function git(args, { cwd = ROOT, quiet = true } = {}) {
  const output = execFileSync('git', ['-c', 'core.autocrlf=false', ...args], {
    cwd,
    encoding: 'utf8',
    stdio: quiet ? ['ignore', 'pipe', 'inherit'] : 'inherit',
  })
  return output?.trim() ?? ''
}

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('\nПубликация отменена: в dist нет сборки. Запускай через npm run deploy.\n')
  process.exit(1)
}

const commit = git(['rev-parse', '--short', 'HEAD'])
const tmp = mkdtempSync(join(tmpdir(), 'olden-era-deploy-'))
const site = join(tmp, 'site')

try {
  git(['fetch', REMOTE, `+refs/heads/${BRANCH}:refs/remotes/${REMOTE}/${BRANCH}`], { quiet: false })
  git(['worktree', 'add', '--detach', site, `${REMOTE}/${BRANCH}`])

  // Индекс — заново, а не только файлы на диске. На Windows git не различает
  // регистр имён (core.ignorecase): файл, переименованный только регистром
  // (Panel-….css → panel-….css — содержимое и хеш те же), он счёл бы
  // неизменным и оставил старое имя, а GitHub Pages регистр различает —
  // сайт получил бы 404. После очистки индекса git add внесёт точные имена.
  git(['rm', '-r', '-q', '--cached', '--', '.'], { cwd: site })
  for (const name of readdirSync(site)) {
    if (name !== '.git') rmSync(join(site, name), { recursive: true, force: true })
  }
  cpSync(DIST, site, { recursive: true })
  writeFileSync(join(site, '.nojekyll'), '')
  git(['add', '-A'], { cwd: site })

  const stat = git(['diff', '--cached', '--shortstat'], { cwd: site })
  if (!stat) {
    console.log('\nНа сайте уже эта сборка — публиковать нечего.\n')
  } else if (dryRun) {
    const files = git(['-c', 'core.quotepath=false', 'diff', '--cached', '--name-status'], {
      cwd: site,
    }).split('\n')
    console.log(`\nПробный запуск, ничего не опубликовано. Изменилось бы: ${stat}`)
    console.log(files.slice(0, 20).join('\n') + (files.length > 20 ? '\n…' : '') + '\n')
  } else {
    git(['commit', '-q', '-m', `Сайт из main ${commit}`], { cwd: site })
    git(['push', REMOTE, `HEAD:refs/heads/${BRANCH}`], { cwd: site, quiet: false })
    console.log(`\nОпубликовано (${stat}). Сайт обновится через минуту-две.\n`)
  }
} finally {
  // временная папка — вместе с записью о ней в репозитории
  try {
    git(['worktree', 'remove', '--force', site])
  } catch {
    git(['worktree', 'prune'])
  }
  rmSync(tmp, { recursive: true, force: true })
}
