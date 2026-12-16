import { useState } from 'react'
import { useQueryParam, useScreen } from '../../app/router'
import { SKILL_CATEGORIES, SKILLS } from '../../data/skills'
import type { SkillCategoryId } from '../../data/types'
import { t } from '../../i18n'
import { ORDERED_SKILLS, skillById } from '../../shared/skills/skills'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { useWikiSelection } from '../../shared/wiki/useWikiSelection'
import { WikiLayout } from '../../shared/wiki/WikiLayout'
import { SkillCard } from './SkillCard'
import { SkillList } from './SkillList'
import './skills.css'

/**
 * Раздел «Навыки»: фильтр по категории, список по категориям и карточка
 * выбранного навыка — уровни и поднавыки деревом.
 *
 * Поднавык открывают ссылкой на его навык с подсветкой:
 * `skills/?id=offense&sub=archery`. Класс и фракция героя в фильтры
 * не вынесены: они отсекают лишь несколько навыков, а кому доступен
 * навык, и так видно по метке в строке.
 */
export function SkillsScreen() {
  const [category, setCategory] = useState<SkillCategoryId | null>(null)

  const visible = ORDERED_SKILLS.filter((skill) => category === null || skill.category === category)
  const selection = useWikiSelection({ screen: 'skills', items: SKILLS, visible })
  const skill = skillById(selection.selectedId)

  // подсвеченный поднавык — только свой и только пока адрес — этого раздела
  const sub = useQueryParam('sub')
  const current = useScreen() === 'skills'
  const highlight = current && skill.subskills.some((item) => item.id === sub) ? sub! : null

  return (
    <WikiLayout
      cardOpen={selection.cardOpen}
      filters={
        <FilterRow id="skills-category-label" label={t.skills.category}>
          <Chip pressed={category === null} onClick={() => setCategory(null)}>
            {t.all}
          </Chip>
          {SKILL_CATEGORIES.map((item) => (
            <Chip key={item.id} pressed={category === item.id} onClick={() => setCategory(item.id)}>
              {item.name}
            </Chip>
          ))}
        </FilterRow>
      }
      list={
        <SkillList
          visible={visible}
          selectedId={selection.selectedId}
          onSelect={selection.select}
        />
      }
      card={
        <SkillCard
          skill={skill}
          highlight={highlight}
          index={visible.indexOf(skill)}
          total={visible.length}
          onStep={selection.step}
          onClose={selection.close}
        />
      }
    />
  )
}
