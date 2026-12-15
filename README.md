# Gawalabs

Website Gawalabs — jasa pembuatan website dan training IT untuk bisnis dan individu.

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 4

## Persiapan

Pastikan [Node.js](https://nodejs.org/) sudah terpasang, lalu install dependensi:

```bash
npm install
```

## Perintah

| Perintah          | Fungsi                                  |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Menjalankan server development          |
| `npm run build`   | Build produksi ke folder `dist/`        |
| `npm run preview` | Preview hasil build secara lokal        |

## Struktur Proyek

```
.
├── images/        # Aset gambar (logo)
├── public/        # Aset statis (favicon)
├── src/
│   ├── assets/
│   ├── App.jsx    # Komponen utama
│   ├── index.css  # Style global (Tailwind)
│   └── main.jsx   # Entry point
├── index.html
└── vite.config.js
```
