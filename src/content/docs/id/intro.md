---
title: Pengantar
description: "Apa itu Mini Panel: panel kontrol VPS ringan dalam satu binary Go untuk situs web, database, email, SSL, dan backup."
---

## Dukungan dan batasan 1.5.0

- RAM minimal 256 MiB; 512 MiB disarankan. Pada 256 MiB: situs statis, reverse proxy, PHP dan CLI SQLite; pengelolaan basis data, layanan berat serta aplikasi latar disembunyikan. 128 MiB tidak didukung resmi.
- Alpine Linux 3.25 (amd64/arm64) memakai OpenRC dan paket musl asli. HTTPS panel tetap di 2610; publikasi web (80/443) aktif secara bawaan, SSH/SFTP terpisah. MySQL dan PageSpeed tidak tersedia di Alpine; MariaDB, PostgreSQL dan Valkey (protokol Redis) tersedia pada profil lengkap.

Mini Panel (`mpn`) adalah panel admin server web yang ditulis dalam Go dan dikirim sebagai satu binary. Panel ini dibuat untuk mesin VPS dengan spesifikasi rendah (mulai dari RAM 256 MiB), tanpa memerlukan container atau runtime Go terpisah.

## Yang dikelola Mini Panel

- **Situs web**: PHP, Node.js, Python, Go / biner Linux, statis, reverse proxy — setiap jenis memiliki tab pengaturannya sendiri.
- **Database**: MariaDB, MySQL, atau PostgreSQL, dengan akun khusus untuk setiap database dan akses melalui browser lewat phpMyAdmin atau Adminer.
- **Redis / Memcached**: Redis dan Memcached dengan socket privat, pengguna situs terpisah, dan batas memori yang dapat dikonfigurasi.
- **Email**: Postfix + Dovecot + OpenDKIM, dengan webmail per domain.
- **SSL**: Let's Encrypt dengan pembaruan otomatis, atau sertifikat milik Anda sendiri.
- **Backup**: backup otomatis setiap malam, 7 terbaru disimpan, disalin ke luar server (off-site) ke Google Drive, S3, Backblaze B2, SFTP, WebDAV, atau FTP.
- **Firewall**: menggunakan nftables dan menjaga port SSH dan port panel tetap terbuka dalam aturan bawaannya.
- **Keamanan**: ModSecurity dan fail2ban, ditambah pemindaian YARA opsional yang melaporkan PHP dan JavaScript mencurigakan tanpa menghapus file.
- **Pemantauan**: CPU, memori, disk, dan jaringan secara real time.

## Untuk apa Mini Panel

Mini Panel ditujukan bagi orang yang mengelola satu atau beberapa VPS kecil sendiri dan ingin menjalankan situs web, database, dan email di dalamnya tanpa mengetik perintah untuk setiap tugas. Panel ini menangani pekerjaan sehari-hari: membuat situs web, menerbitkan sertifikat SSL, backup, membuka port firewall, dan membaca log.

Mini Panel dirancang agar hemat memori. Panel itu sendiri tidak memerlukan MySQL maupun PHP. Instalasi memerlukan VPS dengan RAM minimal 256 MiB. Kebutuhan memori sebenarnya bergantung pada situs web dan layanan yang Anda jalankan.

## Gambaran arsitektur

Panel ini terbagi menjadi dua bagian terpisah:

1. **`mpn-web`** — berjalan tanpa hak akses root, hanya melayani antarmuka HTTP(S).
2. **`mpn-root`** (helper) — berjalan sebagai root, menjalankan perintah sistem yang sebenarnya (membuat situs web, menginstal layanan...).

Untuk operasi sistem yang memerlukan hak istimewa, antarmuka web mengirim `ctl.Request` ke helper root. Pemisahan hak akses ini mengurangi permukaan serangan proses web.

## Langkah berikutnya

- [Instal](/install/) di VPS Anda.
- [Penyiapan awal](/setup/) untuk membuat akun administrator.
