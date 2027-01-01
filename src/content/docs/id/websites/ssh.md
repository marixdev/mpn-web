---
title: SSH/SFTP
description: Aktifkan login SSH/SFTP, atur ulang kata sandi, dan pulihkan kunci panel.
---

:::note
Pada Alpine, penginstal WordPress mendukung PHP native 8.3–8.5. Penginstal aplikasi lain dan pengelola WordPress belum didukung pada Alpine 1.5.0. SSH/SFTP diaktifkan terpisah per situs.
:::

SSH/SFTP adalah kartu di tab [Overview](/websites/overview-tab/), bukan tab tersendiri. Alamat lama `/sites/<name>/ssh` masih berfungsi dan mengarahkan ke Overview.

Gunakan kartu ini untuk mengunggah file dan mengelola situs web dari command line atau perangkat lunak SFTP.

## Detail koneksi

Kartu ini menampilkan **Host**, **Port**, **Account**, dan **State** (On / Off). Klik sebuah kolom untuk menyalin nilainya.

## Mengaktifkan login

Klik **Enable login**. Panel membuat kata sandi acak dan menampilkannya **hanya sekali** di halaman hasil. Panel tidak menyimpannya di mana pun, jadi salin segera.

## Mengatur ulang kata sandi

**Reset password** langsung menghentikan fungsi kata sandi lama. Perangkat lunak SFTP dan siapa pun yang memakai akun ini harus memasukkan kata sandi baru, yang juga hanya ditampilkan sekali.

## Menonaktifkan login

**Disable login** mengunci kata sandi: akun tidak dapat lagi masuk melalui SSH atau SFTP. Situs web tetap berjalan. Mengaktifkan login lagi akan membuat kata sandi baru.

Selama login nonaktif, [Terminal](/websites/terminal/) dan pengelola file panel juga tidak tersedia.

## Kunci panel

Terminal dan pengelola file masuk menggunakan kunci terpisah, sehingga tidak memerlukan kata sandi di atas. Kunci ini menunjukkan salah satu dari tiga status:

- **Can sign in**: normal.
- **Cannot sign in, restore it**: klik **Restore key** dan panel memasang ulang kunci tersebut.
- **Not checked**.
