import { useState } from 'react'
import Modal from './Modal'
import { addStudent } from '../db'
import { CLASSES } from '../lib/utils'

export default function AddStudentModal({ onClose }) {
  const [name,    setName]    = useState('')
  const [kelas,   setKelas]   = useState('4A')
  const [loading, setLoading] = useState(false)

  async function handleSave() {
    if (!name.trim()) return
    setLoading(true)
    await addStudent(name.trim(), kelas)
    setLoading(false)
    onClose()
  }

  return (
    <Modal onClose={onClose} maxWidth={440}>
      <h2 className="text-xl font-bold mb-6">Tambah Siswa Baru</h2>

      <div className="flex flex-col gap-4">
        <div>
          <label className="text-xs font-semibold text-muted mb-1.5 block uppercase tracking-wider">
            Nama Siswa
          </label>
          <input
            className="input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Contoh: Budi Santoso"
            autoFocus
            onKeyDown={e => e.key === 'Enter' && handleSave()}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-muted mb-1.5 block uppercase tracking-wider">
            Kelas
          </label>
          <select className="input" value={kelas} onChange={e => setKelas(e.target.value)}>
            {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="flex gap-3 justify-end mt-2">
          <button className="btn-ghost" onClick={onClose}>Batal</button>
          <button
            className="btn-primary"
            onClick={handleSave}
            disabled={loading || !name.trim()}
          >
            {loading ? 'Menyimpan...' : 'Simpan Siswa'}
          </button>
        </div>
      </div>
    </Modal>
  )
}
