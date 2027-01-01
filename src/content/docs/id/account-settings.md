---
title: Pengaturan akun
description: Ubah kata sandi admin dan aktifkan autentikasi dua faktor (2FA).
---

## Dukungan dan batasan 1.5.0

- Pengaturan akun: TOTP hanya login atau tindakan sensitif yang dipilih, dapat diubah. Peran delegasi tidak berlaku kembali saat situs dibuat ulang. Konfigurasi nginx mentah hanya untuk admin global; tiket browser basis data terbatas dan kedaluwarsa.

![The account settings page](../../../assets/screenshots/id/settings.png)

Buka menu **Account** di bagian atas lalu pilih **Settings**. Halaman ini mengelola kata sandi dan autentikasi dua faktor untuk akun admin.

## Mengubah kata sandi

Masukkan **Current password**, lalu **New password** sebanyak dua kali dan klik **Change password**. Kata sandi baru harus berbeda dari kata sandi saat ini dan panjangnya harus antara panjang minimum yang ditampilkan di halaman dan 256 karakter. Setelah diubah, browser lain yang masuk dengan kata sandi lama akan otomatis keluar.

## Autentikasi dua faktor (2FA)

Selain kata sandi, proses masuk juga memerlukan kode 6 digit dari aplikasi autentikator di ponsel Anda, seperti Google Authenticator, Microsoft Authenticator, atau Authy.

### Mengaktifkan 2FA

1. Klik **Enable 2FA**.
2. Pindai kode QR dengan aplikasi autentikator, atau masukkan **Manual key** ke dalam aplikasi.
3. Masukkan kode 6 digit yang kini ditampilkan lalu klik **Confirm and enable**.

Pada saat berikutnya Anda masuk, masukkan kata sandi Anda diikuti kode enam digit. Setelah terlalu banyak percobaan yang salah, Anda harus masuk kembali dari awal.

### Menonaktifkan 2FA

Ini memerlukan kata sandi sekaligus kode saat ini, sehingga siapa pun yang berhasil menguasai sesi Anda tetap tidak dapat menonaktifkannya.

### Memulihkan akses tanpa autentikator Anda

Masuk ke server melalui SSH dan jalankan perintah yang ditampilkan di halaman Settings untuk menonaktifkan 2FA, lalu masuk hanya dengan kata sandi.

## Memperbarui panel

Pembaruan memiliki halamannya sendiri: klik **Update** di menu utama. Halaman itu menampilkan versi yang sedang berjalan. Klik **Check for updates**; saat rilis baru tersedia, klik **Update**. Lihat [Installation › Updating](/install/#updating) untuk mengetahui cara panel memeriksa tanda tangan dan kembali ke program lama.
