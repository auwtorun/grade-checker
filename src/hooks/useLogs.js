import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

export function useLogs(studentId) {
  return useLiveQuery(
    () => studentId
      ? db.logs.where('studentId').equals(studentId).reverse().sortBy('createdAt')
      : [],
    [studentId],
    []
  )
}

export function useNotes(studentId) {
  return useLiveQuery(
    () => studentId
      ? db.notes.where('studentId').equals(studentId).reverse().sortBy('createdAt')
      : [],
    [studentId],
    []
  )
}
