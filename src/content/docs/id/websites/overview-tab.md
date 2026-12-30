---
title: Tab Ringkasan
description: Status, pengaturan PHP/Node.js/Python/Go, dan opsi untuk sebuah website.
---

Buka sebuah website dari halaman [Websites](/websites/) untuk masuk ke tab **Ringkasan**, yaitu tab bawaan pada halaman detail website.

## Ubah jenis situs

Sejak Mini Panel 1.3.9, administrator dapat memilih PHP, Node.js, Python, Go, Statis, atau Reverse proxy dari **Ringkasan → Ubah jenis situs**. Pilih jenis tujuan, klik **Konfigurasi**, isi pengaturan, lalu konfirmasi.

Pasang runtime dan siapkan berkas aplikasi terlebih dahulu. Simpan salinan konfigurasi Nginx kustom lalu reset sebelum beralih. Domain, TLS, akun, berkas, database dan cadangan tetap tersimpan. Jika proses gagal, panel mencoba memulihkan konfigurasi sebelumnya. Deployment otomatis dijeda saat meninggalkan tipe Statis.

## Informasi status

- **Status**: Berjalan / Berhenti (untuk Node.js, Python, dan Go. Situs PHP dan statis selalu "berjalan" karena dilayani oleh nginx/PHP-FPM bersama).
- **Penggunaan disk**: total ukuran direktori home website. Untuk direktori yang sangat besar, panel menampilkan "terlalu besar untuk diukur dengan cepat" agar halaman tidak macet.
- **Sertifikat SSL**: sisa hari, atau "Tidak ada sertifikat".
- **Pencadangan terakhir**: waktu pencadangan berhasil yang paling baru.

## Pengaturan menurut jenis website

### PHP

- **Versi PHP**: beralih dengan cepat di antara versi yang terpasang.
- **Pengaturan umum**: `memory_limit`, `max_execution_time`, `upload_max_filesize`, dan sejenisnya. Panel membatasi setiap website pada pengaturan PHP yang didukung.
- **Pengaturan lainnya**: opsi php.ini yang lebih jarang dipakai, disembunyikan secara bawaan.

### Node.js

- **Versi Node.js**
- **File entri**: path relatif terhadap document root, misalnya `server.js` atau `dist/index.js`.
- **Port aplikasi**: biarkan kosong maka aplikasi mendengarkan pada Unix socket `/run/mpn-app/<website>/app.sock`, yang hanya dapat dijangkau oleh Nginx (bawaan untuk website baru sejak 1.2.0). Path tersebut ada pada variabel lingkungan `SOCKET`, dan `PORT` berisi path yang sama, sehingga `server.listen(process.env.PORT)` di Node.js tetap berfungsi. Masukkan nomor port dan aplikasi mendengarkan pada `127.0.0.1` di `PORT`. Pada AlmaLinux, Rocky Linux, dan CentOS Stream, aplikasi selalu menggunakan port.
- **RAM maksimum**: aplikasi yang melampaui batas ini dihentikan dan dimulai ulang secara otomatis.

### Python

- **Versi Python**
- **File entri**: sebuah path, atau `-m module_name`. Aplikasi berjalan dalam virtualenv milik website itu sendiri (`~/venv`).
- **Port aplikasi**: sama seperti Node.js, kosong berarti Unix socket. Aplikasi Python membaca path dari `SOCKET`, misalnya `gunicorn --bind unix:$SOCKET app:app`.

### Go / biner Linux

- Jalur executable relatif terhadap akar situs, misalnya `app`. Aplikasi harus mendengarkan pada `127.0.0.1` di port dari variabel lingkungan `PORT`; `HOST` juga diatur ke `127.0.0.1`.
- Panel menjalankan executable melalui systemd sebagai akun situs, di akar situs tanpa argumen baris perintah. Nginx meneruskan HTTP ke port TCP yang dialokasikan otomatis (bukan soket Unix).
- Port saat ini ditampilkan di Ikhtisar. Jalur executable dan RAM maksimum dapat diubah; pastikan akun situs dapat menjalankan berkas baru.

