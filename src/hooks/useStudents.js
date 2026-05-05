import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

export function useStudents() {
  return useLiveQuery(() => db.students.orderBy('name').toArray(), [], [])
}

export function useStudent(id) {
  return useLiveQuery(() => id ? db.students.get(id) : null, [id])
}
