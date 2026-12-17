import { lang, t } from '../../i18n'
import type { Cost } from './planner'
import { resourceIcon, RESOURCES } from '../../shared/resources'

type Props = {
  cost: Cost
  /** мелко — у дня в расписании и в шапке плана */
  small?: boolean
  /**
   * Строкой из span, а не списком: внутри кнопки (шапка полотна) список
   * недопустим — там только строчное содержимое.
   */
  inline?: boolean
}

/** Ресурсы: значок и число, в порядке верхней панели игры; нулевые не показываются. */
export function ResourceList({ cost, small, inline }: Props) {
  const List = inline ? 'span' : 'ul'
  const Item = inline ? 'span' : 'li'

  return (
    <List className={'build-res-list' + (small ? ' build-res-list--small' : '')}>
      {RESOURCES.filter((id) => cost[id]).map((id) => (
        <Item key={id} className="build-res" title={t.buildings.resources[id]}>
          <img
            className="build-res__icon"
            src={resourceIcon(id)}
            alt={t.buildings.resources[id]}
            width={24}
            height={24}
          />
          {cost[id]!.toLocaleString(lang)}
        </Item>
      ))}
    </List>
  )
}
