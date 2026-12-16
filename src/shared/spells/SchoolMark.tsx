import type { SchoolId } from '../../data/types'
import './school-mark.css'

/** Ромб школы магии — метка цветом школы рядом с названием, а не заливка. */
export function SchoolMark({ school }: { school: SchoolId }) {
  return <span className={`school-mark school-mark--${school}`} aria-hidden="true" />
}
