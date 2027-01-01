---
title: Layanan latar belakang
description: Jaga agar program berjalan lama milik sebuah situs web, seperti queue worker atau scheduler, tetap berjalan di bawah systemd sebagai akun milik situs web itu sendiri.
---

:::note
Layanan latar belakang systemd, vHost mentah, dan petunjuk log systemd berlaku untuk Debian/Ubuntu dan EL, bukan Alpine. Gunakan log situs yang tersedia di Alpine. Hanya administrator global yang boleh mengedit vHost mentah.
:::

![Tab Background](../../../../assets/screenshots/id/site-background.png)

Tab **Background** menambahkan program yang dijaga systemd agar tetap berjalan untuk situs web, seperti queue worker (`php artisan queue:work`), scheduler, atau server Node.js kecil. Gunakan [Cron](/websites/cron/) untuk pekerjaan yang berjalan sesuai jadwal lalu berhenti.

Program berjalan sebagai akun milik situs web itu sendiri, tidak pernah sebagai root. Jika program berhenti, systemd akan memulainya kembali.

## Menambahkan layanan

1. Masukkan **Name** untuk layanan.
2. Atur **Memory limit**: `0` untuk nilai bawaan server ini (lihat [Pembagian memori](#memory-share)), atau antara 32 dan 4096 MB.
3. Masukkan **Arguments**. Argumen pertama adalah skrip, relatif terhadap folder situs web. Panel menambahkan runtime di depannya: PHP, Node.js, atau python milik situs web. Misalnya, pada situs Laravel, `artisan queue:work --tries=3` menjalankan `php artisan queue:work --tries=3`.
4. Biarkan **Start it now and keep it running** tetap dicentang untuk langsung memulainya.
5. Klik **Add**.

Beri tanda kutip pada argumen yang mengandung spasi. Karakter shell seperti `` ; | & $ ` ( ) { } < > `` tidak diizinkan, karena argumen diteruskan langsung ke program tanpa shell.

Pengguna dengan peran **Manage** atau **Full** pada situs web dapat menambah dan mengubah layanan latar belakangnya. Lihat [Pengguna](/users/).

## Pembagian memori

Semua layanan latar belakang dari semua situs web berbagi satu slice systemd, `mpn-bg.slice`. Secara bawaan, batas memori gabungannya adalah 40% dari RAM server. Ini adalah satu batas untuk seluruh server, bukan 40% per situs web atau per layanan.

**MariaDB/MySQL, PHP-FPM, nginx, panel, dan proses web Node.js/Python utama berjalan di luar slice ini.** Angka 40% adalah batas atas, bukan memori yang dialokasikan di muka. Sisa 60% tidak dicadangkan atau dijamin untuk layanan lainnya. Server 1 GB tetap bisa kehabisan memori jika beban kerja gabungan membutuhkan lebih dari yang tersedia.

Layanan dengan **Memory limit** diatur ke `0` menggunakan nilai bawaan server: seperempat dari batas bersama, dengan minimum 32 MB. Tab menampilkannya sebagai "(default)". Batas eksplisit per layanan tidak menggantikan batas gabungan. Sebelum batas keras gabungan tercapai, `MemoryHigh` menerapkan tekanan memori; jika memori tidak dapat direklamasi pada batas keras, kernel dapat menghentikan proses di dalam slice. systemd dapat memulai ulang proses tersebut sesuai kebijakan restart layanan.

Pengaturan buffer dan koneksi database, worker on-demand PHP-FPM, serta jumlah child maksimumnya dikonfigurasi secara terpisah. Pengaturan ini bukan batas keras untuk total memori yang digunakan oleh database dan PHP. Peringatan Telegram melaporkan masalah; peringatan itu tidak menegakkan batas memori maupun mencegah kejadian kehabisan memori (out-of-memory).

### Memeriksa dan mengubah batas

Melalui SSH, sebagai root, tampilkan pembagian saat ini:

```sh
mpn bg limit
```

Misalnya, untuk menurunkan batas gabungan menjadi 20% dari RAM server:

```sh
mpn bg limit -percent 20 -apply
```

Rentang yang diterima adalah 10–90%. Contoh ini bukan rekomendasi tervalidasi untuk setiap server 1 GB. Pilih batas berdasarkan memori yang dibutuhkan oleh sistem operasi, situs web, database, dan layanan lain pada beban kerja yang representatif; batas yang lebih rendah dapat menghentikan worker yang membutuhkan lebih banyak memori.

### Memperbarui layanan yang sudah ada

Setelah memperbarui ke 1.2.6, buat ulang layanan yang ditulis oleh versi lama agar bergabung ke slice dan menerima batas yang berlaku:

```sh
mpn bg sync -all -apply
```

Tanpa `-apply`, perintah ini hanya mencetak rencana dan tidak mengubah apa pun. Layanan dengan batas memori eksplisit mempertahankan pengaturan tersebut dan juga tunduk pada batas bersama.

Mulai 1.2.7, instans Redis dan Memcached per situs juga termasuk dalam kumpulan ini. Memori keduanya dihitung dalam batas gabungan yang sama; PostgreSQL, seperti MariaDB/MySQL dan PHP-FPM, berada di luarnya.
