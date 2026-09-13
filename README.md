# 🌐 Portfolio — TJKT Professional

Website portofolio profesional untuk lulusan SMKN 13 Bandung, jurusan Teknik Jaringan Komputer dan Telekomunikasi (TJKT).

## 📁 Struktur Folder

```
portfolio/
├── index.html          # Halaman utama (semantic HTML5)
├── css/
│   └── style.css       # Semua styling (dark/light, responsive)
├── js/
│   └── app.js          # Interaktivitas (theme toggle, animasi, filter)
├── assets/
│   ├── img/            # Foto profil, screenshot project
│   └── icons/          # Icon/favicon tambahan
└── README.md           # Dokumentasi ini
```

## 🎨 Design System

| Token          | Dark Mode           | Light Mode          |
|----------------|---------------------|---------------------|
| Background     | `#0a192f`           | `#f8fafc`           |
| Card BG        | `#1a2f4e`           | `#ffffff`           |
| Text Primary   | `#ccd6f6`           | `#334155`           |
| Text Secondary | `#8892b0`           | `#64748b`           |
| Accent         | `#64ffda` (teal)    | `#0ea5e9` (sky)     |
| Font Body      | Inter (400/500/600/700) |                 |
| Font Mono      | JetBrains Mono (400/500) |                |

## ✅ Fitur

- [x] **5 Section**: Awal, About Me, Portofolio, Sertifikat, Contact
- [x] **Dark/Light Mode** — toggle + otomatis ikuti preferensi sistem
- [x] **Responsive** — Mobile, Tablet, Desktop
- [x] **Typing Animation** — Hero subtitle
- [x] **Scroll Reveal** — Elemen muncul saat di-scroll (IntersectionObserver)
- [x] **Counter Animation** — Statistik di About section
- [x] **Portfolio Filter** — Filter by kategori (GitHub/Blog/Network)
- [x] **Navbar Auto-hide** — Tersembunyi saat scroll ke bawah
- [x] **Back to Top** — Tombol kembali ke atas
- [x] **Contact Form** — Siap integrasikan dengan Formspree
- [x] **SEO Friendly** — Semantic HTML, meta tags, Open Graph
- [x] **Accessible** — Skip link, ARIA labels, keyboard navigable
- [x] **Performance** — Ringan, tanpa library berat, font preconnect

## 🚀 Deploy ke GitHub Pages (Step-by-Step)

### Persiapan

1. Buat akun GitHub di [github.com](https://github.com) jika belum punya
2. Install Git di komputer: [git-scm.com](https://git-scm.com)

### Langkah Deploy

```bash
# 1. Buat repository baru di GitHub
#    Nama repo: username.github.io (ganti "username" dengan username GitHub Anda)
#    ⚠️ Pastikan TIDAK mencentang "Initialize with README"

# 2. Buka terminal/command prompt, masuk ke folder portfolio
cd /path/to/portfolio

# 3. Inisialisasi git
git init
git add .
git commit -m "Initial commit: portfolio website"

# 4. Hubungkan ke repo GitHub
git remote add origin https://github.com/USERNAME/USERNAME.github.io.git

# 5. Push ke GitHub
git branch -M main
git push -u origin main

# 6. Tunggu 1-2 menit, lalu buka:
#    https://USERNAME.github.io
```

### Jika repo BUKAN `username.github.io`

Jika Anda menggunakan nama repo lain (misal `portfolio`):

1. Buka repo di GitHub → **Settings** → **Pages**
2. Source: pilih **Deploy from a branch**
3. Branch: pilih **main** → folder **/ (root)**
4. Klik **Save**
5. Website akan tersedia di: `https://USERNAME.github.io/portfolio/`

## 🔧 Kustomisasi

### Ganti Informasi Pribadi

1. **`index.html`** — Cari dan ganti semua placeholder:
   - `Your Name` → Nama Anda
   - `yourusername` → Username GitHub/LinkedIn Anda
   - `your.email@example.com` → Email Anda
   - `yourblog.blogspot.com` → URL blog Anda
   - Link project → Link project Anda yang sesungguhnya
   - `YOUR_FORM_ID` → Form ID dari Formspree (lihat bagian Contact Form)

2. **Foto Profil** — Ganti placeholder avatar:
   - Siapkan foto Anda (minimal 300×300px, format JPG/WebP)
   - Simpan ke `assets/img/profile.jpg`
   - Di `index.html`, ganti blok `.hero__avatar-placeholder` dengan:
     ```html
     <img src="assets/img/profile.jpg" alt="Foto Your Name"
          class="hero__avatar-img" width="280" height="280" loading="eager">
     ```
   - Tambahkan CSS di `css/style.css`:
     ```css
     .hero__avatar-img {
       width: 100%;
       height: 100%;
       border-radius: 50%;
       object-fit: cover;
     }
     ```

### Setup Contact Form (Formspree)

1. Buka [formspree.io](https://formspree.io)
2. Daftar (gratis untuk 50 submit/bulan)
3. Buat form baru → copy Form ID
4. Di `index.html`, ganti `YOUR_FORM_ID`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Menambah Project Baru

Copy salah satu blok `<article class="project-card">` di section Portofolio, lalu sesuaikan:
- `data-category` — kategori: `github`, `blog`, `network` (bisa kombinasi)
- Title, deskripsi, link, dan tech tags

### Menambah Sertifikat Baru

Copy salah satu blok `.cert-card` di section Sertifikat, lalu sesuaikan:
- Tahun, judul, issuer, deskripsi, dan link sertifikat

## ⚡ Tips Optimasi Performa

1. **Gambar** — Kompres di [tinypng.com](https://tinypng.com) atau gunakan format WebP
2. **Favicon** — Buat di [favicon.io](https://favicon.io), taruh di root folder
3. **Font** — Sudah menggunakan `display=swap` dan `preconnect` untuk speed
4. **Lazy Loading** — Tambahkan `loading="lazy"` pada gambar yang tidak di viewport awal
5. **Minify** — Untuk production, minify CSS/JS menggunakan tool online atau build tool
6. **Cache** — GitHub Pages otomatis meng-cache file static

## 📱 Kompatibilitas Browser

| Browser          | Support |
|------------------|---------|
| Chrome 80+       | ✅      |
| Firefox 78+      | ✅      |
| Safari 14+       | ✅      |
| Edge 80+         | ✅      |
| Mobile Chrome    | ✅      |
| Mobile Safari    | ✅      |

## 📄 Lisensi

Free to use. Dibuat untuk portofolio pribadi.
