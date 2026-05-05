import { useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import StudentDetailPage from './pages/StudentDetailPage'
import AddStudentModal from './components/AddStudentModal'
import InputProgressModal from './components/InputProgressModal'

function AppLayout() {
  const navigate  = useNavigate()
  const location  = useLocation()

  const [showAdd,      setShowAdd]      = useState(false)
  const [inputStudent, setInputStudent] = useState(null)

  const isDetail = location.pathname.startsWith('/student/')

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navbar ── */}
      <header className="bg-surface border-b border-border sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
            onClick={() => navigate('/')}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-lg shrink-0"
              style={{ background: 'linear-gradient(135deg, #5b8def, #1fd6a0)' }}
            >
              🧮
            </div>
            <div className="leading-none">
              <div className="text-sm font-bold">Tracker Soal Les</div>
              <div className="text-xs text-muted">Perkalian & Pembagian</div>
            </div>
          </button>

          <button className="btn-primary !text-xs !px-3.5 !py-2" onClick={() => setShowAdd(true)}>
            + Tambah Siswa
          </button>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={<DashboardPage onInputStudent={setInputStudent} />}
          />
          <Route
            path="/student/:id"
            element={<StudentDetailPage onInputStudent={setInputStudent} />}
          />
        </Routes>
      </main>

      {/* ── Modals ── */}
      {showAdd && (
        <AddStudentModal onClose={() => setShowAdd(false)} />
      )}
      {inputStudent && (
        <InputProgressModal
          student={inputStudent}
          onClose={() => setInputStudent(null)}
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
