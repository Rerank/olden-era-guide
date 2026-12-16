import type { ReactNode } from 'react'
import './tag.css'

/** Метка в рамке мелкими прописными: «скоро», «поход», «набор». */
export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>
}
