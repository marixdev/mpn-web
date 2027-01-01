---
title: Aplikasi WordPress dan PHP
description: Instal WordPress atau framework PHP, kelola plugin, tema, dan pembaruan.
---

:::note
Profil penuh Alpine (nominal 512 MiB atau lebih) mendukung pengelola WordPress dan aplikasi PHP sekali klik dengan Nginx atau Apache hybrid, PHP native atau hasil kompilasi sesuai versi minimum (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2). PHP 8.1/8.2 memakai modul intl terverifikasi bila diperlukan. Disarankan 1 GiB untuk Composer. PHP lama hanya untuk kompatibilitas; pemeriksaan keamanan dependensi tidak dilewati. SSH/SFTP diaktifkan per situs.
:::

## Menginstal aplikasi

Untuk situs web PHP, baik saat membuatnya ([Menambahkan situs web](/websites/add/)) maupun nanti dari tab Overview, Anda dapat memilih aplikasi yang akan diunduh dan dikonfigurasi oleh panel:

| Code | Document root | Catatan |
|---|---|---|
| **WordPress** | `htdocs` | Menambahkan tab **WordPress** untuk pengelolaan |
| **Laravel** | `public` | Membuat `.env` dan sebuah database |
| **CodeIgniter 4** | `public` | Membuat `.env` dan sebuah database |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Berjalan dalam mode produksi |
| **phpBB** | `htdocs` | Forum. Membuat sebuah database; Anda menyelesaikannya di penginstal phpBB (lihat di bawah) |

Masing-masing memerlukan versi PHP minimum. Jika situs web menggunakan PHP yang lebih lama, panel akan memberi tahu dan Anda dapat mengubah versinya di tab Overview.

- Direktori web harus **kosong**. Panel tidak pernah menimpa file Anda.
- Kode diunduh dari sumber resminya dan diverifikasi dengan checksum.
- Untuk WordPress, masukkan judul, nama admin, email, dan bahasa. Kata sandi admin dibuat secara acak dan ditampilkan **sekali saja** di halaman hasil. Instalasi memakan waktu satu hingga beberapa menit.
- Jika instalasi gagal, panel membersihkan apa yang telah diunduh, situs web tetap ada, dan Anda dapat mencoba lagi dari tab Overview.

Pilih "Empty, I'll upload my own code" untuk mengunggah kode sendiri melalui SFTP atau tab Files.

## phpBB

Panel mengunduh phpBB 3.3.19 dari phpbb.com, memeriksa SHA-256-nya, membuat database, dan menulis konfigurasi nginx yang dibuat khusus untuk phpBB: URL yang rapi melalui `app.php`, PATH_INFO, dan folder `config`, `cache`, `files`, `includes`, `store`, dan `vendor` yang ditolak aksesnya bagi pengunjung.

phpBB menyiapkan dirinya sendiri di penginstalnya, sehingga panel berhenti satu langkah lebih awal dibandingkan WordPress:

1. Halaman hasil menampilkan nama database, pengguna, dan kata sandi. Simpanlah.
2. Buka `http://your-domain/install/`. Pada langkah database pilih **MySQL with MySQLi**, server `localhost`, port dikosongkan, serta nama, pengguna, dan kata sandi dari halaman hasil.
3. Selesaikan penginstal dan buat administrator.

Dalam waktu satu menit setelah administrator dibuat, panel menghapus lokasi `/install/` dari nginx dan menghapus folder `install`. Sampai saat itu, tab Overview menampilkan tautan ke penginstal.

## Tab WordPress

Hanya tersedia untuk situs web yang WordPress-nya diinstal oleh panel. Panel menjalankan WP-CLI sebagai akun milik situs web itu sendiri, sehingga file selalu memiliki pemilik yang benar. [Cadangkan](/websites/backups/) sebelum memperbarui.

- **Versi**, alamat, dan tautan **Open wp-admin**. Ketika rilis yang lebih baru tersedia, tombol **Update to x.y.z** muncul.
- **Instal plugin atau tema**: cari di wordpress.org dan klik **Install**, atau masukkan nama paket (slug) seperti `contact-form-7`. Hanya menginstal dari wordpress.org.
- **Plugin** dan **Tema** yang terinstal: lihat versi dan statusnya, serta **Activate / Deactivate / Update / Delete**. Menghapus juga menghapus file item tersebut.
