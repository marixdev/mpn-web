---
title: SSL
description: Terbitkan sertifikat Let's Encrypt, pasang sertifikat Anda sendiri, buat CSR, dan aktifkan pengalihan HTTPS.
---

Tab **SSL** pada sebuah website menampilkan status sertifikat dan memungkinkan Anda menerbitkan, mengganti, atau menghapus sertifikat.

## Status saat ini

Jika website sudah menggunakan HTTPS, bagian atas tab menampilkan:

- **Sumber**: Let's Encrypt atau sertifikat kustom.
- **Penerbit** dan **Nama** (domain yang dicakup sertifikat).
- **Tanggal kedaluwarsa** dan sisa hari. Jika kurang dari 30 hari, lencana "Segera kedaluwarsa" muncul.
- Peringatan jika sertifikat **tidak mencakup** domain utama, atau jika rantai sertifikat **tidak dipercaya oleh browser**.

Sertifikat Let's Encrypt diperpanjang secara otomatis. Sertifikat kustom tidak diperpanjang otomatis, jadi tempelkan sertifikat baru sebelum yang lama kedaluwarsa.

## Dapatkan sertifikat Let's Encrypt

1. Arahkan record **A** domain ke alamat IP server (tab ini menampilkan domain dan IP yang harus digunakan).
2. Klik **Terbitkan Let's Encrypt**.

Panel memeriksa DNS terlebih dahulu. Jika record salah, panel melaporkan masalahnya dan tidak mengirim permintaan yang akan ditolak (sehingga Anda tidak terkena batas percobaan ulang Let's Encrypt).

## Tempelkan sertifikat Anda sendiri

Gunakan opsi ini jika Anda membeli sertifikat dari tempat lain. Isi tiga kolom berikut:

- **Sertifikat**: diawali dengan `-----BEGIN CERTIFICATE-----`.
- **Kunci privat**: diawali dengan `-----BEGIN PRIVATE KEY-----`. Biarkan kosong jika sertifikat ditandatangani dari CSR yang dibuat oleh panel.
- **Rantai perantara** (opsional).

Panel menolak sertifikat jika kunci tidak cocok atau rantai tidak dipercaya. Untuk sertifikat origin Cloudflare atau CA privat, centang **Pasang meskipun rantai tidak dipercaya oleh browser**.

## Buat CSR untuk membeli sertifikat

Buka **Belum punya sertifikat? Buat permintaan (CSR) untuk membelinya**, pilih algoritma (ECDSA atau RSA), lalu buat. Panel membuat kunci privat dan menyimpannya di server, sehingga kunci tidak pernah keluar dari server. Berikan CSR kepada penjual sertifikat. Setelah Anda mendapatkan sertifikatnya, tempelkan ke kolom **Sertifikat** dan biarkan **Kunci privat** kosong.

## Alihkan HTTP ke HTTPS

Setelah sertifikat terpasang, bagian **Pengalihan** dapat mengarahkan pengunjung `http://` ke `https://`. Disarankan untuk mengaktifkannya. Jika dimatikan, website tetap dapat dibuka melalui `http://`.

## Menghapus SSL

**Hapus SSL** mengembalikan website ke HTTP dan menghapus sertifikat serta kunci privat dari server. Sertifikat kustom yang pernah Anda tempelkan harus ditempelkan lagi jika ingin digunakan kembali.

:::note
Jika website menggunakan [vHost kustom](/id/websites/vhost/), panel menolak mengaktifkan atau menghapus SSL sampai Anda mengatur ulang vHost ke bawaan.
:::
