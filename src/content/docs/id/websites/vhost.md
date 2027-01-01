---
title: vHost Kustom
description: Lihat dan ubah konfigurasi Nginx sebuah situs web secara manual.
---

:::note
Layanan latar belakang systemd, vHost mentah, dan petunjuk log systemd berlaku untuk Debian/Ubuntu dan EL, bukan Alpine. Gunakan log situs yang tersedia di Alpine. Hanya administrator global yang boleh mengedit vHost mentah.
:::

Tab **vHost** menampilkan konfigurasi Nginx lengkap milik situs web dan memungkinkan Anda menulis ulang konfigurasi tersebut saat Anda membutuhkan aturan rewrite, header, atau location khusus.

## Default dan kustom

Lencana di bagian atas tab menunjukkan statusnya:

- **Default**: konfigurasi yang dihasilkan oleh panel. Perubahan pada tab [Overview](/websites/overview-tab/) dan [SSL](/websites/ssl/) memperbaruinya secara otomatis.
- **Custom**: setelah Anda menyimpan konten yang berbeda dari yang dihasilkan oleh panel.

## Mengedit konfigurasi

1. Edit teks pada kolom **Configuration**.
2. Klik simpan.

Panel melakukan validasi dengan `nginx -t` sebelum menerapkan. Jika Nginx melaporkan kesalahan, **konfigurasi yang sedang berjalan tetap dipertahankan** dan kesalahan terperinci muncul di halaman. Ukuran maksimum ditampilkan di bawah kolom.

:::caution
Jika situs web menggunakan SSL, pertahankan blok `location /.well-known/acme-challenge/` agar sertifikat Let's Encrypt dapat diperpanjang.
:::

## Batasan konfigurasi yang ditulis manual

Nginx membuka file log sebagai root sebelum beralih ke akun worker, sehingga panel memeriksa konfigurasi yang ditulis manual dengan lebih ketat (mulai 1.2.0):

- `access_log` dan `error_log` hanya boleh menulis ke file di `/var/log/mpn/sites/<website>/` (atau `off`, `stderr`, `syslog:`).
- Direktif yang membaca file lain atau memengaruhi seluruh mesin akan ditolak: `include` (kecuali file parameter milik Nginx dan panel), `load_module`, `ssl_certificate` di luar folder sertifikat situs web, `*_temp_path`, `*_cache_path`, `user`, `pid`, dan yang serupa.

Panel menyebutkan baris yang ditolaknya. Situs web yang konfigurasi manual lamanya melanggar batasan ini akan melaporkan kesalahan pada penerapan berikutnya sampai Anda memperbaiki baris tersebut.

## Saat konfigurasi kustom aktif

Perubahan berikut **tidak diterapkan secara otomatis** pada konfigurasi yang ditulis manual, dan panel menolaknya sampai Anda kembali ke default:

- mengubah domain,
- mengaktifkan atau menghapus SSL,
- mengubah pengalihan HTTPS.

Perpanjangan Let's Encrypt tetap berfungsi.

## Mengatur ulang ke default

Selama vHost bersifat kustom, bagian **Reset to default configuration** muncul di bagian bawah tab. Tombolnya membuang konfigurasi yang ditulis manual dan membiarkan panel membuatnya kembali. Teks kustom Anda akan hilang, jadi salin ke tempat lain terlebih dahulu jika Anda masih membutuhkannya.
