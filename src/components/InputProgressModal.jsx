import { useState, useMemo } from 'react'
import Modal from './Modal'
import SoalGrid from './SoalGrid'
import { useProgress } from '../hooks/useProgress'
import { applyWeeklyInput } from '../db'
import { getRangeNums, getSoalType } from '../lib/utils'

export default function InputProgressModal({ student, onClose }) {
  const progress = useProgress(student.id)

  const [step,        setStep]        = useState(1)
  const [rangeStart,  setRangeStart]  = useState('')
  const [rangeEnd,    setRangeEnd]    = useState('')
  const [markedWrong, setMarkedWrong] = useState([])
  const [noteText,    setNoteText]    = useState('')
  const [loading,     setLoading]     = useState(false)

  const correctSet = useMemo(() => new Set(progress?.correct || []), [progress])

  const rangeNums = useMemo(() => {
    const s = parseInt(rangeStart, 10)
    const e = parseInt(rangeEnd,   10)
    return getRangeNums(s, e, correctSet)
  }, [rangeStart, rangeEnd, correctSet])

  const rangeValid = rangeNums.length > 0

  const rangeWarning = useMemo(() => {
    const s = parseInt(rangeStart, 10)
    const e = parseInt(rangeEnd,   10)
    if (!s || !e) return null
    if (s > e)   return 'Soal awal harus lebih kecil dari soal akhir.'
    if (e > 100) return 'Soal akhir maksimal 100.'
    if (rangeNums.length === 0) return 'Semua soal di range ini sudah benar! 🎉'
    return null
  }, [rangeStart, rangeEnd, rangeNums])

  function toggleWrong(n) {
    setMarkedWrong(prev =>
      prev.includes(n) ? prev.filter(x => x !== n) : [...prev, n]
    )
  }

  async function handleSave() {
    if (!progress || !rangeValid) return
    setLoading(true)
    await applyWeeklyInput({
      studentId:  student.id,
      rangeStart: parseInt(rangeStart, 10),
      rangeEnd:   parseInt(rangeEnd,   10),
      rangeNums,
      markedWrong,
      noteText,
    })
    setLoading(false)
    onClose()
  }

  const correctCount = rangeNums.length - markedWrong.length
  const wrongCount   = markedWrong.length

  return (
    <Modal onClose={onClose} maxWidth={600}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">{student.name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="chip chip-blue">Kelas {student.kelas}</span>
            <span className="text-xs text-muted">
              {progress?.correct?.length ?? 0}/100 benar sejauh ini
            </span>
          </div>
        </div>
        <button className="btn-ghost !px-2.5 !py-1.5 text-lg" onClick={onClose}>✕</button>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
              ${step >= s ? 'bg-accent text-white' : 'bg-surface3 text-muted'}`}>
              {s}
            </div>
            <span className={`text-xs font-medium ${step >= s ? 'text-text' : 'text-muted'}`}>
              {s === 1 ? 'Range Soal' : 'Tandai Salah'}
            </span>
            {s < 2 && <span className="text-border mx-1">→</span>}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="animate-fade-up">
          <p className="text-sm text-muted mb-4">
            Masukkan range soal yang dikerjakan minggu ini.
          </p>

          <div className="flex gap-3 mb-4 items-end">
            <div className="flex-1">
              <label className="text-xs font-semibold text-muted mb-1.5 block uppercase tracking-wider">
                Dari soal
              </label>
              <input
                className="input"
                type="number" min="1" max="100"
                value={rangeStart}
                onChange={e => setRangeStart(e.target.value)}
                placeholder="1"
                autoFocus
              />
            </div>
            <span className="text-muted text-xl mb-2.5">–</span>
            <div className="flex-1">
              <label className="text-xs font-semibold text-muted mb-1.5 block uppercase tracking-wider">
                Sampai soal
              </label>
              <input
                className="input"
                type="number" min="1" max="100"
                value={rangeEnd}
                onChange={e => setRangeEnd(e.target.value)}
                placeholder="20"
              />
            </div>
          </div>

          {rangeWarning && (
            <div className="card2 p-3 mb-4 text-amber text-sm">{rangeWarning}</div>
          )}

          {rangeValid && (
            <div className="card2 p-3 mb-4">
              <p className="text-xs text-muted mb-2">
                Soal aktif ({rangeNums.length} soal, sudah benar dikecualikan):
              </p>
              <div className="flex flex-wrap gap-1">
                {rangeNums.map(n => (
                  <span key={n} className="chip chip-blue text-[10px]">
                    {n}<span className="text-accent/50 ml-0.5">{getSoalType(n)}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              className="btn-primary"
              disabled={!rangeValid}
              onClick={() => setStep(2)}
            >
              Lanjut → Tandai Salah
            </button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && progress && (
        <div className="animate-fade-up">
          <p className="text-sm text-muted mb-3">
            Klik nomor soal yang <span className="text-red font-semibold">SALAH</span>.
            Tidak diklik = benar.
          </p>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mb-4">
            {[
              { cls: 'soal-cell soal-cell-in-range',       label: 'Dalam range (benar)' },
              { cls: 'soal-cell soal-cell-in-range-wrong', label: 'Ditandai salah' },
              { cls: 'soal-cell soal-cell-correct',        label: 'Sudah benar (terkunci)' },
              { cls: 'soal-cell soal-cell-pending',        label: 'Belum dikerjakan' },
            ].map(({ cls, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className={cls} style={{ width: 18, height: 18, fontSize: 8, borderRadius: 4 }} />
                <span className="text-xs text-muted">{label}</span>
              </div>
            ))}
          </div>

          <SoalGrid
            correct={progress.correct}
            wrong={progress.wrong}
            rangeNums={rangeNums}
            markedWrong={markedWrong}
            onToggle={toggleWrong}
            compact
          />

          {/* Summary */}
          {(correctCount > 0 || wrongCount > 0) && (
            <div className="flex gap-2 mt-3">
              {correctCount > 0 && (
                <span className="chip chip-green">✓ {correctCount} benar</span>
              )}
              {wrongCount > 0 && (
                <span className="chip chip-red">✗ {wrongCount} salah</span>
              )}
              {wrongCount > 0 && (
                <div className="flex flex-wrap gap-1 ml-1">
                  {[...markedWrong].sort((a,b) => a-b).map(n => (
                    <span key={n} className="chip chip-red text-[10px] font-mono">{n}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Note */}
          <div className="mt-4">
            <label className="text-xs font-semibold text-muted mb-1.5 block uppercase tracking-wider">
              Catatan Minggu Ini <span className="normal-case font-normal">(opsional)</span>
            </label>
            <textarea
              className="input resize-none"
              rows={2}
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              placeholder="Contoh: Sudah lebih cepat, perlu latihan soal perkalian 8..."
            />
          </div>

          <div className="flex items-center justify-between mt-5">
            <button className="btn-ghost" onClick={() => setStep(1)}>← Kembali</button>
            <button className="btn-success" onClick={handleSave} disabled={loading}>
              {loading ? 'Menyimpan...' : '✓ Simpan Progress'}
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
