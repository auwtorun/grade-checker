import { useMemo } from 'react'
import { getSoalType } from '../lib/utils'

/**
 * Props:
 *  correct      – number[]  (locked green)
 *  wrong        – number[]  (red, editable outside range)
 *  rangeNums    – number[]  (currently active range — blue / togglable)
 *  markedWrong  – number[]  (subset of rangeNums user toggled wrong)
 *  onToggle     – (n) => void
 *  readOnly     – bool
 *  compact      – bool
 */
export default function SoalGrid({
  correct    = [],
  wrong      = [],
  rangeNums  = [],
  markedWrong = [],
  onToggle,
  readOnly   = false,
  compact    = false,
}) {
  const correctSet = useMemo(() => new Set(correct),    [correct])
  const rangeSet   = useMemo(() => new Set(rangeNums),  [rangeNums])
  const markedSet  = useMemo(() => new Set(markedWrong),[markedWrong])
  const wrongSet   = useMemo(() => new Set(wrong),      [wrong])

  function getCellClass(n) {
    if (correctSet.has(n))           return 'soal-cell soal-cell-correct'
    if (rangeSet.has(n)) {
      return markedSet.has(n)
        ? 'soal-cell soal-cell-in-range-wrong'
        : 'soal-cell soal-cell-in-range'
    }
    if (wrongSet.has(n))             return 'soal-cell soal-cell-wrong'
    return 'soal-cell soal-cell-pending'
  }

  const cellSize = compact ? { width: 30, height: 30, fontSize: 10 } : {}

  return (
    <div
      className="grid gap-1.5"
      style={{ gridTemplateColumns: 'repeat(10, 1fr)' }}
    >
      {Array.from({ length: 100 }, (_, i) => i + 1).map(n => {
        const isLocked = correctSet.has(n)
        const isInRange = rangeSet.has(n)
        const clickable = !readOnly && !isLocked && (isInRange)

        return (
          <div
            key={n}
            className={getCellClass(n)}
            style={cellSize}
            title={`Soal ${n} (${getSoalType(n)})`}
            onClick={() => clickable && onToggle?.(n)}
          >
            {n}
          </div>
        )
      })}
    </div>
  )
}
