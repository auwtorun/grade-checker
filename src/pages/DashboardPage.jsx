import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStudents } from '../hooks/useStudents'
import { useAllProgress } from '../hooks/useProgress'
import { deleteStudent } from '../db'
import { CLASSES, classifyFilter } from '../lib/utils'
import StudentCard from '../components/StudentCard'
import ConfirmModal from '../components/ConfirmModal'

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: '4',   label: 'Kelas 4' },
  { key: '5',   label: 'Kelas 5' },
  ...CLASSES.map(c => ({ key: c, label: c })),
]

export default function DashboardPage({ onInputStudent }) {
  const navigate    = useNavigate()
  const students    = useStudents()
  const allProgress = useAllProgress()

  const [filter,        setFilter]        = useState('all')
  const [confirmDelete, setConfirmDelete] = useState(null) // student obj

  const progressMap = useMemo(() => {
    const m = {}
    ;(allProgress || []).forEach(p => { m[p.studentId] = p })
    return m
  }, [allProgress])

  const ranked = useMemo(() => {
    return [...(students || [])]
      .filter(s => classifyFilter(s.kelas, filter))
      .sort((a, b) => {
        const pa = progressMap[a.id]?.correct?.length ?? 0
        const pb = progressMap[b.id]?.correct?.length ?? 0
        return pb - pa
      })
  }, [students, allProgress, filter])

  async function handleConfirmDelete() {
    if (!confirmDelete) return
    await deleteStudent(confirmDelete.id)
    setConfirmDelete(null)
  }

  const totalStudents = (students || []).length
  const avgCorrect = totalStudents > 0
    ? Math.round(
        (allProgress || []).reduce((s, p) => s + (p.correct?.length ?? 0), 0) / totalStudents
      )
    : 0

  return (
    <div className="animate-fade-up">
      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Siswa',   value: totalStudents,         color: 'text-text'  },
          { label: 'Rata-rata',     value: `${avgCorrect}/100`,   color: 'text-accent'},
          { label: 'Kelas 4',       value: (students||[]).filter(s=>s.kelas.startsWith('4')).length, color: 'text-green' },
          { label: 'Kelas 5',       value: (students||[]).filter(s=>s.kelas.startsWith('5')).length, color: 'text-amber' },
        ].map(stat => (
          <div key={stat.label} className="card2 p-4 text-center">
            <div className={`text-2xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-muted mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {FILTERS.map(f => (
          <button
            key={f.key}
            className={`tab-btn ${filter === f.key ? 'tab-btn-active' : 'tab-btn-inactive'}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Student list */}
      {ranked.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="text-5xl mb-4">📋</div>
          <p className="text-lg font-semibold mb-1">Belum ada siswa</p>
          <p className="text-sm text-muted">Tambahkan siswa dengan tombol "+ Tambah Siswa" di atas.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {ranked.map((s, idx) => (
            <StudentCard
              key={s.id}
              student={s}
              progress={progressMap[s.id]}
              rank={idx + 1}
              onSelect={s => navigate(`/student/${s.id}`)}
              onInput={onInputStudent}
              onDelete={s => setConfirmDelete(s)}
            />
          ))}
        </div>
      )}

      {confirmDelete && (
        <ConfirmModal
          title="Hapus Siswa?"
          message={`Semua data progres, histori, dan catatan milik "${confirmDelete.name}" akan dihapus permanen.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmDelete(null)}
        />
      )}
    </div>
  )
}
