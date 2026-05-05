import { useLiveQuery } from 'dexie-react-hooks'
import { db, getOrCreateProgress } from '../db'
import { useEffect } from 'react'

export function useProgress(studentId) {
  // Ensure a progress row always exists
  useEffect(() => {
    if (studentId) getOrCreateProgress(studentId)
  }, [studentId])

  return useLiveQuery(
    () => studentId ? db.progress.where('studentId').equals(studentId).first() : null,
    [studentId]
  )
}

export function useAllProgress() {
  return useLiveQuery(() => db.progress.toArray(), [], [])
}
