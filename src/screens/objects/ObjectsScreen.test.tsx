// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { OBJECTS } from '../../data/objects'
import { t } from '../../i18n'
import { creatureById, detailsOf } from '../../shared/creatures/creatures'
import { chanceText, isGuarded } from '../../shared/objects/objects'
import { ObjectCard } from './ObjectCard'
import { ObjectsScreen } from './ObjectsScreen'

/**
 * Дымовой тест раздела «Объекты»: таблица охраны и наград, фильтры, карточка
 * жилища по адресу и карточка каждого объекта. Записи берутся из данных.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}objects/`))
afterEach(cleanup)

const open = (id: string) => {
  history.replaceState(null, '', `${BASE}objects/?id=${id}`)
  render(<ObjectsScreen />)
}
const noop = () => {}
const cardName = () => screen.getByRole('heading', { level: 1 }).textContent
const listMeta = () => document.querySelector('.wiki-list__meta')!.textContent
/** Поиск внутри карточки: по ролям он обходит всю страницу, а в списке больше ста строк — это секунды. */
const card = () => document.querySelector<HTMLElement>('.wiki-card')!
const inCard = () => within(card())
const filter = (name: string) => screen.getByRole('group', { name })

describe('раздел «Объекты»', () => {
  test('первой стоит группа «За победу», открыт её первый объект', () => {
    render(<ObjectsScreen />)

    expect(cardName()).toBe(OBJECTS[0].ru)
    expect(screen.getAllByRole('heading', { level: 3 })[0].textContent).toContain(
      t.objects.groups.battle.title,
    )
  })

  test('охрана — отряды в порядке данных, у каждого варианта свой шанс', () => {
    // вариант, где порядок важен: разные отряды
    const object = OBJECTS.find(({ variants }) =>
      variants?.some(({ guard }) => new Set(guard?.map(String)).size > 2),
    )!
    open(object.id)

    const rows = [...document.querySelectorAll<HTMLElement>('.object-variants__row')]
    expect(rows).toHaveLength(object.variants!.length)
    object.variants!.forEach((variant, i) => {
      const guard = rows[i].querySelector<HTMLElement>('.object-guard')!
      expect(
        within(guard)
          .getAllByRole('link')
          .map((link) => link.getAttribute('aria-label')),
      ).toEqual(variant.guard!.map(([id, amount]) => `${creatureById(id).name.ru}, ${amount}`))
      expect(rows[i].textContent).toContain(chanceText(variant, object.variants!))
    })
    expect(screen.getByText(t.objects.guardOrder)).toBeTruthy()
  })

  test('подсказка отряда — шесть характеристик, с инициативой и скоростью', async () => {
    const user = userEvent.setup()
    const object = OBJECTS.find(({ variants }) => variants?.[0].guard)!
    const creature = creatureById(object.variants![0].guard![0][0])
    const { initiative, speed } = detailsOf(creature)
    open(object.id)

    await user.hover(inCard().getAllByRole('link', { name: new RegExp(creature.name.ru) })[0])
    const stats = document.querySelector('.wiki-preview__text')!.textContent!.replace(/\s/g, ' ')
    expect(stats.split(' · ')).toHaveLength(6)
    expect(stats).toContain(`Инициатива ${initiative} · Скорость ${speed}`)
  })

  test('«Расстановка» раскрывает поле боя своего варианта, у соседнего объекта поля закрыты', async () => {
    const user = userEvent.setup()
    // охрана у вариантов разная и у соседа тоже — кнопки есть у обоих
    const hasButtons = ({ arena, variants = [] }: (typeof OBJECTS)[number]) =>
      Boolean(arena) && new Set(variants.map(({ guard }) => String(guard))).size > 1
    const object = OBJECTS.find((one, i) => hasButtons(one) && hasButtons(OBJECTS[i + 1]))!
    const { guard } = object.variants![1]
    open(object.id)
    const buttons = () => inCard().getAllByRole('button', { name: t.objects.placement })
    const fields = () => inCard().queryAllByRole('list', { name: t.objects.placement })

    expect(buttons()).toHaveLength(object.variants!.length)
    expect(fields()).toHaveLength(0)

    await user.click(buttons()[1])
    expect(buttons().map((button) => button.getAttribute('aria-expanded'))[1]).toBe('true')
    expect(fields()).toHaveLength(1)
    expect(
      within(fields()[0])
        .getAllByRole('link')
        .map((link) => link.getAttribute('aria-label')),
    ).toEqual(guard!.map(([id, amount]) => `${creatureById(id).name.ru}, ${amount}`))
    // «Тактика» в подписи — ссылка на навык
    expect(inCard().getByRole('link', { name: /Тактика/ })).toBeTruthy()

    await user.click(inCard().getByRole('button', { name: t.objects.next }))
    expect(inCard().getByRole('heading', { level: 1 }).textContent).toBe(
      OBJECTS[OBJECTS.indexOf(object) + 1].ru,
    )
    expect(fields()).toHaveLength(0)
  })

  test('охрана у всех вариантов одна — кнопка «Расстановка» тоже одна, поле закрыто', async () => {
    const user = userEvent.setup()
    const object = OBJECTS.find(
      ({ arena, variants = [] }) =>
        arena && new Set(variants.map(({ guard }) => String(guard))).size === 1,
    )!
    open(object.id)
    const field = () => inCard().queryByRole('list', { name: t.objects.placement })

    expect(field()).toBeNull()
    await user.click(inCard().getByRole('button', { name: t.objects.placement }))
    expect(within(field()!).getAllByRole('link')).toHaveLength(object.variants![0].guard!.length)
  })

  test('фильтры «Группа» и «Охрана» складываются, сброс возвращает весь список', async () => {
    const user = userEvent.setup()
    render(<ObjectsScreen />)
    const dwellings = OBJECTS.filter((object) => object.group === 'dwelling')

    await user.click(
      within(filter(t.objects.group)).getByRole('button', {
        name: t.objects.groups.dwelling.name,
      }),
    )
    expect(listMeta()).toBe(`${dwellings.length} из ${OBJECTS.length}`)

    await user.click(
      within(filter(t.objects.guard)).getByRole('button', { name: t.objects.guards.yes }),
    )
    expect(listMeta()).toBe(`${dwellings.filter(isGuarded).length} из ${OBJECTS.length}`)

    // у шахт и хранилищ охраны нет — список пуст
    await user.click(
      within(filter(t.objects.group)).getByRole('button', { name: t.objects.groups.income.name }),
    )
    await user.click(screen.getByRole('button', { name: t.wiki.resetFilters }))
    expect(listMeta()).toContain(String(OBJECTS.length))
  })

  test('жилище по адресу: кого нанимает — ссылкой, прирост и охрана', () => {
    const object = OBJECTS.find(
      ({ dwelling }) => dwelling && dwelling.growth > 0 && dwelling.guard.length > 0,
    )!
    const { creature, weekly, growth } = object.dwelling!
    open(object.id)

    expect(cardName()).toBe(object.ru)
    expect(inCard().getByRole('link', { name: creatureById(creature).name.ru })).toBeTruthy()
    expect(inCard().getByText(String(weekly))).toBeTruthy()
    expect(inCard().getByText(`+${growth}`)).toBeTruthy()
    expect(inCard().getByRole('heading', { name: t.objects.guard })).toBeTruthy()
  })

  test('карточка каждого объекта рисуется без пустых значений и пометок подсветки', () => {
    // без списка рядом: он один и тот же, а рисовать его пришлось бы для каждого объекта
    for (const object of OBJECTS) {
      render(<ObjectCard object={object} index={0} total={1} onStep={noop} onClose={noop} />)
      expect(card().textContent, object.id).not.toMatch(/undefined|NaN|\[object|\{(good|bad):/)
      cleanup()
    }
  })
})
