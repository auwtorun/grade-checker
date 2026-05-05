import ProgressBar from './ProgressBar'

const RANK_STYLES = {
  1: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  2: 'bg-slate-400/10 text-slate-300 border border-slate-400/20',
  3: 'bg-amber-700/10 text-amber-600 border border-amber-700/20',
}

export default function StudentCard({ student, progress, rank, onSelect, onInput, onDelete }) {
  const correct = progress?.correct?.length ?? 0
  const wrong   = progress?.wrong?.length   ?? 0
  const rankCls = RANK_STYLES[rank] || 'bg-surface3 text-muted border border-border'

  return (
    <div
      className="card p-4 flex items-center gap-4 cursor-pointer
                 hover:border-accent/50 transition-colors duration-150 animate-fade-up"
      onClick={() => onSelect(student)}
    >
      {/* Rank */}
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono shrink-0 ${rankCls}`}>
        {rank}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-sm truncate">{student.name}</span>
          <span className="chip chip-blue shrink-0">{student.kelas}</span>
        </div>
        <ProgressBar correct={correct} wrong={wrong} />
      </div>

      {/* Stats */}
      <div className="hidden sm:flex gap-4 shrink-0 text-center">
        <div>
          <div className="text-green font-bold text-sm">{correct}</div>
          <div className="text-muted text-xs">benar</div>
        </div>
        <div>
          <div className="text-red font-bold text-sm">{wrong}</div>
          <div className="text-muted text-xs">salah</div>
        </div>
        <div>
          <div className="text-muted font-bold text-sm">{100 - correct - wrong}</div>
          <div className="text-muted text-xs">sisa</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 shrink-0" onClick={e => e.stopPropagation()}>
        <button
          className="btn-primary !px-3 !py-2 !text-xs"
          onClick={() => onInput(student)}
        >
          + Input
        </button>
        <button
          className="btn-danger !px-2.5 !py-2 !text-xs"
          onClick={() => onDelete(student)}
        >
          🗑
        </button>
      </div>
    </div>
  )
}
