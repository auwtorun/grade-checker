import { useParams, useNavigate } from 'react-router-dom'
import { useStudent } from '../hooks/useStudents'
import { useProgress } from '../hooks/useProgress'
import { useLogs, useNotes } from '../hooks/useLogs'
import SoalGrid from '../components/SoalGrid'
import ProgressBar from '../components/ProgressBar'
import { formatDate } from '../lib/utils'

export default function StudentDetailPage({ onInputStudent }) {
  const { id }     = useParams()
  const studentId  = parseInt(id, 10)
  const navigate   = useNavigate()

  const student    = useStudent(studentId)
  const progress   = useProgress(studentId)
  const logs       = useLogs(studentId)
  const notes      = useNotes(studentId)

  if (!student || !progress) {
    return (
      <div className="flex items-center justify-center h-64 text-muted animate-fade-in">
        Loading...
      </div>
    )
  }

  const correct = progress.correct.length
  const wrong   = progress.wrong.length
  const pending = 100 - correct - wrong

  return (
    <div className="animate-fade-up">
      <button className="btn-ghost !px-3 !py-2 !text-xs mb-5" onClick={() => navigate('/')}>
        ← Kembali ke Dashboard
      </button>

      {/* Header card */}
      <div className="card p-6 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
          <div>
            <h2 className="text-2xl font-bold">{student.name}</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="chip chip-blue">Kelas {student.kelas}</span>
              <span className="text-xs text-muted">
                {correct === 100 ? '🎉 Semua soal selesai!' : `${pending} soal tersisa`}
              </span>
            </div>
          </div>
          <button className="btn-primary shrink-0" onClick={() => onInputStudent(student)}>
            + Input Minggu Ini
          </button>
        </div>

        {/* Stat boxes */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="card2 p-4 text-center">
            <div className="text-2xl font-bold font-mono text-green">{correct}</div>
            <div className="text-xs text-muted mt-0.5">Benar</div>
          </div>
          <div className="card2 p-4 text-center">
            <div className="text-2xl font-bold font-mono text-red">{wrong}</div>
            <div className="text-xs text-muted mt-0.5">Salah</div>
          </div>
          <div className="card2 p-4 text-center">
            <div className="text-2xl font-bold font-mono text-muted">{pending}</div>
            <div className="text-xs text-muted mt-0.5">Sisa</div>
          </div>
        </div>

        <ProgressBar correct={correct} wrong={wrong} />
      </div>

      {/* Grid */}
      <div className="card p-6 mb-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold">Grid Soal 1–100</h3>
          <div className="flex gap-3">
            <span className="text-xs text-muted">1–70 <span className="text-accent">×</span></span>
            <span className="text-xs text-muted">71–100 <span className="text-accent">÷</span></span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mb-4">
          {[
            { cls: 'soal-cell soal-cell-correct', label: `Benar (${correct})` },
            { cls: 'soal-cell soal-cell-wrong',   label: `Salah (${wrong})` },
            { cls: 'soal-cell soal-cell-pending',  label: `Belum (${pending})` },
          ].map(({ cls, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={cls} style={{ width: 18, height: 18, fontSize: 8, borderRadius: 4 }} />
              <span className="text-xs text-muted">{label}</span>
            </div>
          ))}
        </div>

        <SoalGrid correct={progress.correct} wrong={progress.wrong} readOnly />
      </div>

      {/* History & Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Logs */}
        <div className="card p-6">
          <h3 className="text-base font-bold mb-4">Histori Pengerjaan</h3>
          {logs.length === 0 ? (
            <p className="text-sm text-muted">Belum ada histori.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {logs.map(log => (
                <div key={log.id} className="card2 p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="chip chip-blue">Minggu {log.week}</span>
                    <span className="text-xs text-muted font-mono">
                      {formatDate(log.createdAt)}
                    </span>
                  </div>
                  <div className="text-sm mb-2">
                    Range:{' '}
                    <span className="font-mono font-semibold text-text">
                      {log.rangeStart}–{log.rangeEnd}
                    </span>
                    <span className="text-muted text-xs ml-1.5">
                      ({log.rangeNums.length} soal aktif)
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="chip chip-green">✓ {log.correctNums.length}</span>
                    {log.wrongNums.length > 0 && (
                      <span className="chip chip-red">✗ {log.wrongNums.length}</span>
                    )}
                    {log.wrongNums.length > 0 && [...log.wrongNums].sort((a,b)=>a-b).map(n => (
                      <span key={n} className="chip chip-red text-[10px]">{n}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="card p-6">
          <h3 className="text-base font-bold mb-4">Catatan Per Minggu</h3>
          {notes.length === 0 ? (
            <p className="text-sm text-muted">Belum ada catatan.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {notes.map(note => (
                <div key={note.id} className="card2 p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="chip chip-amber">Minggu {note.week}</span>
                    <span className="text-xs text-muted font-mono">
                      {formatDate(note.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-text leading-relaxed">{note.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
