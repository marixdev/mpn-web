---
title: Basis Data
description: Buat dan hapus basis data, ubah kata sandi basis data, serta buka phpMyAdmin atau Adminer.
---

## Dukungan dan batasan 1.5.0

- SQLite opsional tanpa daemon. Pasang di Services; pada profil lengkap, Situs → Database membuat, menghapus dan mengelola berkas privat di luar web root. Edit baris/tabel dan impor/ekspor JSON, CSV, SQL INSERT literal (100 baris / 64 KiB per impor, ekspor per halaman). Tanpa SQL bebas atau dump penuh; gunakan cadangan bertanda tangan untuk pemulihan penuh.
- Cadangan mencakup snapshot SQLite konsisten dengan WAL; pemulihan tidak menimpa ID yang ada. Di Alpine, DNS Agent memakai OpenRC terpisah; DNS otoritatif perlu TCP dan UDP 53.

Tab **Databases** mengelola basis data milik sebuah situs web. Setiap basis data memiliki penggunanya sendiri, yang hanya dapat mengakses basis data tersebut.

## Daftar

Tabel menampilkan setiap **Database and user** (keduanya memakai satu nama yang sama) beserta tindakan **phpMyAdmin / Adminer**, **Change password**, dan **Delete**.

## Menambahkan basis data

Kolom **Name (optional)**:

- Kosong: memakai nama situs web, dengan `-` diganti menjadi `_`.
- Akhiran seperti `shop`: menjadi `<website-name>_shop`.
- Hanya huruf kecil a-z, angka, dan garis bawah. Nama maksimal 32 karakter, termasuk awalan nama situs web.

Klik **Add database**. Kata sandi ditampilkan **satu kali saja**, tepat setelah pembuatan. Sistem tidak menyimpannya, jadi simpanlah.

## Mengubah kata sandi

Kata sandi yang lama langsung berhenti berfungsi. File konfigurasi situs web (`wp-config.php`, `.env`...) harus diperbarui dengan kata sandi yang baru. Kata sandi baru juga hanya ditampilkan satu kali.

## Menghapus

Tindakan ini menghapus basis data beserta seluruh datanya dan penggunanya, serta **tidak dapat dibatalkan**. [Cadangkan](/websites/backups/) terlebih dahulu jika datanya penting.

## phpMyAdmin

Klik **phpMyAdmin** untuk membuka sesi admin di tab baru. Proses masuk menggunakan akun sementara yang hanya memiliki hak pada basis data tersebut, dan akun itu kedaluwarsa setelah 30 menit atau saat Anda keluar dari phpMyAdmin. Kata sandi asli basis data tidak disentuh dan tidak disimpan di mana pun.

## PostgreSQL dan pengelolaan melalui browser

Mulai versi 1.2.7, pasang **PostgreSQL 17 atau 18** dari **Services**. PostgreSQL berasal dari repositori PGDG dan dapat berjalan berdampingan dengan MariaDB atau MySQL. PostgreSQL hanya mendengarkan pada alamat loopback dan menggunakan autentikasi kata sandi SCRAM.

Saat menambahkan basis data, pilih servernya. Pilihan ini disimpan bersama basis data tersebut dan tidak dapat diubah kemudian; berpindah antar mesin basis data memerlukan migrasi data tersendiri. Tab Databases menampilkan server untuk setiap basis data.

- **MariaDB / MySQL:** buka **phpMyAdmin**.
- **PostgreSQL:** buka **Adminer**, yang dipasang bersama PostgreSQL. Formulir login mandiri Adminer dinonaktifkan.

Kedua tombol membuka tab baru dengan akun sementara yang dibatasi pada basis data yang dipilih. Akun ini kedaluwarsa setelah 30 menit atau saat keluar. Gunakan kredensial basis data normal milik situs web di aplikasi Anda, bukan akun browser sementara ini.

Tema **Harbor** baru dari phpMyAdmin dan tampilan panel Adminer yang serasi menyediakan mode terang/gelap. Pada server yang sudah ada, jalankan `sudo mpn panel migrate -apply` untuk memasang atau menyegarkan tema phpMyAdmin.

Pencadangan PostgreSQL menggunakan `pg_dump`; pemulihan menggunakan `psql`. Lihat [Backups](/websites/backups/).
