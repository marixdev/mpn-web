---
title: Log
description: Lihat dan cari log akses, log error, dan log aplikasi dari sebuah website.
---

:::note
Layanan latar belakang systemd, vHost mentah, dan petunjuk log systemd berlaku untuk Debian/Ubuntu dan EL, bukan Alpine. Gunakan log situs yang tersedia di Alpine. Hanya administrator global yang boleh mengedit vHost mentah.
:::

Tab **Logs** menampilkan baris-baris terakhir dari log website, dengan baris terbaru berada di bagian bawah. Tab ini hanya bisa dibaca: tidak ada yang dapat diedit atau dihapus di sini.

## Jenis log

Pilih salah satu di kanan atas:

- **Access**: setiap permintaan yang dikirim ke website.
- **Error**: error Nginx.
- **Application**: hanya untuk website Node.js dan Python, dibaca dari layanan systemd milik website.

## Pencarian dan jumlah baris

- **Search** menyaring baris yang mengandung teks yang Anda masukkan (maksimal 100 karakter).
- **Lines** menentukan berapa banyak baris terakhir yang ditampilkan.
- Klik **Show** untuk menerapkan.

Di atas kotak log Anda akan melihat path file, ukurannya, jumlah baris yang cocok, dan lencana **Truncated** jika hasilnya terlalu panjang. Jika file belum ada, panel menampilkan path yang dicari.

## Rotasi log

Log lama dirotasi setiap hari dan 14 salinan disimpan.

:::tip
Ketika website menampilkan error 500 atau 502, buka log **Error** terlebih dahulu, lalu **Application** (untuk Node.js dan Python) untuk menemukan penyebabnya.
:::
