---
title: Cron
description: "Jadwalkan perintah berulang untuk sebuah situs web dengan cron job yang berjalan di bawah akun Linux milik situs itu sendiri."
---

Tab **Cron** mengelola tugas terjadwal sebuah situs web. Setiap tugas berjalan sebagai akun sistem milik situs web tersebut, sehingga tidak dapat menyentuh berkas situs web lain.

## Daftar tugas

Tabel menampilkan setiap tugas dengan empat kolom:

- **Runs**: jadwal dalam bentuk yang mudah dibaca, beserta ekspresi cron mentahnya jika berbeda.
- **Command**: perintah yang akan dijalankan.
- **State**: On atau Off.
- **Actions**: **Pause** / **Resume** dan **Delete**.

Menjeda tugas akan mempertahankannya tetapi menghentikannya agar tidak berjalan, yang berguna untuk penonaktifan sementara.

## Menambahkan tugas

1. Pada **Runs**, pilih jadwal preset (defaultnya adalah pukul 03.00 setiap hari).
2. Untuk jadwal kustom, isi **Or a custom schedule** dengan lima kolom yang dipisahkan spasi: `minute hour day month weekday`, misalnya `*/10 8-18 * * 1-5`. Jika kolom ini berisi, isinya akan menggantikan preset di sebelah kiri.
3. Masukkan **Command**, lalu klik **Add**.

Setiap situs web memiliki jumlah maksimum tugas, yang ditampilkan di samping tombol Add.

## Menulis perintah

- Perintah dijalankan melalui `/bin/sh`, dengan direktori home situs web sebagai direktori kerja.
- Gunakan path lengkap, misalnya `php8.4 /home/<website-name>/htdocs/cron.php`.
- Output dibuang. Untuk menyimpannya, tambahkan `>> ~/cron.log 2>&1` di akhir perintah.

:::tip
Untuk WordPress, nonaktifkan `WP_CRON` bawaan dan panggil `wp-cron.php` dari sini pada jadwal tetap, sehingga tugas terjadwal tidak bergantung pada lalu lintas pengunjung.
:::
