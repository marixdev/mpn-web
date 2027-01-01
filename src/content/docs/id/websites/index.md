---
title: Ikhtisar situs web
description: Lihat situs web Anda dan pelajari jenis situs yang didukung Mini Panel.
---

## Dukungan dan batasan 1.5.0

- RAM minimal 256 MiB; 512 MiB disarankan. Pada 256 MiB: situs statis, reverse proxy, PHP dan CLI SQLite; pengelolaan basis data, layanan berat serta aplikasi latar disembunyikan. 128 MiB tidak didukung resmi.
- Alpine Linux 3.25 (amd64/arm64) memakai OpenRC dan paket musl asli. HTTPS panel tetap di 2610; publikasi web (80/443) aktif secara bawaan, SSH/SFTP terpisah. MySQL dan PageSpeed tidak tersedia di Alpine; MariaDB, PostgreSQL dan Valkey (protokol Redis) tersedia pada profil lengkap.
- PHP 5.6, 7.0–7.4, 8.0–8.5 dan Node.js 18/20/22/24/26; versi lama hanya untuk kompatibilitas. Ikhtisar situs → ekstensi PHP: sakelar per situs; ionCube disiapkan bila kompatibel dan nonaktif hingga diaktifkan. Modul bawaan atau tidak tersedia tidak dapat diubah.

Halaman **Websites** adalah halaman utama panel. Halaman ini menampilkan daftar setiap situs web yang sedang berjalan di server.

![Halaman daftar Websites dengan satu situs web PHP yang berjalan, demo-com](../../../../assets/screenshots/id/websites.png)

## Informasi yang ditampilkan untuk setiap situs web

- **Name**: nama sistem situs web (digunakan sebagai nama akun SSH/SFTP dan nama direktori home).
- **Type**: PHP, Node.js, Python, Go / biner Linux, Static, atau Reverse proxy.
- **Domain**: domain utama; domain tambahan diringkas menjadi "+N other domains".
- **Details**: versi runtime (PHP 8.4, Node 22...) atau alamat upstream (untuk reverse proxy).
- **SSL**: menunjukkan apakah sertifikat TLS sudah terpasang.

## Jenis situs web

| Jenis | Digunakan untuk | Document root default |
|---|---|---|
| **PHP** | WordPress, Laravel, kode PHP kustom | `htdocs` (atau `public` jika menggunakan framework PHP) |
| **Node.js** | Aplikasi Node yang berjalan terus-menerus (Express, Next.js...) | direktori yang dipilih saat pembuatan |
| **Python** | Flask, Django, FastAPI, berjalan di virtualenv masing-masing | direktori yang dipilih saat pembuatan |
| **Go / biner Linux** | Jalankan aplikasi HTTP Go atau biner Linux lain sebagai layanan situs web. | direktori yang dipilih saat pembuatan |
| **Static** | HTML/CSS/JS biasa, tanpa pemrosesan sisi server | `htdocs` |
| **Reverse proxy** | Meneruskan permintaan ke alamat lain (aplikasi yang berjalan di host/port berbeda) | tidak berlaku |

Setiap jenis memiliki tab pengaturan yang berbeda saat Anda membuka halaman detail situs web. Lihat [Menambahkan situs web](/websites/add/) dan [Tab Overview](/websites/overview-tab/).

## Yang dapat Anda lakukan dari sini

- [Tambahkan situs web baru](/websites/add/)
- Klik nama situs web untuk membuka halaman detailnya, dengan tab: Overview, Databases, Backups, dan lainnya. Pengaturan SSH/SFTP ada di Overview.
- **Apply**: memuat ulang konfigurasi Nginx situs web (berguna setelah pengeditan manual, atau jika konfigurasi yang berjalan tampak tidak sinkron dengan pengaturan yang tersimpan).
- **Remove**: menghapus situs web dari server (dengan langkah konfirmasi sebelum dijalankan).

## Mengelola proses Node.js yang sudah ada dengan PM2

Pada situs web Node.js, buka **PM2**. Masukkan path absolut ke executable PM2 dan, jika Anda memakai direktori kustom, `PM2_HOME` milik pengguna Linux situs web tersebut. Klik **List processes**. Panel menampilkan proses yang direktori kerjanya berada di dalam situs, dan memungkinkan Anda memulai, menghentikan, atau memulai ulang setiap proses.

Pertahankan upstream Nginx yang ada saat mengambil alih aplikasi. Jika systemd sudah menjalankan aplikasi, rencanakan serah terimanya agar hanya satu pengelola proses yang menjalankannya.

## Men-deploy situs web statis dari CI

Pada Debian atau Ubuntu, buka **Deployment** pada situs statis dengan HTTPS publik dan konfigurasi Nginx yang dibuat oleh panel. Aktifkan deployment, lalu salin URL dan token sekali pakai yang ditampilkan ke konfigurasi CI Anda sebagai `DEPLOY_URL` dan `DEPLOY_TOKEN`. Simpan token sebagai secret.

Setelah build, ZIP isi direktori output dengan `index.html` di root. Batasnya adalah 64 MiB terkompresi dan 256 MiB setelah diekstrak.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Gunakan tab yang sama untuk melakukan rollback ke build sebelumnya atau merotasi token.

## Alat situs web

- Pada Cloudflare DNS, sambungkan token API dengan Zone Read dan DNS Edit untuk zona yang ingin dikelola.
- Website Speed Test mengukur respons HTTP dari server panel. Pilih domain dan perangkat. Gunakan CheckHost untuk lokasi tambahan serta PageSpeed Insights untuk Lighthouse dengan kunci API Google. Ekspor laporan dalam CSV atau HTML.
