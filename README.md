# GYMZONE — Website Informasi dan Pendaftaran Kelas Olahraga Gym

Website statis berbasis **HTML5, CSS3, dan Vanilla JavaScript** untuk informasi dan alur pendaftaran kelas olahraga gym (**GYMZONE Fitness Club**). Proyek ini mencakup halaman utama, registrasi akun, login, pemilihan kelas, pemilihan jadwal, dan formulir pendaftaran kelas dengan penyimpanan data sementara di sisi klien menggunakan `localStorage`.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Struktur Proyek](#struktur-proyek)
- [Alur Halaman (User Flow)](#alur-halaman-user-flow)
- [Detail Setiap File](#detail-setiap-file)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Penyimpanan Data (`localStorage`)](#penyimpanan-data-localstorage)
- [Desain & Responsivitas](#desain--responsivitas)
- [Cara Menjalankan](#cara-menjalankan)
- [Catatan Teknis & Rencana Pengembangan](#catatan-teknis--rencana-pengembangan)

---

## Fitur Utama

- **Halaman Utama (`index.html`)**: Tampilan hero modern dengan ajakan bergabung, banner visual, serta tombol navigasi cepat ke halaman login dan registrasi.
- **Registrasi Akun (`registrasi.html`)**: Formulir pembuatan akun baru (nama lengkap, email, nomor HP, password) dengan validasi duplikasi email.
- **Login Pengguna (`login.html`)**: Autentikasi email dan password terhadap data akun yang tersimpan di `localStorage`, lalu mengarahkan pengguna ke halaman pemilihan kelas.
- **Pemilihan Kelas (`kelas.html`)**: Pilihan 5 jenis kelas olahraga: *Fitness*, *Zumba*, *Yoga*, *Cardio*, dan *Strength Training*.
- **Pemilihan Jadwal (`jadwal.html`)**: Pilihan hari latihan (Senin–Minggu) dan 5 sesi jam latihan (08.00–20.00).
- **Formulir Pendaftaran Kelas (`pendaftaran.html`)**: Formulir pengajuan pendaftaran kelas berisi nama lengkap, nomor HP, pilihan kelas, dan catatan opsional.
- **Desain Responsif**: Tata letak otomatis menyesuaikan layar desktop, tablet (`<= 768px`), dan ponsel kecil (`<= 400px`).

---

## Struktur Proyek

```text
website-informasi-dan-pendaftaran-kelas-olahraga-gym/
├── index.html          # Halaman utama (landing page)
├── registrasi.html     # Halaman pendaftaran akun baru
├── login.html          # Halaman masuk (login) pengguna
├── kelas.html          # Halaman pemilihan kelas olahraga
├── jadwal.html         # Halaman pemilihan hari dan jam latihan
├── pendaftaran.html    # Halaman formulir pendaftaran kelas gym
├── script.js           # Logika registrasi, login, dan navigasi JavaScript
├── style.css           # Stylesheet utama dan aturan responsif
└── README.md           # Dokumentasi proyek
```

---

## Alur Halaman (User Flow)

```text
index.html
 ├── "DAFTAR AKUN"     ──► registrasi.html ──► (submit) login.html
 └── "LOGIN SEKARANG"  ──► login.html      ──► (submit) kelas.html
                                                          │
                                       (GET ?kelas=...)   ▼
                                                     pendaftaran.html
                                                          ▲
                                       (tautan kembali)   │
                                                     jadwal.html
                                       (GET ?hari=...&jam=...)
```

---

## Detail Setiap File

### 1. `index.html`
Halaman pembuka dengan header logo **GYMZONE**, bagian hero berisi headline *"BUILD YOUR STRONGEST VERSION"*, deskripsi singkat, dua tombol utama (`LOGIN SEKARANG →` ke `login.html` dan `DAFTAR AKUN` ke `registrasi.html`), area gambar dengan label *"NO EXCUSES. JUST RESULTS."*, serta footer **GYMZONE FITNESS CLUB © 2026**.

### 2. `registrasi.html`
Formulir pembuatan akun dengan `id="registrationForm"` yang mencakup field:
- Nama lengkap (`#nama`, `text`, wajib)
- Email (`#email`, `email`, wajib)
- Nomor HP (`#nomor`, `tel`, wajib)
- Password (`#password`, `password`, wajib)

Setelah disubmit, data disimpan oleh `script.js` ke `localStorage` dan pengguna diarahkan ke `login.html`.

### 3. `login.html`
Formulir masuk dengan `id="loginForm"` yang mencakup field:
- Email (`#email`, `email`, wajib)
- Password (`#password`, `password`, wajib)

Tersedia tautan menuju `registrasi.html` bagi pengguna yang belum memiliki akun dan tautan kembali ke `index.html`.

### 4. `kelas.html`
Halaman pemilihan kelas olahraga dengan form `method="GET"` menuju `pendaftaran.html`. Pilihan `select[name="kelas"]`:
- `Fitness`
- `Zumba`
- `Yoga`
- `Cardio`
- `Strength Training`

### 5. `jadwal.html`
Halaman pemilihan jadwal latihan dengan form `method="GET"` menuju `pendaftaran.html`.
- `select[name="hari"]`: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.
- `select[name="jam"]`: `08.00 - 09.00`, `10.00 - 11.00`, `13.00 - 14.00`, `16.00 - 17.00`, `19.00 - 20.00`.

### 6. `pendaftaran.html`
Formulir pengajuan pendaftaran kelas dengan `id="registerForm"` yang terdiri dari:
- Nama lengkap (`#nama`, `text`, wajib)
- Nomor HP (`#nomor`, `tel`, wajib)
- Pilihan kelas (`#kelas`, `select`, wajib)
- Catatan (opsional, `textarea`)

Tersedia tautan kembali ke `jadwal.html`.

### 7. `script.js`
Skrip JavaScript utama yang berjalan pada event `DOMContentLoaded`:
- **Proses Registrasi (`#registrationForm`)**: Mengambil input, menormalisasi email menjadi huruf kecil, memeriksa apakah email sudah terdaftar di `gymzoneUsers`, menyimpan pengguna baru ke `localStorage`, menampilkan `alert`, lalu mengalihkan ke `login.html`.
- **Proses Login (`#loginForm`)**: Mencocokkan email dan password dengan daftar di `gymzoneUsers`. Jika cocok, menyimpan sesi aktif ke `gymzoneCurrentUser`, menampilkan `alert`, lalu mengalihkan ke `kelas.html`. Jika tidak cocok, menampilkan pesan error.
- **Tombol Kembali (`.back-button`)**: Memanggil `window.history.back()` jika elemen dengan kelas `.back-button` ditemukan.

### 8. `style.css`
Mengatur seluruh tampilan visual website:
- Import Google Fonts: **Anton** (judul hero/label gambar) dan **Poppins** (teks utama).
- Tata letak Flexbox untuk bagian hero, grup tombol, footer, dan formulir.
- Styling khusus untuk `.login-section` yang digunakan bersama pada halaman `login.html`, `registrasi.html`, `kelas.html`, `jadwal.html`, dan `pendaftaran.html`.
- Gambar latar hero diambil dari URL Unsplash (`photo-1534438327276-14e5300c3a48`).
- Breakpoint responsif: `@media (max-width: 768px)` dan `@media (max-width: 400px)`.

---

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik halaman dan validasi atribut formulir bawaan (`required`, `type="email"`, `type="tel"`).
- **CSS3** — Flexbox, `clamp()`, media queries, efek transisi hover, dan Google Fonts (`Anton`, `Poppins`).
- **JavaScript (ES6)** — Manipulasi DOM, event handling, dan Web Storage API (`localStorage`).

> Proyek ini tidak menggunakan framework, bundler, ataupun package manager sehingga dapat langsung dijalankan di browser.

---

## Penyimpanan Data (`localStorage`)

| Key | Tipe Data | Deskripsi |
| --- | --- | --- |
| `gymzoneUsers` | Array of Objects | Daftar akun terdaftar dengan properti `{ nama, email, nomor, password }`. |
| `gymzoneCurrentUser` | Object | Sesi pengguna yang sedang login dengan properti `{ nama, email }`. |

---

## Desain & Responsivitas

### Palet Warna

| Elemen | Kode Warna |
| --- | --- |
| Latar belakang utama (`body`) | `#430202` |
| Aksen utama (logo `ZONE`, highlight judul, tombol primer) | `#ffd400` |
| Aksen sekunder (subtitle, titik logo, hover tombol primer) | `#ff5a1f` |
| Label formulir | `#efcf5a` |
| Teks utama | `#ffffff` |
| Teks deskripsi | `#c5c5c5` |
| Teks footer | `#888888` |
| Latar input & tombol form | `#fafafa` |

### Breakpoint

- **Desktop (`> 768px`)**: Hero dua kolom sejajar (`hero-text` dan `hero-image`), footer dua kolom.
- **Tablet & Mobile (`<= 768px`)**: Hero dan footer bertumpuk vertikal, ukuran judul `h1` menjadi `60px`, tinggi minimal gambar `350px`.
- **Layar Kecil (`<= 400px`)**: Ukuran judul `h1` menjadi `48px`, tombol pada halaman utama melebar penuh (`width: 100%`).

---

## Cara Menjalankan

1. **Clone atau unduh repositori ini:**
   ```bash
   git clone <url-repositori>
   cd website-informasi-dan-pendaftaran-kelas-olahraga-gym
   ```
2. **Buka di browser:**
   - Klik dua kali file `index.html`, **atau**
   - Gunakan ekstensi **Live Server** di Visual Studio Code lalu klik *Open with Live Server* pada `index.html`.
3. **Alur uji coba cepat:**
   - Klik **DAFTAR AKUN** → isi formulir → akun tersimpan di `localStorage`.
   - Login menggunakan email dan password yang baru dibuat → otomatis masuk ke `kelas.html`.

> **Catatan:** Koneksi internet diperlukan agar Google Fonts (`Anton`, `Poppins`) dan gambar hero dari Unsplash dapat dimuat.

---

## Catatan Teknis & Rencana Pengembangan

Beberapa bagian pada kode saat ini masih dapat disempurnakan pada pengembangan berikutnya:

- **Handler `#registerForm` (`pendaftaran.html`)**: Formulir pendaftaran kelas belum memiliki event listener `submit` di `script.js` untuk menyimpan data pendaftaran atau menampilkan konfirmasi.
- **Integrasi Parameter Query**: `kelas.html` dan `jadwal.html` mengirim parameter `GET` (`?kelas=...`, `?hari=...`, `?jam=...`) ke `pendaftaran.html`, namun belum dibaca oleh JavaScript untuk mengisi pilihan secara otomatis.
- **Alur Navigasi Kelas → Jadwal**: Form di `kelas.html` saat ini mengarah langsung ke `pendaftaran.html` (melewati `jadwal.html`), sementara tautan kembali di `jadwal.html` mengarah ke `kelas.html` dan di `pendaftaran.html` mengarah ke `jadwal.html`.
- **Konsistensi Kelas Tombol Kembali**: `script.js` mencari elemen `.back-button`, sedangkan seluruh halaman HTML saat ini menggunakan tautan `<a class="back-link">`.
- **Styling Tautan pada Halaman Form**: Kelas `.back-link` dan tautan di dalam `.register-link` belum memiliki aturan warna khusus di `style.css` (mengikuti warna tautan bawaan browser).
- **Keamanan Password**: Data akun saat ini disimpan dalam teks biasa (*plain text*) di `localStorage` karena proyek ini masih berupa prototipe frontend. Untuk penggunaan produksi, diperlukan backend dan hashing password yang aman.
