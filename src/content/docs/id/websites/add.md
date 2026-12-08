---
title: Menambahkan website
description: Buat website baru, pilih jenisnya, dan atur pengaturan dasarnya.
---

Dari halaman [Websites](/id/websites/), gulir ke formulir **Add website** di bagian bawah, atau langsung buka `/sites/new`.

![Formulir tambah website dengan kolom nama, jenis, dan domain](../../../../assets/screenshots/en/sites-new.png)

## Kolom yang perlu diisi

- **Name**: huruf kecil, angka, dan tanda hubung, maksimal 31 karakter. Nama ini juga menjadi nama akun sistem (SSH/SFTP) dan nama direktori home.
- **Type**: PHP, Node.js, Python, Static, atau Reverse proxy — lihat detail setiap jenis di [Ikhtisar Websites](/id/websites/).
- **Domain**: satu domain, misalnya `example.com`. Atur `www` dan domain tambahan setelahnya di tab Overview.
- Kolom khusus tiap jenis:
  - **PHP**: versi PHP (hanya versi yang sudah terpasang melalui [Services](/id/services/) yang ditampilkan).
  - **Node.js**: versi Node.js, file entri (misalnya `server.js`).
  - **Python**: versi Python, file entri atau modul (`-m myapp`).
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
5. Untuk Node.js/Python: membuat layanan systemd khusus yang otomatis berjalan bersama server.

Jika ada yang salah (misalnya nama sudah dipakai, atau versi PHP belum terpasang), panel menampilkan kesalahan langsung pada formulir dan tidak membuat apa pun.

## Langkah berikutnya

- Buka website baru untuk melihat [tab Overview](/id/websites/overview-tab/).
- Untuk website PHP, Anda dapat memasang WordPress atau framework PHP langsung dari tab Overview — lihat [WordPress](/id/websites/wordpress/).
- Tambahkan [SSL](/id/websites/ssl/) setelah DNS domain mengarah ke server ini.
