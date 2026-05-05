import Modal from './Modal'

export default function ConfirmModal({ title, message, onConfirm, onCancel, confirmLabel = 'Hapus', danger = true }) {
  return (
    <Modal onClose={onCancel} maxWidth={380}>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-sm text-muted mb-6">{message}</p>
      <div className="flex gap-3 justify-end">
        <button className="btn-ghost" onClick={onCancel}>Batal</button>
        <button className={danger ? 'btn-danger' : 'btn-primary'} onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
