import { useLayoutEffect, useRef, useState } from 'react'
import { revealInCard } from '../../shared/wiki/revealInCard'

/**
 * Поле боя под кнопкой «Расстановка»: раскрыто ли оно. blockRef — блок, где стоят
 * и охрана, и поле: раскрытое поле может оказаться за краем карточки, и она
 * прокручивается так, чтобы блок был виден целиком.
 */
export function usePlacementToggle() {
  const [open, setOpen] = useState(false)
  const blockRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (open) revealInCard(blockRef.current!, 'nearest')
  }, [open])

  return { open, toggle: () => setOpen(!open), blockRef }
}
