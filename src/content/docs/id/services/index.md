---
title: Layanan
description: Mulai, hentikan, muat ulang, dan instal komponen yang dikelola Mini Panel.
---

## Dukungan dan batasan 1.5.0

- RAM minimal 256 MiB; 512 MiB disarankan. Pada 256 MiB: situs statis, reverse proxy, PHP dan CLI SQLite; pengelolaan basis data, layanan berat serta aplikasi latar disembunyikan. 128 MiB tidak didukung resmi.
- Alpine Linux 3.25 (amd64/arm64) memakai OpenRC dan paket musl asli. HTTPS panel tetap di 2610; publikasi web (80/443) aktif secara bawaan, SSH/SFTP terpisah. MySQL tidak tersedia di Alpine; MariaDB, PostgreSQL dan Valkey (protokol Redis) tersedia pada profil lengkap.
- Nginx 1.30.9 di semua keluarga. PageSpeed pada Debian/Ubuntu, EL, dan Alpine amd64/arm64 dengan profil memori lengkap (nominal 512 MiB atau lebih); ModSecurity opsional. Pertahankan SELinux enforcing.
- PHP 5.6, 7.0–7.4, 8.0–8.5 dan Node.js 18/20/22/24/26; versi lama hanya untuk kompatibilitas. Ikhtisar situs → ekstensi PHP: sakelar per situs; ionCube disiapkan bila kompatibel dan nonaktif hingga diaktifkan. Modul bawaan atau tidak tersedia tidak dapat diubah.
- SQLite opsional tanpa daemon. Pasang di Services; pada profil lengkap, Situs → Database membuat, menghapus dan mengelola berkas privat di luar web root. Edit baris/tabel dan impor/ekspor JSON, CSV, SQL INSERT literal (100 baris / 64 KiB per impor, ekspor per halaman). Tanpa SQL bebas atau dump penuh; gunakan cadangan bertanda tangan untuk pemulihan penuh.

![The Services page](../../../../assets/screenshots/id/services.png)

Halaman **Layanan** menampilkan apa saja yang dikelola Mini Panel di server. Komponen yang sudah terinstal dapat dimulai, dihentikan, atau dimuat ulang langsung dari sini. Komponen yang belum terinstal dapat diinstal dengan satu tombol.

## Grup layanan

- **Layanan latar belakang**: program web server, keamanan, dan mail server. Paket mail dan fail2ban diinstal dari halamannya masing-masing.
- **Server database**: MariaDB atau MySQL (salah satu), dengan PostgreSQL opsional di sampingnya. Pilih versinya sebelum menginstal.
- **Versi PHP**: instal lebih banyak jika sebuah situs web membutuhkannya. Sebuah versi hanya berjalan ketika ada situs web yang menggunakannya, sehingga versi yang baru diinstal akan tampil sebagai berhenti.
- **Versi Node.js**: diinstal ke `/opt/node`. Situs web Node memilih versinya saat dibuat atau di pengaturannya.
- **Alat**: phpMyAdmin, dibuka dari tombol di tab [Databases](/websites/databases/) pada setiap situs web. Mulai 1.2.0, menginstal MariaDB atau MySQL juga menginstal phpMyAdmin.

## Status dan tindakan

Status: **Belum terinstal**, **Terinstal**, **Berjalan**, **Berhenti**, **Gagal**.

- **Muat ulang**: membaca ulang konfigurasi tanpa memutus koneksi yang ada.
- **Mulai ulang**: menghentikan lalu memulai kembali.
- **Hentikan**: situs web yang menggunakan layanan ini tidak akan berfungsi dengan baik sampai layanan dimulai kembali. Panel meminta konfirmasi.
- **Instal**: dapat memakan waktu beberapa menit, jadi jangan tutup halaman.
- **Hapus**: lihat di bawah.

Panel, SSH, dan firewall tidak ada dalam daftar ini, karena menghentikannya akan memutus akses Anda.

## PostgreSQL dan caching (1.2.7)

Instal PostgreSQL 17 atau 18 dari repositori PGDG di samping MariaDB atau MySQL. Adminer diinstal bersama PostgreSQL; phpMyAdmin diinstal bersama MariaDB/MySQL. Buka salah satunya dari tab [Databases](/websites/databases/) situs web.

Instal Redis atau Memcached di sini, lalu aktifkan instans terpisah untuk setiap situs web di tab [Overview](/websites/overview-tab/)-nya. Paket saja tidak mengaktifkan caching untuk setiap situs web.

### PHP lama dengan MySQL 8

Menginstal PHP 7.3 atau yang lebih lama mengaktifkan plugin kata sandi lama MySQL di `99-mpn_legacy.cnf` dan memulai ulang MySQL. Jika startup gagal, panel menghapus berkas tersebut dan memulai MySQL lagi. Pengguna database yang sudah ada tetap memakai autentikasi mereka yang lebih kuat sampai kata sandinya direset dari tab Databases atau `mpn db passwd`; reset tersebut memindahkan mereka ke plugin lama. Gunakan jalur kompatibilitas ini hanya untuk aplikasi yang membutuhkannya.

## Menghapus layanan

Versi PHP dan Node.js, fail2ban, Redis, Memcached, dan PostgreSQL dapat dihapus dari halaman ini jika tidak digunakan. Ketik namanya untuk konfirmasi. Pindahkan situs web dari runtime yang sedang digunakan, nonaktifkan instans cache mereka, atau hapus database PostgreSQL mereka sebelum menghapus komponen terkait.

phpMyAdmin dan Adminer tidak memiliki tombol Hapus tersendiri; keduanya termasuk dalam server database masing-masing. MariaDB, MySQL, dan layanan mail tidak dapat dihapus di sini. Menghapus seluruh panel adalah operasi terpisah: lihat [Uninstalling](/install/#uninstalling). Penghapusan dicatat di [activity log](/activity/).
