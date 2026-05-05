import Dexie from 'dexie'

export const db = new Dexie('SoalTrackerDB')

db.version(1).stores({
  students: '++id, name, kelas',
  progress: '++id, studentId',
  logs:     '++id, studentId, week, createdAt',
  notes:    '++id, studentId, week, createdAt',
})

// ── helpers ──────────────────────────────────────────────────────────────

export async function addStudent(name, kelas) {
  const id = await db.students.add({ name: name.trim(), kelas })
  await db.progress.add({ studentId: id, correct: [], wrong: [] })
  return id
}

export async function deleteStudent(id) {
  await db.students.delete(id)
  await db.progress.where('studentId').equals(id).delete()
  await db.logs.where('studentId').equals(id).delete()
  await db.notes.where('studentId').equals(id).delete()
}

export async function getOrCreateProgress(studentId) {
  let p = await db.progress.where('studentId').equals(studentId).first()
  if (!p) {
    const pid = await db.progress.add({ studentId, correct: [], wrong: [] })
    p = { id: pid, studentId, correct: [], wrong: [] }
  }
  return p
}

/**
 * Apply a weekly input:
 * - rangeNums: all soal numbers in the range (already filtered: exclude previously-correct)
 * - markedWrong: subset of rangeNums the teacher marked wrong
 */
export async function applyWeeklyInput({ studentId, rangeStart, rangeEnd, rangeNums, markedWrong, noteText }) {
  const p = await getOrCreateProgress(studentId)

  const markedSet  = new Set(markedWrong)
  const newCorrect = rangeNums.filter(n => !markedSet.has(n))
  const nowWrong   = rangeNums.filter(n =>  markedSet.has(n))

  let correct = [...p.correct]
  let wrong   = [...p.wrong]

  for (const n of newCorrect) {
    if (!correct.includes(n)) correct.push(n)
    wrong = wrong.filter(x => x !== n)
  }
  for (const n of nowWrong) {
    correct = correct.filter(x => x !== n)
    if (!wrong.includes(n)) wrong.push(n)
  }

  await db.progress.update(p.id, { correct, wrong })

  const existingCount = await db.logs.where('studentId').equals(studentId).count()
  const week = existingCount + 1

  await db.logs.add({
    studentId,
    week,
    rangeStart,
    rangeEnd,
    rangeNums,
    correctNums: newCorrect,
    wrongNums:   nowWrong,
    createdAt:   new Date().toISOString(),
  })

  if (noteText?.trim()) {
    await db.notes.add({
      studentId,
      week,
      text: noteText.trim(),
      createdAt: new Date().toISOString(),
    })
  }

  return week
}
