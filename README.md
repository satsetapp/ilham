# Portfolio Website — Ilham

Website portofolio modern, simpel, elegan, dan responsif (mobile, tablet, desktop) dengan animasi transisi, **Dark / Light Theme Toggle**, dan **Interactive Lightbox Gallery**. Sudah siap langsung di-push ke GitHub dan diaktifkan via **GitHub Pages**.

## Struktur Folder

```text
├── index.html                        # Halaman utama portofolio (URL: /)
├── projects/
│   ├── kopi-mata-hati/
│   │   └── index.html                # Studi kasus Kopi Mata Hati (URL: /projects/kopi-mata-hati/)
│   └── merah-putih-barbershop/
│       └── index.html                # Studi kasus Merah Putih (URL: /projects/merah-putih-barbershop/)
├── css/
│   └── style.css                     # Stylesheet utama (warna, layout, animasi)
├── js/
│   └── main.js                       # Scroll reveal, theme toggle, menu, lightbox
├── assets/
│   └── images/
│       └── projects/                 # Aset gambar proyek
├── .nojekyll                          # Agar GitHub Pages melayani file statis langsung
└── .gitignore
```

## Cara Upload & Publish ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `portfolio` atau `username.github.io`).
2. Upload atau push seluruh isi folder ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```
3. Buka **Settings → Pages** di repository GitHub Anda:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
   - Klik **Save**, tunggu ~1 menit, dan website Anda langsung online.

## Cara Edit Profil & Kontak

- Buka `index.html` lalu ubah nama, deskripsi, email (`hello@ilhamdesign.com`), dan link Instagram / LinkedIn / Behance sesuai akun Anda.
- Untuk menambah proyek baru, tambahkan gambar ke `assets/images/projects/`, duplikasi salah satu file di `projects/`, dan tambahkan kartu proyeknya di `index.html`.
