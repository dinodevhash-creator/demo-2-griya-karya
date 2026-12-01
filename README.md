# Demo #2 — Company Profile Jasa Lokal (Griya Karya Renovasi)

Template website **Company Profile Jasa Lokal** siap pakai untuk portofolio **Fastwork.id** (studi kasus: Jasa Renovasi & Kontraktor Rumah). Dibangun dengan **HTML, CSS, dan JavaScript murni** tanpa dependensi berat sehingga cepat dimuat di perangkat mobile dan mudah dikustomisasi untuk berbagai bisnis lokal (renovasi, klinik, bengkel, salon, logistik, dll.).

## Fitur Utama

- **Desain Editorial Hangat & Responsif** (Desktop, Tablet, dan Mobile)
- **Daftar Layanan Lengkap (6 Layanan)** dengan estimasi harga transparan dan tombol **Tanya Layanan Ini** yang otomatis mengisi dropdown layanan pada formulir WhatsApp
- **Portofolio Interaktif** lengkap dengan filter kategori dan modal (*lightbox*) detail proyek
- **Alur Kerja Transparan (4 Tahap)** & **Testimoni Klien** untuk membangun kepercayaan calon pelanggan
- **Formulir Kontak Terintegrasi WhatsApp** dengan validasi input, format pesan otomatis ke `https://wa.me/...`, pratinjau pesan, dan tombol salin teks
- **Floating WhatsApp Button** & **SEO Meta Tags** (Title, Description, Open Graph)

## Struktur Folder

```text
demo-2-company-profile-jasa-lokal/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       ├── hero-renovation.jpg
│       ├── about-team.jpg
│       ├── project-facade.jpg
│       ├── project-kitchen.jpg
│       ├── project-living.jpg
│       └── project-bathroom.jpg
└── README.md
```

## Cara Kustomisasi Cepat

1. **Ganti Nomor WhatsApp & Nama Brand**
   Buka `js/main.js` dan ubah objek `BUSINESS_CONFIG` di bagian atas file:
   ```js
   const BUSINESS_CONFIG = {
     brandName: 'Nama Bisnis Anda',
     whatsappNumber: '6281234567890', // format internasional tanpa '+'
     displayPhone: '0812-3456-7890'
   };
   ```
   Perbarui juga tautan nomor WA langsung di `index.html` (`#direct-wa-link` dan footer).

2. **Ubah Palet Warna**
   Buka `css/style.css` dan sesuaikan variabel warna di dalam blok `:root`.

3. **Ganti Layanan, Foto Proyek, atau Testimoni**
   Edit langsung konten pada `index.html` dan ganti file gambar di folder `assets/images/`.

## Cara Deploy Cepat untuk Link Demo Fastwork.id

- **Netlify Drop (Paling Cepat)**: Kunjungi [app.netlify.com/drop](https://app.netlify.com/drop), lalu seret (*drag & drop*) seluruh folder `demo-2-company-profile-jasa-lokal` untuk langsung mendapatkan link HTTPS live.
- **Vercel / GitHub Pages**: Upload folder ini ke repository GitHub, lalu aktifkan GitHub Pages (branch `main`, folder `/root`) atau import repository ke Vercel.
