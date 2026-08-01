# Rahmat Maghrobi Alwafi Portfolio

Portofolio GitHub Pages statis berbasis **HTML, CSS, dan JavaScript murni**. Repository ini tidak menggunakan Hugo, HugoBlox, Node.js, npm, framework CSS, atau proses build.

## Isi repository

```text
.
├── index.html                       # Halaman utama
├── project.html                     # Halaman detail proyek berdasarkan query `slug`
├── 404.html                         # Halaman error GitHub Pages
├── favicon.svg
├── .nojekyll
├── .github/workflows/pages.yml      # Deployment otomatis GitHub Pages
└── assets
    ├── css/style.css
    ├── js
    │   ├── projects-data.js         # Sumber data seluruh proyek
    │   ├── main.js                  # Theme, navigation, modal, scroll
    │   ├── home.js                  # Filter proyek dan typewriter
    │   └── project.js               # Renderer halaman detail proyek
    ├── images
    │   ├── avatar.svg
    │   ├── covers                   # Ilustrasi sampul proyek
    │   └── charts                   # Grafik penelitian
    └── documents
        └── CV_Rahmat_Maghrobi_Alwafi.pdf
```

## Menjalankan secara lokal

Website dapat dibuka langsung melalui `index.html`. Untuk pengujian yang menyerupai GitHub Pages, jalankan server lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Deployment GitHub Pages

### Metode workflow yang sudah disediakan

1. Buat repository baru di GitHub.
2. Unggah seluruh isi folder ini ke branch `main`.
3. Buka **Settings > Pages**.
4. Pada **Source**, pilih **GitHub Actions**.
5. Workflow `Deploy static portfolio to Pages` akan memublikasikan website otomatis.

### Metode branch langsung

Workflow dapat dihapus bila ingin memakai metode branch:

1. Buka **Settings > Pages**.
2. Pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/root`.
4. Simpan pengaturan.

## Mengubah profil

Edit langsung teks pada `index.html`. Bagian utama yang dapat diubah:

- Hero dan ringkasan profesional
- Statistik penelitian
- Skills
- Experience
- Education
- Contact

CV berada di `assets/documents/CV_Rahmat_Maghrobi_Alwafi.pdf`.

## Menambah atau mengubah proyek

Buka `assets/js/projects-data.js`. Setiap proyek memakai struktur berikut:

```javascript
{
  slug: "nama-proyek",
  title: "Judul Proyek",
  summary: "Ringkasan",
  status: "Jenis proyek",
  role: "Peran",
  duration: "2026",
  tags: ["Machine Learning"],
  tech: ["Python"],
  highlights: ["Poin utama"],
  sections: [
    { title: "Project Overview", text: "Penjelasan proyek" }
  ],
  images: [
    { src: "assets/images/charts/gambar.png", caption: "Keterangan" }
  ]
}
```

Sampul proyek harus disimpan dengan nama yang sama seperti `slug` di `assets/images/covers/`.

## Validasi repository

Jalankan pemeriksaan struktur setelah mengubah file:

```bash
python scripts/validate.py
```

Pemeriksaan ini memvalidasi file wajib, tautan aset, tujuh proyek, sampul proyek, grafik, ketiadaan runtime Hugo, serta sintaks JavaScript.

## Informasi yang belum dimasukkan

CV sumber tidak mencantumkan URL GitHub, LinkedIn, atau foto profil. Karena itu:

- Profil memakai monogram `RM`.
- Kontak hanya memakai email, telepon, dan lokasi.
- Tautan GitHub atau LinkedIn dapat ditambahkan setelah URL tersedia.

## Optimasi

- Tanpa dependency runtime.
- Tanpa proses build.
- Gambar memakai lazy loading.
- JavaScript dipisahkan berdasarkan tanggung jawab.
- Data proyek berada dalam satu file.
- Mendukung dark mode dan light mode.
- Responsif untuk desktop, tablet, dan perangkat seluler.
- Mendukung `prefers-reduced-motion`.
- Menggunakan HTML semantik dan atribut aksesibilitas.

## Sumber konten

Konten profil, pendidikan, pengalaman, skills, capaian model, dan proyek berasal dari CV Rahmat Maghrobi Alwafi. Grafik berasal dari paket grafik yang diberikan bersama template awal.
