---
title: Webmail
description: Baca dan kirim email di browser, dari halaman Email atau di /webmail/ milik situs web.
---

Webmail memungkinkan Anda membaca dan mengirim email di browser. Masuk dengan alamat email lengkap dan kata sandi kotak surat.

## Webmail server

Di halaman [Email](/id/email/), bagian **Web mail** mengaktifkan atau menonaktifkan webmail untuk seluruh mesin. Webmail adalah program Go kecil yang terpisah, yang mendengarkan pada sebuah port di samping port panel dan menggunakan sertifikat yang sama dengan panel.

- Program ini keluar setelah 15 menit tidak digunakan dan dijalankan kembali saat seseorang membukanya, sehingga tidak menggunakan RAM saat idle.
- Pertama kali, panel mengunduh program tersebut dan memverifikasi checksum-nya sebelum memasangnya.
- Panel menambahkan aturan firewall untuk port webmail saat firewall panel aktif.
- Panel harus terpasang di mesin ini, karena webmail menggunakan port dan sertifikatnya.

## Webmail pada domain situs web

Kartu **Webmail on this domain** di tab Overview situs web mengaktifkan webmail pada `/webmail/` milik situs web itu sendiri, tanpa domain atau sertifikat tambahan. Fitur ini juga berfungsi dengan domain tambahan.

Persyaratan:

- Server email dan webmail sudah diaktifkan di halaman Email.
- Situs web memiliki [SSL](/id/websites/ssl/), karena kata sandi tidak boleh diketik melalui koneksi biasa.
- Jika situs web menggunakan [vHost kustom](/id/websites/vhost/), panel tidak dapat menambahkannya untuk Anda. Tambahkan blok `/webmail/` ke vHost secara manual.

:::caution
Webmail berbagi origin dengan situs web. Jika situs web memiliki kerentanan eksekusi kode, seseorang yang membuka webmail di sana bisa saja emailnya dibaca. Aktifkan hanya untuk situs web yang Anda percayai.
:::

## Bahasa

Webmail adalah program terpisah, sehingga belum mengikuti pengalih bahasa panel.
