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

## Deploy

Situs ini di-deploy ke GitHub Pages di https://gawalabs.github.io lewat GitHub Actions (`.github/workflows/deploy.yml`).

### Setup sekali saja

1. Buka repo di GitHub → **Settings** → **Pages**.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.

### Deploy otomatis

Setiap `git push` ke branch `main` akan menjalankan workflow: `npm ci` → `npm run build` → publish folder `dist/` ke GitHub Pages. Progres bisa dilihat di tab **Actions**.

```bash
git add -A
git commit -m "Update konten"
git push origin main
```

Workflow juga bisa dijalankan manual dari tab **Actions** → **Deploy to GitHub Pages** → **Run workflow**.

### Troubleshooting

- **Halaman kosong (putih)**: pastikan **Settings → Pages → Source** adalah **GitHub Actions**, bukan *Deploy from a branch*. Jika memakai branch, yang tersaji adalah `index.html` sumber (memuat `/src/main.jsx`) sehingga tidak tampil. Setelah mengubah source, jalankan ulang workflow dari tab **Actions**.
- **Perubahan belum muncul**: GitHub Pages men-cache sekitar 10 menit. Lakukan hard refresh dengan `Ctrl+Shift+R`.
- **Cek hasil deploy**: buka view-source situs; script harus berupa `/assets/index-*.js`, bukan `/src/main.jsx`.
