# Product Requirements Document (PRD) : Worknerve SvelteKit Migration

## 1. Ringkasan Eksekutif

Worknerve adalah sistem manajemen alur kerja, infrastruktur, dan keamanan yang digunakan untuk mengelola tugas, server, aplikasi, dan kredensial rahasia secara terpusat. Proyek ini akan dimigrasikan ke kerangka kerja SvelteKit untuk meningkatkan performa web, efisiensi reaktivitas, dan pengalaman pengembang. Selain memigrasikan fitur yang sudah ada, pembaruan ini juga mencakup penambahan sistem pencatatan terpadu untuk menyimpan log proyek maupun catatan pribadi.

## 2. Tujuan Proyek

- Memigrasikan seluruh antarmuka dan logika sistem ke SvelteKit.
- Mengadopsi standar modern antarmuka pengguna dengan mengikuti referensi tampilan @/ui-reference.webp.
- Mengintegrasikan manajemen database PostgreSQL dengan skema relasional yang optimal.
- Menambahkan fungsionalitas manajemen catatan (Notes) yang dapat berdiri sendiri sebagai catatan pribadi atau dihubungkan secara spesifik ke suatu entitas (server atau aplikasi).

## 3. Cakupan Fitur Utama

### A. Manajemen Autentikasi dan Keamanan Pengguna

Fitur ini menangani akses masuk pengguna dan pengamanan data berlapis.

- Pengguna memiliki profil yang memuat identitas dasar (email dan nama) beserta kata sandi untuk masuk.
- Sistem keamanan tambahan berupa PIN Kredensial untuk memberikan lapisan otorisasi ekstra sebelum pengguna dapat melihat data sensitif.
- Fitur penguncian kredensial yang dapat diaktifkan atau dinonaktifkan oleh pengguna untuk melindungi privasi data.

### B. Manajemen Tugas (Task Management)

Modul untuk pelacakan pekerjaan yang harus diselesaikan pengguna.

- Setiap tugas memiliki judul wajib, deskripsi opsional, dan terhubung langsung dengan satu pengguna.
- Tugas dikategorikan berdasarkan tingkat urgensi (Rendah, Menengah, Tinggi, Kritis).
- Tugas memiliki status perkembangan yang dinamis (Menunggu, Berlangsung, Terhambat, Selesai, Dibatalkan).
- Sistem memastikan tidak ada duplikasi judul tugas untuk pengguna yang sama dalam waktu bersamaan.

### C. Manajemen Infrastruktur Server

Modul penyimpanan informasi server atau peladen yang dikelola.

- Pencatatan detail server meliputi nama, alamat IP, dan keterangan server.
- Setiap server dapat memiliki banyak aplikasi yang berjalan di dalamnya.
- Server terhubung dengan pengguna yang bertindak sebagai pengelolanya.

### D. Manajemen Aplikasi Proyek

Modul pemantauan layanan atau aplikasi yang dikerjakan atau dihosting.

- Pencatatan nama proyek, deskripsi, logo, serta tautan publik URL.
- Pencatatan nomor _port_ spesifik tempat aplikasi tersebut berjalan.
- Aplikasi dapat dihubungkan ke server tertentu tempat aplikasi tersebut di-_deploy_.

### E. Brankas Kredensial (Credential Vault)

Penyimpanan aman untuk variabel lingkungan, token, atau kata sandi layanan.

- Penyimpanan pasangan kunci (key) dan nilai rahasia (value) dengan tambahan deskripsi fungsionalitas.
- Kredensial sangat fleksibel karena dapat dihubungkan ke tingkatan Server, tingkatan Aplikasi, atau hanya sekadar kredensial umum milik pengguna.

### F. Manajemen Catatan (Fitur Baru)

Ruang kerja teks untuk kebutuhan dokumentasi.

- **Catatan Pribadi**: Ruang bagi pengguna untuk menulis draf ide, _to do list_ lepas, atau jurnal yang tidak terikat pada entitas teknis manapun.
- **Catatan Proyek**: Catatan yang direlasikan secara khusus ke suatu Aplikasi atau Server untuk menyimpan log pembaruan, arsitektur layanan, atau panduan penyelesaian masalah.
- **Sistem Penanda**: Catatan memiliki format teks kaya (Rich Text/Markdown) dan indikator waktu pembuatan untuk mempermudah pelacakan.

## 4. Kebutuhan Skema Database

Untuk mendukung fungsionalitas di atas, desain arsitektur data harus mencakup entitas berikut:

- **Entitas Pengguna (User)**: Menyimpan kredensial akses utama, PIN rahasia, dan bertindak sebagai pusat relasi yang menguasai semua data (Tugas, Server, Aplikasi, Kredensial, dan Catatan).
- **Entitas Tugas (Task)**: Menyimpan detail pekerjaan, tenggat waktu (lewat _timestamps_), status, serta metrik urgensi.
- **Entitas Server**: Menyimpan metadata mesin (Nama, IP) dan bertindak sebagai induk (parent) dari berbagai aplikasi atau kredensial server.
- **Entitas Aplikasi**: Menjadi representasi proyek perangkat lunak, bernaung di bawah Server, memiliki identitas _Port_ tersendiri, dan membawahi kredensial tingkat proyek.
- **Entitas Kredensial**: Tabel dengan relasi opsional (Nullable Relations). Kredensial bisa terikat hanya pada pengguna, terikat pada server spesifik, atau terikat pada aplikasi spesifik.
- **Entitas Catatan (Note - Skema Baru)**: Membutuhkan atribut untuk judul, konten teks, serta relasi _Foreign Key_ opsional ke entitas Server dan Aplikasi. Jika relasi tersebut kosong, maka catatan akan diklasifikasikan sebagai Catatan Pribadi.

## 5. Kebutuhan Antarmuka dan Pengalaman Pengguna (UI/UX)

- **Desain Visual**: Antarmuka harus bersih dan modern, menggunakan tata letak _Bento Grid_ untuk dasbor utama agar pengguna dapat memantau Tugas, metrik Server, dan Catatan dalam satu layar.
- **Keamanan Pandangan**: Nilai dari entitas Kredensial harus disembunyikan (_masked_) secara bawaan, dan hanya ditampilkan setelah pengguna memasukkan PIN Kredensial melalui _modal dialog_ otorisasi.
- **Manajemen Catatan**: Tampilan antarmuka pemisahan (tab) antara Catatan Pribadi dan Catatan Proyek. Untuk catatan proyek, antarmuka dapat diletakkan di dalam halaman detail masing masing Aplikasi atau Server.
