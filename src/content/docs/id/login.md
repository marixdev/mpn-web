---
title: Masuk
description: Masuk ke panel, termasuk dengan autentikasi dua faktor.
---

Setelah Anda memiliki [akun](/id/setup/), buka `https://<vps-ip>:2610/login`.

![Login page with username and password fields](../../../assets/screenshots/en/login.png)

## Masuk secara reguler

Masukkan nama pengguna dan kata sandi Anda, lalu klik **Sign in**.

Setelah terlalu banyak percobaan yang gagal, panel akan memblokir sementara upaya masuk dari alamat IP Anda selama beberapa puluh detik — perlindungan bawaan terhadap tebakan kata sandi, tanpa perlu jail fail2ban terpisah untuk halaman login itu sendiri (fail2ban tetap digunakan di [halaman Keamanan](/id/security/) untuk SSH).

## Masuk dengan autentikasi dua faktor (2FA)

Jika Anda telah mengaktifkan 2FA di [Pengaturan akun](/id/account-settings/), setelah memasukkan kata sandi yang benar, panel akan menampilkan langkah tambahan yang meminta kode 6 digit dari aplikasi autentikator Anda (Google Authenticator, Authy...).

Langkah ini memiliki batas waktu: jika Anda menunggu terlalu lama atau memasukkan kode yang salah terlalu banyak kali, sesi masuk akan kedaluwarsa — Anda harus memasukkan kata sandi lagi dari awal.

## Lupa kata sandi

Mini Panel tidak memiliki alur email "lupa kata sandi", karena panel tidak memerlukan server email. Untuk mengatur ulang kata sandi Anda jika Anda terkunci, masuk melalui SSH ke VPS sebagai root dan jalankan:

```bash
mpn web passwd
```

Perintah ini meminta nama pengguna dan kata sandi baru langsung di terminal, dan menimpa akun yang ada.
