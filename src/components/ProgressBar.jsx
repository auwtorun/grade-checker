export default function ProgressBar({ correct, wrong, showLabels = true }) {
  const pct = (correct / 100) * 100

  return (
    <div>
      {showLabels && (
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-green font-semibold">{correct} benar</span>
          <span className="text-muted">{100 - correct - wrong} sisa</span>
        </div>
      )}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
