import { describe, expect, test } from 'vitest'
import { ARTIFACTS } from '../data/artifacts'
import { HEROES } from '../data/heroes'
import { LAWS } from '../data/laws'
import { OBJECTS } from '../data/objects'
import { SKILLS } from '../data/skills'
import { SPELLS } from '../data/spells'
import { artifactIcon } from './artifacts/artifacts'
import { heroIcon } from './heroes/heroes'
import { lawIcon } from './laws/lawIcons'
import { objectIcon } from './objects/objects'
import { skillIcon } from './skills/skills'
import { spellIcon } from './spells/spellIcons'

/**
 * Иконки справочника подключает import.meta.glob по шаблону пути. Что файлы
 * лежат на диске, проверяет src/data/reference.test.ts; здесь — что шаблон
 * их видит: файл в папке глубже шаблона (свитки «Item/Magic_Scroll/…»)
 * на диске есть, а в приложении без иконки.
 */
describe('иконки справочника подключены', () => {
  test('заклинания', () => {
    for (const spell of SPELLS) expect(spellIcon(spell.icon), spell.icon).toBeTruthy()
  })

  test('навыки: уровни и поднавыки', () => {
    for (const skill of SKILLS) {
      for (const level of skill.levels) expect(skillIcon(level.icon), level.icon).toBeTruthy()
      for (const sub of skill.subskills) expect(skillIcon(sub.icon), sub.icon).toBeTruthy()
    }
  })

  test('артефакты', () => {
    for (const artifact of ARTIFACTS) {
      expect(artifactIcon(artifact.icon), artifact.icon).toBeTruthy()
    }
  })

  test('герои: портреты и значки специализаций', () => {
    for (const hero of HEROES) {
      expect(heroIcon(hero.portrait), hero.portrait).toBeTruthy()
      expect(heroIcon(hero.spec.icon), hero.spec.icon).toBeTruthy()
    }
  })

  test('законы', () => {
    for (const law of LAWS) expect(lawIcon(law.icon), law.icon).toBeTruthy()
  })

  test('объекты карты', () => {
    for (const object of OBJECTS) expect(objectIcon(object.icon), object.icon).toBeTruthy()
  })
})
