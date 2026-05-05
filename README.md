# Tracker Soal Les 🧮

Aplikasi web untuk melacak progres pengerjaan soal siswa les (perkalian & pembagian).

## Tech Stack
- **React 18** + **Vite**
- **Dexie.js** (IndexedDB) — data tersimpan lokal di browser
- **TailwindCSS** — styling
- **React Router v6** — navigasi

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build untuk produksi
npm run build
```

Buka http://localhost:5173

## Struktur Proyek

```
src/
├── components/       # UI components
│   ├── AddStudentModal.jsx
│   ├── ConfirmModal.jsx
│   ├── InputProgressModal.jsx
│   ├── Modal.jsx
│   ├── ProgressBar.jsx
│   ├── SoalGrid.jsx
│   └── StudentCard.jsx
├── db/
│   └── index.js      # Dexie setup + helpers
├── hooks/
│   ├── useLogs.js
│   ├── useProgress.js
│   └── useStudents.js
├── lib/
│   └── utils.js
├── pages/
│   ├── DashboardPage.jsx
│   └── StudentDetailPage.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Fitur
- ✅ Tambah / hapus siswa (kelas 4A–5D)
- ✅ Input progress per minggu (range soal + tandai salah)
- ✅ Grid soal 1–100 (hijau=benar, merah=salah, abu=belum)
- ✅ Soal yang sudah benar terkunci (tidak bisa diubah)
- ✅ Histori pengerjaan per minggu
- ✅ Catatan per minggu
- ✅ Dashboard dengan ranking & filter kelas
- ✅ Data tersimpan permanen di browser (IndexedDB)
