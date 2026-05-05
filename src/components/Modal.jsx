import { useEffect } from 'react'

export default function Modal({ onClose, children, maxWidth = 520 }) {
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div
      className="modal-overlay animate-fade-in"
      onClick={e => e.target === e.currentTarget && onClose?.()}
    >
      <div className="modal-box" style={{ maxWidth }}>
        {children}
      </div>
    </div>
  )
}
