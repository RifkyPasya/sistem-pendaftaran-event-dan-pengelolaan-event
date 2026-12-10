<div align="center">

# 🎟️ EVORIA

**Discover Events, Create Experiences.**

[🎨 Desain UI/UX – Figma](https://www.figma.com/design/rzquSfKsTYmPTbzzDsZiM3/Sistem-Pendaftaran-dan-Pengelolaan-Event?node-id=0-1&t=zhK5nr6DQAhENOVp-1)

[📚 Dokumentasi Proyek – GitHub](https://github.com/RifkyPasya/sistem-pendaftaran-event-dan-pengelolaan-event)

</div>
Platform pencarian dan pendaftaran event berbasis web yang mengintegrasikan kebutuhan peserta dan penyelenggara dalam satu aplikasi. EVORIA menyediakan fitur eksplorasi event, informasi detail kegiatan, pendaftaran online, serta pengelolaan event dan data peserta melalui hak akses yang berbeda untuk **Peserta** dan **Admin**.

Dibangun menggunakan **React.js** dan **Vite** pada sisi frontend, serta **PHP Native** dan **MySQL** pada sisi backend. Kombinasi teknologi ini digunakan untuk menghadirkan aplikasi web yang responsif, interaktif, dan terintegrasi dengan pengelolaan data melalui database.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
---
## 🌟 Tentang EVORIA
---
**EVORIA** adalah platform digital untuk menemukan, mendaftar, dan mengelola berbagai event dalam satu tempat. Dirancang untuk peserta yang ingin menemukan kegiatan menarik serta penyelenggara yang membutuhkan kemudahan dalam mengelola informasi event dan data pendaftar.

### Apa Arti EVORIA?

Nama **EVORIA** terinspirasi dari kata *Event* dan *Euphoria*. Keduanya menggambarkan semangat dalam menemukan berbagai kegiatan dan menciptakan pengalaman yang berkesan.

EVORIA merepresentasikan sebuah ruang digital yang menghubungkan peserta dengan berbagai kesempatan untuk berpartisipasi dalam event.

> **Discover Events, Create Experiences.**

### Kenapa EVORIA?

- 🔎 **Mudah Menemukan Event** — jelajahi berbagai event dan temukan informasi kegiatan yang sesuai dengan minat.
- 📝 **Pendaftaran Online** — lakukan pendaftaran event secara langsung melalui aplikasi tanpa proses manual.
- 📋 **Pengelolaan Terintegrasi** — admin dapat menambahkan, mengubah, dan menghapus informasi event dalam satu platform.
---
## ✨ Fitur Lengkap
---
### 🎟️ Fitur Peserta

Fitur yang disediakan untuk membantu peserta menemukan event dan mengelola pendaftaran:

- **Dashboard Peserta** — halaman utama untuk melihat informasi dan event yang tersedia.
- **Explore Events** — jelajahi berbagai event yang telah dipublikasikan.
- **Detail Event** — lihat informasi lengkap mengenai deskripsi, tanggal, lokasi, kuota, dan penyelenggara event.
- **Pendaftaran Event** — daftarkan diri ke event secara online melalui formulir pendaftaran.
- **Validasi Pendaftaran** — sistem memeriksa pendaftaran ganda dan ketersediaan kuota event.
- **My Events** — lihat daftar event yang telah didaftarkan.
- **Pembatalan Pendaftaran** — batalkan pendaftaran event yang sudah diikuti.

### 👑 Fitur Admin

Fitur yang disediakan untuk membantu admin mengelola event dan memantau peserta:

- **Dashboard Admin** — halaman utama untuk mengakses pengelolaan event.
- **Manajemen Event** — lihat dan kelola daftar event yang tersedia.
- **Tambah Event** — buat event baru dengan mengisi informasi kegiatan dan penyelenggara.
- **Edit Event** — perbarui informasi event yang telah dibuat.
- **Hapus Event** — hapus event yang sudah tidak diperlukan.
- **Detail Event** — lihat informasi lengkap mengenai event yang dikelola.
- **Data Peserta** — lihat daftar peserta yang telah terdaftar pada setiap event.
- **Informasi Jumlah Peserta** — pantau jumlah pendaftar berdasarkan event.

### 🔐 Autentikasi & Hak Akses

- **Login** — masuk ke aplikasi menggunakan akun yang telah terdaftar.
- **Registrasi Akun** — buat akun baru sebagai peserta.
- **Pemisahan Hak Akses** — sistem membedakan akses Peserta dan Admin.
- **Logout** — keluar dari akun dengan konfirmasi sebelum mengakhiri sesi.
- 👥 **Manajemen Peserta** — memudahkan admin melihat dan memantau data peserta yang telah mendaftar.
- 📅 **Informasi Event Terpusat** — informasi tanggal, lokasi, kuota, dan penyelenggara tersedia dalam detail event.
- 🔄 **Dua Hak Akses** — menyediakan pengalaman penggunaan yang berbeda sesuai peran Peserta dan Admin.
---
## 🛠️ Tech Stack
---
EVORIA dibangun menggunakan kombinasi teknologi frontend dan backend yang saling terintegrasi. **React.js** digunakan untuk membangun antarmuka aplikasi yang interaktif, sementara **PHP Native** menangani proses pengolahan data dan komunikasi dengan database MySQL.

### Backend

| **Teknologi** | **Fungsi** |
|---|---|
| **PHP Native** | Bahasa pemrograman untuk membangun backend dan menangani logika aplikasi. |
| **MySQL** | Database relasional untuk menyimpan data pengguna, event, dan pendaftaran. |
| **XAMPP** | Lingkungan server lokal untuk menjalankan PHP dan MySQL selama pengembangan. |

### Frontend

| **Teknologi** | **Fungsi** |
|---|---|
| **React.js** | Library JavaScript untuk membangun antarmuka aplikasi berbasis komponen. |
| **Vite** | Build tool dan development server untuk menjalankan aplikasi React. |
| **JavaScript (ES6+)** | Bahasa pemrograman untuk mengatur interaksi dan logika pada frontend. |
| **CSS3** | Mengatur tampilan, layout, dan responsivitas antarmuka aplikasi. |
| **React Router** | Mengatur navigasi dan perpindahan halaman berdasarkan URL. |
| **Inter Font** | Tipografi yang digunakan untuk menjaga tampilan aplikasi tetap konsisten dan mudah dibaca. |

### Arsitektur

EVORIA menggunakan arsitektur client-server. Frontend React berkomunikasi dengan backend PHP melalui HTTP Request dan pertukaran data berformat JSON. Backend kemudian memproses permintaan dan berinteraksi dengan database MySQL.

```text
┌────────────────────────┐
│                        │
│       Browser          │
│    React + Vite        │
│      (Frontend)        │
│                        │
└───────────┬────────────┘
            │
            │ HTTP Request
            │ JSON Response
            ▼
┌────────────────────────┐
│                        │
│      PHP Native        │
│       (Backend)        │
│        REST API        │
│                        │
└───────────┬────────────┘
            │
            │ SQL Query
            ▼
┌────────────────────────┐
│                        │
│        MySQL           │
│       Database         │
│                        │
└────────────────────────┘
```

- **Frontend** menampilkan halaman aplikasi dan mengirimkan permintaan ke backend melalui API.
- **Backend** memproses permintaan, menjalankan logika aplikasi, dan mengelola komunikasi dengan database.
- **Database** menyimpan informasi pengguna, event, dan data pendaftaran.
- **Komunikasi Data** menggunakan format JSON untuk pertukaran data antara frontend dan backend.
---
## 🚀 Cara Menggunakan
---
### Untuk Peserta

1. **Registrasi Akun** — buat akun baru melalui halaman registrasi.
2. **Login** — masuk menggunakan email dan password yang telah terdaftar.
3. **Jelajahi Event** — buka halaman Explore Events untuk melihat event yang tersedia.
4. **Lihat Detail Event** — pilih event untuk mengetahui informasi lengkap mengenai kegiatan.
5. **Daftar Event** — isi formulir pendaftaran dengan data diri yang diperlukan.
6. **Kelola Pendaftaran** — buka halaman My Events untuk melihat atau membatalkan pendaftaran event.

### Untuk Admin / Developer

1. **Login Admin** — masuk menggunakan akun admin yang telah disediakan.
2. **Buka Dashboard** — akses Dashboard Admin untuk memulai pengelolaan aplikasi.
3. **Kelola Event** — buka Manage Events untuk melihat daftar event.
4. **Tambah atau Edit Event** — masukkan informasi event baru atau perbarui informasi yang sudah ada.
5. **Kelola Data Peserta** — lihat data peserta yang telah mendaftar pada event.
6. **Hapus Event** — hapus event yang sudah tidak diperlukan.
7. **Pengembangan Aplikasi** — lakukan pemeliharaan, perbaikan, atau pengembangan fitur melalui kode program EVORIA.
---
## 📋 Persyaratan Sistem
---
- **Node.js** — diperlukan untuk menjalankan frontend React dan Vite. [Download](https://nodejs.org/)
- **npm** — digunakan untuk mengelola dependency frontend (biasanya sudah termasuk saat instalasi Node.js).
- **PHP** — diperlukan untuk menjalankan backend PHP Native.
- **MySQL / MariaDB** — digunakan sebagai sistem database.
- **XAMPP** — menyediakan Apache dan MySQL untuk menjalankan backend secara lokal. [Download](https://www.apachefriends.org/)
- **Browser** modern — Chrome, Firefox, Edge, atau browser berbasis Chromium lainnya.
- **Code Editor** — disarankan menggunakan Visual Studio Code untuk mengelola kode program.
---
## ⚙️ Instalasi Cepat

---

### 1. Clone Repository

Clone repository ke komputer:

```bash
git clone https://github.com/RifkyPasya/sistem-pendaftaran-event-dan-pengelolaan-event.git
```

### 2. Persiapan Backend

1. Salin folder `Source Code` ke direktori `htdocs` pada XAMPP.
2. Jalankan **Apache** dan **MySQL** melalui XAMPP Control Panel.
3. Buka phpMyAdmin melalui `http://localhost/phpmyadmin`.
4. Buat database baru dengan nama `db_evoria`.
5. Pilih database tersebut, kemudian import file `Database/db_evoria.sql` dari hasil clone repository.
6. Periksa konfigurasi koneksi database pada `api/koneksi.php`. Sesuaikan host, username, password, dan nama database jika diperlukan.
7. Pastikan alamat API pada frontend sudah sesuai dengan lokasi folder aplikasi di `htdocs`.

### 3. Instalasi Frontend

Buka terminal pada folder `Source Code` yang berisi file `package.json`, kemudian jalankan:

```bash
npm install
```

### 4. Menjalankan Aplikasi

Jalankan frontend menggunakan perintah:

```bash
npm run dev
```

Setelah Vite berjalan, buka alamat berikut melalui browser:

```text
http://localhost:5173
```

Pastikan Apache dan MySQL tetap berjalan agar frontend dapat berkomunikasi dengan backend PHP dan database.

### 5. Login Aplikasi

- **Peserta:** Buat akun terlebih dahulu melalui halaman registrasi.
- **Admin:** Login menggunakan akun admin yang telah disiapkan untuk aplikasi EVORIA.
---
## 📁 Struktur Proyek
---
```text
evoria/
├── api/                              # Backend PHP dan REST API
│   ├── cancel_registration.php       # Membatalkan pendaftaran event
│   ├── create_admin.php              # Membuat akun admin
│   ├── create_event.php              # Menambahkan event
│   ├── delete_event.php              # Menghapus event
│   ├── get_events.php                # Mengambil data event
│   ├── get_my_events.php             # Mengambil event peserta
│   ├── get_participants.php          # Mengambil data peserta
│   ├── koneksi.php                   # Koneksi database
│   ├── login.php                     # Proses login
│   ├── register_event.php            # Pendaftaran event
│   ├── register.php                  # Registrasi akun
│   └── update_event.php              # Memperbarui data event
│
├── public/                           # Aset publik
│
├── src/                              # Source code frontend React
│   ├── assets/                       # Aset gambar dan ikon
│   │   ├── evoria-ikon-mirip-b.svg
│   │   └── eye.svg
│   │
│   ├── components/                   # Komponen yang digunakan bersama
│   │   ├── NotificationModal.jsx
│   │   ├── SidebarAdmin.jsx
│   │   └── SidebarPeserta.jsx
│   │
│   ├── pages/                        # Halaman aplikasi
│   │   ├── CreateEvent.jsx
│   │   ├── DashboardAdmin.jsx
│   │   ├── DashboardPeserta.jsx
│   │   ├── DetailEventAdmin.jsx
│   │   ├── DetailEventPeserta.jsx
│   │   ├── EditEvent.jsx
│   │   ├── ExploreEvents.jsx
│   │   ├── Login.jsx
│   │   ├── ManageEvents.jsx
│   │   ├── MyEvents.jsx
│   │   ├── ParticipantData.jsx
│   │   ├── Register.jsx
│   │   └── RegisterEventPeserta.jsx
│   │
│   ├── styles/                       # File CSS aplikasi
│   │   ├── auth.css
│   │   ├── create-event.css
│   │   ├── dashboard-admin.css
│   │   ├── dashboard-peserta.css
│   │   ├── detail-event-admin.css
│   │   ├── detail-event-peserta.css
│   │   ├── edit-event.css
│   │   ├── explore-events.css
│   │   ├── global.css
│   │   ├── manage-events.css
│   │   ├── my-events.css
│   │   ├── notification-modal.css
│   │   ├── participant-data.css
│   │   ├── register-event-peserta.css
│   │   └── register.css
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore                        # File yang diabaikan Git
├── eslint.config.js                  # Konfigurasi ESLint
├── index.html                        # Halaman utama frontend
├── package-lock.json                 # Dependency lock file
├── package.json                      # Konfigurasi dan dependencies
├── README.md                         # Dokumentasi proyek
└── vite.config.js                    # Konfigurasi Vite
```

**Keterangan:**
- **api/** berisi file PHP untuk menangani proses autentikasi, pengelolaan event, dan pendaftaran peserta.
- **src/components/** berisi komponen antarmuka yang digunakan kembali.
- **src/pages/** berisi halaman-halaman utama aplikasi untuk Peserta dan Admin.
- **src/styles/** berisi file CSS untuk mengatur tampilan setiap halaman dan komponen.
- **public/** menyimpan aset publik aplikasi.
- **package.json** mengatur dependencies dan perintah untuk menjalankan frontend.
- **vite.config.js** menyimpan konfigurasi Vite.
---
## 🔌 API Overview
---
EVORIA menyediakan sejumlah endpoint berbasis **PHP Native** untuk menghubungkan frontend React dengan database MySQL. Endpoint digunakan untuk menangani proses autentikasi, pengelolaan event, dan pendaftaran peserta.

### Contoh Endpoint Utama

| **Kategori** | **Endpoint** | **Fungsi** |
|---|---|---|
| **Autentikasi** | `login.php` | Memproses login pengguna. |
| **Autentikasi** | `register.php` | Mendaftarkan akun peserta baru. |
| **Autentikasi** | `create_admin.php` | Membuat akun admin. |
| **Event** | `get_events.php` | Mengambil daftar event. |
| **Event** | `create_event.php` | Menambahkan event baru. |
| **Event** | `update_event.php` | Memperbarui informasi event. |
| **Event** | `delete_event.php` | Menghapus event. |
| **Pendaftaran** | `register_event.php` | Memproses pendaftaran peserta ke event. |
| **Pendaftaran** | `get_my_events.php` | Mengambil daftar event yang didaftarkan peserta. |
| **Pendaftaran** | `cancel_registration.php` | Membatalkan pendaftaran event. |
| **Peserta** | `get_participants.php` | Mengambil data peserta yang terdaftar pada event. |

### Format Endpoint

Endpoint diakses melalui direktori `api/` pada server lokal XAMPP.

Contoh:

```text
http://localhost/Evoria%20New/evoria/api/get_events.php
```

### Komunikasi Data

- **Frontend:** React mengirimkan HTTP Request ke endpoint PHP.
- **Backend:** PHP memproses permintaan dan menjalankan query ke database MySQL.
- **Response:** Backend mengirimkan hasil pemrosesan dalam format JSON untuk digunakan oleh frontend.
---
## 🔒 Keamanan
---
EVORIA menerapkan beberapa mekanisme keamanan untuk menjaga akun pengguna dan proses pengelolaan data aplikasi:

- ✅ **Password Hashing** — menggunakan algoritma bcrypt melalui fungsi `password_hash()` PHP untuk menyimpan password dalam bentuk hash.
- ✅ **Password Verification** — menggunakan fungsi `password_verify()` untuk memverifikasi password saat proses login.
- ✅ **Autentikasi Pengguna** — pengguna harus login menggunakan akun yang telah terdaftar untuk mengakses aplikasi.
- ✅ **Role-Based Access Control** — membedakan hak akses Peserta dan Admin sesuai peran masing-masing.
- ✅ **Validasi Registrasi** — memvalidasi data akun sebelum proses registrasi disimpan.
- ✅ **Validasi Pendaftaran Event** — mencegah peserta melakukan pendaftaran ganda pada event yang sama.
- ✅ **Validasi Kuota Event** — memeriksa ketersediaan kuota sebelum menerima pendaftaran peserta.
- ✅ **Konfirmasi Logout** — memberikan konfirmasi sebelum pengguna keluar dari akun.
---
## 🙏 Kredit
---
EVORIA dikembangkan dengan memanfaatkan berbagai teknologi dan sumber daya open-source:

- [**React.js**](https://react.dev/) — Library JavaScript untuk membangun antarmuka aplikasi.
- [**Vite**](https://vite.dev/) — Build tool dan development server untuk frontend.
- [**React Router**](https://reactrouter.com/) — Mengatur navigasi dan routing aplikasi.
- [**PHP**](https://www.php.net/) — Bahasa pemrograman untuk pengembangan backend.
- [**MySQL**](https://www.mysql.com/) — Sistem manajemen database.
- [**Inter Font**](https://fonts.google.com/specimen/Inter) — Tipografi yang digunakan dalam antarmuka aplikasi.
---
📞 Kontak
---
Author:
- M Rifky Abdillah Pasya - 202343501585
- Aftaril Fadwa - 202343501626
- Viona Sari Bachtiar - 202343501632
---
<div align="center">

# 🎟️ EVORIA
---
**Discover Events, Create Experiences.**
### ⭐ Jika proyek ini bermanfaat, jangan lupa berikan bintang di GitHub!
**Dibuat menggunakan React.js, PHP Native, dan MySQL.**
</div>
