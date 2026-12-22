import { Fragment, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { findTemplate } from '../../data/creatures'
import { fill, lang, t } from '../../i18n'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { Button } from '../../shared/ui/Button'
import { buildingOf, type BuildingStatus, type Town } from './planner'
import { nameOf } from '../../shared/names'
import { MarkedText } from '../../shared/wiki/MarkedText'
import { ResourceList } from '../../shared/resources/ResourceList'

type InfoProps = {
  town: Town
  id: string
  /** id заголовка — для aria-labelledby окна */
  nameId?: string
}

/**
 * Описание постройки — как всплывающая карточка в игре: что даёт, кого
 * нанимает (портреты — на случай, если существо не помнят по имени; имена
 * есть в тексте), улучшения на выбор, цена и нужные здания (уже
 * построенные — зелёным, нет — красным). Одно на подсказку и окно «i».
 */
export function BuildingInfo({ town, id, nameId }: InfoProps) {
  const building = buildingOf(town.faction, id)
  const built = new Set(town.built)
  const text = t.buildings

  return (
    <>
      <p className="build-info__name" id={nameId}>
        {nameOf(building)}
      </p>
      <p className="build-info__text">
        <MarkedText text={building.text} />
      </p>
      {building.hires && (
        <p className="build-info__units">
          {building.hires.map((unit) => {
            const name = findTemplate(unit)!.name[lang]
            return (
              <img
                key={unit}
                className="build-info__unit"
                src={creatureIcon(unit)}
                alt={name}
                title={name}
                width={28}
                height={28}
              />
            )
          })}
        </p>
      )}
      {building.weekly && (
        <p className="build-info__text">{fill(text.weekly, { n: String(building.weekly) })}</p>
      )}
      {building.upgrades && (
        <>
          <span className="build-info__label">{text.upgrades}</span>
          <ul className="build-info__upgrades">
            {building.upgrades.map((upgrade) => (
              <li key={upgrade}>{upgrade}</li>
            ))}
          </ul>
        </>
      )}
      <span className="build-info__label">{text.cost}</span>
      {building.startBuilt ? (
        <p className="build-info__note">{text.startBuilt}</p>
      ) : (
        <ResourceList resources={building.cost} />
      )}
      {building.requires.length > 0 && (
        <>
          <span className="build-info__label">{text.requires}</span>
          <p>
            {building.requires.map((r, i) => (
              <Fragment key={r}>
                {i > 0 && ', '}
                <span className={built.has(r) ? 'build-info__done' : 'build-info__todo'}>
                  {nameOf(buildingOf(town.faction, r))}
                </span>
              </Fragment>
            ))}
          </p>
        </>
      )}
    </>
  )
}

/**
 * Подсказка при наведении: справа от клетки, а если там тесно — слева,
 * и не дальше краёв окна. Висит в конце страницы поверх всего, как
 * мини-карточка упоминаний в справочнике; только для глаз — скринридер
 * прочтёт название в самой клетке, а описание — в окне «i».
 */
export function BuildingTip({ anchor, children }: { anchor: DOMRect; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  // размер известен только после отрисовки — место считаем до того, как кадр покажут
  useLayoutEffect(() => {
    const tip = ref.current
    if (!tip) return
    const width = tip.offsetWidth
    const height = tip.offsetHeight
    const right = anchor.right + 10
    const left = right + width < innerWidth - 8 ? right : Math.max(8, anchor.left - width - 10)
    const top = Math.max(8, Math.min(anchor.top, innerHeight - height - 8))
    tip.style.left = `${left + scrollX}px`
    tip.style.top = `${top + scrollY}px`
  }, [anchor])

  return createPortal(
    <div ref={ref} className="build-tip" aria-hidden="true">
      {children}
    </div>,
    document.body,
  )
}

type DialogProps = {
  town: Town
  id: string
  status: BuildingStatus
  onClose: () => void
  onPlan: () => void
  onBuilt: () => void
}

/**
 * Окно «i» — описание там, где нет наведения: на телефоне и планшете.
 * Поверх затемнённой страницы, по центру; внизу — те же действия, что
 * у клетки: прочитал — и тут же решил. После действия окно закрывается,
 * сетка за ним уже в новом состоянии. Закрыть — крестиком, щелчком по
 * затемнению или Esc (это умеет сам <dialog>).
 */
export function InfoDialog({ town, id, status, onClose, onPlan, onBuilt }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const actions = t.buildings.actions

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal?.()
  }, [])

  // onClose — и сразу, а не только по событию close: окно, открытое не через
  // showModal (его нет в старых браузерах и в тестовом DOM), события не пришлёт
  const close = () => {
    ref.current?.close()
    onClose()
  }
  const plan = {
    target: actions.remove,
    required: actions.promote,
    none: actions.add,
    built: null,
  }[status]

  return (
    <dialog
      ref={ref}
      className="build-dialog"
      aria-labelledby="build-dialog-name"
      onClose={onClose}
      // щелчок по затемнению приходит самому dialog: содержимое занимает его целиком
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <button type="button" className="build-dialog__close" aria-label={t.close} onClick={close}>
        ×
      </button>
      <div className="build-dialog__body">
        <BuildingInfo town={town} id={id} nameId="build-dialog-name" />
      </div>
      <div className="build-dialog__actions">
        {plan && (
          <Button
            variant="small"
            onClick={() => {
              onPlan()
              close()
            }}
          >
            {plan}
          </Button>
        )}
        <Button
          variant="small"
          quiet
          onClick={() => {
            onBuilt()
            close()
          }}
        >
          {status === 'built' ? actions.unmarkBuilt : actions.markBuilt}
        </Button>
      </div>
    </dialog>
  )
}
