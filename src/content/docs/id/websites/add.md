---
title: Menambahkan website
description: Buat website baru, pilih jenisnya, dan atur pengaturan dasarnya.
---

## Dukungan dan batasan 1.5.0

- RAM minimal 256 MiB; 512 MiB disarankan. Pada 256 MiB: situs statis, reverse proxy, PHP dan CLI SQLite; pengelolaan basis data, layanan berat serta aplikasi latar disembunyikan. 128 MiB tidak didukung resmi.
- Alpine Linux 3.25 (amd64/arm64) memakai OpenRC dan paket musl asli. HTTPS panel tetap di 2610; publikasi web (80/443) aktif secara bawaan, SSH/SFTP terpisah. MySQL dan PageSpeed tidak tersedia di Alpine; MariaDB, PostgreSQL dan Valkey (protokol Redis) tersedia pada profil lengkap.
- PHP 5.6, 7.0–7.4, 8.0–8.5 dan Node.js 18/20/22/24/26; versi lama hanya untuk kompatibilitas. Ikhtisar situs → ekstensi PHP: sakelar per situs; ionCube disiapkan bila kompatibel dan nonaktif hingga diaktifkan. Modul bawaan atau tidak tersedia tidak dapat diubah.

Dari halaman [Websites](/websites/), gulir ke formulir **Add website** di bagian bawah, atau langsung buka `/sites/new`.

![Menambahkan website — PHP, Node.js, Python, Go, Statis, Proxy balik](../../../../assets/screenshots/id/sites-new.png)

## Kolom yang perlu diisi

- **Name**: huruf kecil, angka, dan tanda hubung, maksimal 31 karakter. Nama ini juga menjadi nama akun sistem (SSH/SFTP) dan nama direktori home.
- **Type**: PHP, Node.js, Python, Go / biner Linux, Static, atau Reverse proxy — lihat detail setiap jenis di [Ikhtisar Websites](/websites/).
- **Domain**: satu domain, misalnya `example.com`. Atur `www` dan domain tambahan setelahnya di tab Overview.
- Kolom khusus tiap jenis:
  - **PHP**: versi PHP (hanya versi yang sudah terpasang melalui [Services](/services/) yang ditampilkan).
  - **Node.js**: versi Node.js, file entri (misalnya `server.js`).
  - **Python**: versi Python, file entri atau modul (`-m myapp`).
  - **Go / biner Linux**: Jalur executable relatif terhadap akar situs, misalnya `app`. Aplikasi harus mendengarkan pada `127.0.0.1` di port dari variabel lingkungan `PORT`; `HOST` juga diatur ke `127.0.0.1`.
  - **Reverse proxy**: alamat upstream (HTTP atau HTTPS) tujuan penerusan permintaan.

## Akun SSH/SFTP

Setiap website mendapatkan akun sistemnya sendiri. Kosongkan kata sandi agar panel membuatkannya secara acak, atau ketik sendiri (12–64 karakter, tanpa spasi, tanda kutip, atau backtick).

:::caution
Kata sandi hanya muncul **satu kali**, di halaman hasil tepat setelah pembuatan. Panel tidak menyimpannya di mana pun — salin dan simpan segera.
:::

## Setelah membuat

Klik **Create and apply**. Panel akan:

1. Membuat akun sistem (jika belum ada).
2. Membuat direktori home dan direktori web (`htdocs`, atau direktori yang Anda tentukan).
3. Membuat konfigurasi Nginx dan langsung menerapkannya (`nginx -t` dijalankan sebelum reload).
4. Untuk PHP: menyiapkan pool PHP-FPM khusus untuk website tersebut.
5. Untuk Node.js/Python/Go: membuat layanan systemd khusus yang otomatis berjalan bersama server.

Jika ada yang salah (misalnya nama sudah dipakai, atau versi PHP belum terpasang), panel menampilkan kesalahan langsung pada formulir dan tidak membuat apa pun.

## Deploy executable Go atau Linux

Sejak Mini Panel 1.3.8, pilih jenis ini untuk aplikasi HTTP yang sudah dikompilasi; panel tidak mengompilasi kode sumber.

1. Build executable untuk arsitektur Linux server (amd64 untuk x86-64, arm64 untuk ARM64). Unggah ke akar situs dengan pengelola berkas dan beri akun situs izin eksekusi, misalnya `0700`.
2. Buka Ikhtisar dan klik Terapkan untuk memulai layanan. Jika gagal, periksa Log → Aplikasi. Arahkan domain ke server lalu terbitkan sertifikat pada tab SSL.

Panel menjalankan executable melalui systemd sebagai akun situs, di akar situs tanpa argumen baris perintah. Nginx meneruskan HTTP ke port TCP yang dialokasikan otomatis (bukan soket Unix).

## Langkah berikutnya

- Buka website baru untuk melihat [tab Overview](/websites/overview-tab/).
- Untuk website PHP, Anda dapat memasang WordPress atau framework PHP langsung dari tab Overview — lihat [WordPress](/websites/wordpress/).
- Tambahkan [SSL](/websites/ssl/) setelah DNS domain mengarah ke server ini.
