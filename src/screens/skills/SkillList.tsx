import { SKILL_CATEGORIES, SKILLS } from '../../data/skills'
import type { Skill } from '../../data/types'
import { fill, t } from '../../i18n'
import { count } from '../../shared/plural'
import { accessTag, skillIcon } from '../../shared/skills/skills'
import { Tag } from '../../shared/ui/Tag'
import { WikiGroup, WikiList, WikiRow } from '../../shared/wiki/WikiList'
import { nameOf } from '../../shared/names'

type Props = {
  /** навыки под фильтром, в порядке списка */
  visible: Skill[]
  selectedId: string
  onSelect: (id: string) => void
}

/** Список навыков по категориям: иконка, название с меткой доступа и чем навык полезен. */
export function SkillList({ visible, selectedId, onSelect }: Props) {
  const total = SKILLS.length

  return (
    <WikiList
      title={t.skills.title}
      count={
        visible.length === total
          ? count(total, t.skills.count)
          : fill(t.wiki.filtered, { shown: String(visible.length), total: String(total) })
      }
    >
      {SKILL_CATEGORIES.map((category) => {
        const skills = visible.filter((skill) => skill.category === category.id)
        if (skills.length === 0) return null

        return (
          <WikiGroup key={category.id} title={category.name} count={skills.length}>
            {skills.map((skill) => {
              const tag = accessTag(skill)
              return (
                <WikiRow
                  key={skill.id}
                  className="skill-row"
                  selected={skill.id === selectedId}
                  onSelect={() => onSelect(skill.id)}
                  icon={skillIcon(skill.levels[0].icon)}
                  name={
                    <>
                      {nameOf(skill)}
                      {tag && <Tag>{tag}</Tag>}
                    </>
                  }
                  effect={skill.summary}
                />
              )
            })}
          </WikiGroup>
        )
      })}
    </WikiList>
  )
}
