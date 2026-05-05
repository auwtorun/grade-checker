export const CLASSES = ['4A','4B','4C','4D','5A','5B','5C','5D']
export const TOTAL_SOAL = 100
export const PERKALIAN_MAX = 70

export function getSoalType(n) {
  return n <= PERKALIAN_MAX ? '×' : '÷'
}

export function getRangeNums(start, end, correctSet) {
  if (!start || !end || start > end || start < 1 || end > 100) return []
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
    .filter(n => !correctSet.has(n))
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day:   'numeric',
    month: 'short',
    year:  'numeric',
  })
}

export function classifyFilter(kelas, filter) {
  if (filter === 'all') return true
  if (filter === '4') return kelas.startsWith('4')
  if (filter === '5') return kelas.startsWith('5')
  return kelas === filter
}