### Reverse proxy

- **Alamat upstream**: alamat HTTP/HTTPS tujuan Nginx meneruskan permintaan.

## Document root

Bawaannya `htdocs`. Anda dapat beralih ke subdirektori, misalnya `public` untuk Laravel. Panel membuat direktori tersebut jika belum ada.

## Menerapkan perubahan

Klik **Simpan pengaturan**. Panel membangun ulang konfigurasi dan memvalidasinya sebelum dimuat. Jika validasi gagal (misalnya `nginx -t` melaporkan kesalahan), panel **mempertahankan konfigurasi yang sedang berjalan** dan menampilkan detail kesalahan, sehingga website tidak terganggu.

## Menghapus website

Bagian **Hapus website** berada di bagian bawah tab dan mengharuskan Anda mengetik nama website untuk konfirmasi. Secara bawaan, tindakan ini hanya menghapus konfigurasi dan membatalkan pendaftaran situs dari panel. Centang "Hapus juga akun sistem, direktori home, dan semua file" untuk menghapus semuanya.

## Redis dan Memcached per website

Mulai 1.2.7, pasang dahulu **Redis** atau **Memcached** di halaman **Layanan**. Lalu buka tab **Ringkasan** sebuah website dan aktifkan cache yang dibutuhkan. Pilih nilai memori antara **16 dan 2048 MB**; formulir menggunakan **64 MB** secara bawaan. Panel menampilkan path socket yang akan digunakan aplikasi. Aplikasi atau plugin Anda harus dikonfigurasi untuk terhubung ke socket tersebut; mengaktifkan cache tidak otomatis mengonfigurasi caching pada aplikasi.

Setiap website menjalankan instansnya sendiri di bawah akun sistemnya sendiri, pada Unix socket privat. Instans ini terpisah, bukan cache bersama yang terbuka pada port TCP publik.

Proses cache termasuk dalam `mpn-bg.slice` yang sama dengan worker latar belakang website. Karena itu, memorinya dihitung dalam anggaran gabungan layanan latar belakang (40% RAM server secara bawaan), dan tidak menambah jatah. MariaDB/MySQL, PostgreSQL, dan PHP-FPM tetap berada di luar kumpulan tersebut. Lihat [Layanan latar belakang](/websites/background/) sebelum menentukan ukuran cache pada VPS kecil.

Matikan cache dari tab Ringkasan yang sama ketika situs tidak lagi membutuhkannya.

## WHOIS dan masa berlaku domain

Buka WHOIS di samping tautan situs. Jika registri menyediakan tanggal, panel menampilkan sisa hari dan menyematkan peringatan mulai 30 hari. Aktifkan peringatan Situs Web di Telegram untuk pengingat pada 30, 7, dan 1 hari serta saat kedaluwarsa.

## Kompatibilitas ionCube (1.5.0)

Mini Panel 1.5.0 menampilkan ketersediaan saat memilih PHP dan di ekstensi PHP pada ringkasan situs. Aktivasi hanya setelah pemeriksaan kompatibilitas. Tabel mencatat verifikasi kandidat rilis, bukan jaminan vendor. Pertahankan SELinux enforcing; Alpine masih eksperimental.

PHP tetap dapat digunakan tanpa ionCube. Pilih versi yang kompatibel jika aplikasi membutuhkannya. Loader yang kompatibel tidak ada atau gagal pemeriksaan runtime.

| Sistem operasi | Arsitektur | Terverifikasi (PHP) | Bersyarat / menunggu verifikasi (PHP) | Tidak tersedia (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- Loader PHP 8.0 yang kompatibel tidak disertakan.
- Loader Alpine ARM64 (musl) yang kompatibel tidak disertakan.
- Loader Alpine untuk PHP 5.6 atau 7.0 yang kompatibel tidak disertakan.
- Loader ARM64 lama tidak kompatibel dengan SELinux enforcing pada EL9/10.

