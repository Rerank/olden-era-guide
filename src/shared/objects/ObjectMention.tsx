import type { MapObject } from '../../data/types'
import { nameOf } from '../names'
import { RichText } from '../wiki/RichText'
import { WikiMention } from '../wiki/WikiMention'
import { objectIcon, objectTags } from './objects'

/**
 * Упоминание объекта карты — ссылка на него в разделе «Объекты» с мини-карточкой:
 * картинка, группа и как часто его можно посетить, описание. Без значка в тексте:
 * в карточке существа картинка объекта стоит отдельно.
 */
export function ObjectMention({ object }: { object: MapObject }) {
  return (
    <WikiMention
      to="objects"
      id={object.id}
      className="wiki-mention--bare"
      preview={
        <>
          <div className="wiki-preview__head wiki-preview__head--plain">
            <img
              className="wiki-preview__icon wiki-preview__icon--square"
              src={objectIcon(object.icon)}
              alt=""
            />
            <div>
              <p className="wiki-preview__name">{nameOf(object)}</p>
              <p className="wiki-preview__meta">{objectTags(object).join(' · ')}</p>
            </div>
          </div>
          <p className="wiki-preview__text">
            <RichText text={object.text} />
          </p>
        </>
      }
    >
      {nameOf(object)}
    </WikiMention>
  )
}
