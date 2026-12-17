// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { Link } from './Link'

// загрузку кода экранов подменяем: проверяем, что ссылка её зовёт, а не сам импорт
const preloadScreen = vi.hoisted(() => vi.fn())
vi.mock('./screenComponents', () => ({ preloadScreen }))

afterEach(() => {
  cleanup()
  preloadScreen.mockClear()
})

describe('ссылка на экран', () => {
  test('при наведении и при фокусе начинает грузить код экрана заранее', () => {
    render(<Link to="army">Армии</Link>)
    const link = screen.getByRole('link', { name: 'Армии' })

    fireEvent.pointerEnter(link)
    expect(preloadScreen).toHaveBeenCalledWith('army')

    fireEvent.focus(link)
    expect(preloadScreen).toHaveBeenCalledTimes(2)
  })

  test('свои обработчики наведения и фокуса у ссылки не теряются', () => {
    const onPointerEnter = vi.fn()
    const onFocus = vi.fn()
    render(
      <Link to="rating" onPointerEnter={onPointerEnter} onFocus={onFocus}>
        Рейтинг
      </Link>,
    )
    const link = screen.getByRole('link', { name: 'Рейтинг' })

    fireEvent.pointerEnter(link)
    fireEvent.focus(link)

    expect(onPointerEnter).toHaveBeenCalledOnce()
    expect(onFocus).toHaveBeenCalledOnce()
    expect(preloadScreen).toHaveBeenCalledTimes(2)
  })
})
