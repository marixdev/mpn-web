---
title: Pengguna
description: Buat akun panel untuk orang lain dan pilih situs web mana yang boleh dilihat, dikelola, atau dikendalikan sepenuhnya oleh masing-masing pengguna.
---

![The Users page](../../../../assets/screenshots/en/users.png)

Halaman **Users** membuat akun yang digunakan orang lain untuk masuk ke panel. Pengguna hanya melihat situs web yang diberikan kepadanya, dan pada setiap situs web hanya melakukan apa yang diizinkan oleh perannya. Akun administrator yang Anda buat pada [penyiapan awal](/id/setup/) tidak ada dalam daftar ini dan selalu memiliki akses penuh.

## Peran

Setiap situs web yang diberikan kepada pengguna memiliki salah satu dari tiga peran. Setiap peran mencakup semua yang dapat dilakukan peran sebelumnya.

| Peran | Yang dapat dilakukan pengguna pada situs web tersebut |
|---|---|
| **View** | Melihat halaman, file, backup, log, dan aktivitas situs web. Tidak mengubah apa pun. |
| **Manage** | Juga mengubah file, database, cron job, [layanan latar belakang](/id/websites/background/), WordPress, dan email. |
| **Full** | Juga mengubah SSL, vHost, dan SSH, membuka terminal, serta memulihkan backup. |

Halaman tingkat server, seperti Firewall, Services, Security, Users, dan Update, tetap menjadi wewenang administrator.

## Menambahkan pengguna

1. Buka **Add a user**.
2. Masukkan **User name**: huruf kecil, angka, `-` dan `_`, diawali dengan huruf.
3. Masukkan **Password** dua kali. Panjangnya minimal 12 karakter.
4. Klik **Add user**.

Lencana di kanan atas menunjukkan jumlah pengguna yang ada dan jumlah maksimum yang diizinkan.

## Mengubah pengguna

Klik **Settings** pada baris pengguna.

- **Websites and roles**: pilih **No access**, **View**, **Manage**, atau **Full** untuk setiap situs web, lalu klik **Save websites**.
- **Sign-in**: **Set new password** memberikan kata sandi baru kepada pengguna.
- **Access**: **Disable** menghentikan pengguna agar tidak dapat masuk tanpa menghapus akunnya. **Allow database browser** memungkinkan pengguna membuka database browser untuk situs web miliknya. Menonaktifkannya akan mengakhiri sesi panel pengguna. Jendela database browser yang sudah terbuka tetap berfungsi hingga login database sementaranya kedaluwarsa, 30 menit setelah dibuka.
- **Remove user**: ketik nama pengguna untuk konfirmasi, lalu klik **Remove user**.

Apa pun yang dilakukan setiap pengguna dicatat di [log aktivitas](/id/activity/) dengan nama mereka.
