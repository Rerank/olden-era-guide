import type { Amount, ResourceId } from '../../data/types'
import { t } from '../../i18n'
import { amountText, resourceIcon, RESOURCES } from './resources'
import './resource-list.css'

type Props = {
  resources: Partial<Record<ResourceId, Amount>>
  /** мелко — у дня в расписании и в шапке плана */
  small?: boolean
  /**
   * Строкой из span, а не списком: внутри кнопки (шапка полотна) список
   * недопустим — там только строчное содержимое.
   */
  inline?: boolean
}

/**
 * Ресурсы: значок и число, в порядке верхней панели игры; нулевые не показываются.
 * Цены и итоги планировщика построек, награды и цены объектов карты.
 */
export function ResourceList({ resources, small, inline }: Props) {
  const List = inline ? 'span' : 'ul'
  const Item = inline ? 'span' : 'li'

  return (
    <List className={'res-list' + (small ? ' res-list--small' : '')}>
      {RESOURCES.filter((id) => resources[id]).map((id) => (
        <Item key={id} className="res-list__item" title={t.resources[id]}>
          <img
            className="res-list__icon"
            src={resourceIcon(id)}
            alt={t.resources[id]}
            width={24}
            height={24}
          />
          {amountText(resources[id]!)}
        </Item>
      ))}
    </List>
  )
}
