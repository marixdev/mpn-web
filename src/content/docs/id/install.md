---
title: Instalasi
description: "Instal Mini Panel di VPS Debian, Ubuntu, AlmaLinux atau Rocky Linux dengan satu perintah, lalu perbarui di tempat."
---

:::note
Alpine 3.25: jalankan `apk add curl` jika belum ada curl. Situs tersedia secara publik melalui IPv4 dan IPv6 (80/443) secara bawaan; izinkan port tersebut di firewall penyedia. Port panel tetap 2610. Cadangkan sebelum memperbarui; rollback biner bukan pemulihan semua data. Alpine mendukung penghapusan Mini Panel melalui halaman pembaruan atau `mpn uninstall` dengan opsi mencadangkan situs terlebih dahulu. Ekspor email dan DNS secara terpisah sebelum menghapus.
:::

## Dukungan dan batasan 1.5.0

- RAM minimal 256 MiB; 512 MiB disarankan. Pada 256 MiB: situs statis, reverse proxy, PHP dan CLI SQLite; pengelolaan basis data, layanan berat serta aplikasi latar disembunyikan. 128 MiB tidak didukung resmi.
- Alpine Linux 3.25 (amd64/arm64) memakai OpenRC dan paket musl asli. HTTPS panel tetap di 2610; publikasi web (80/443) aktif secara bawaan, SSH/SFTP terpisah. MySQL tidak tersedia di Alpine; MariaDB, PostgreSQL dan Valkey (protokol Redis) tersedia pada profil lengkap.
- Perbaikan deteksi RAM systemd: batas memori proses tidak lagi menyembunyikan fitur secara keliru.
- Nginx 1.30.9 di semua keluarga. PageSpeed pada Debian/Ubuntu, EL, dan Alpine amd64/arm64 dengan profil memori lengkap (nominal 512 MiB atau lebih); ModSecurity dengan OWASP CRS tersedia pada ketiga keluarga dan dipasang otomatis saat diaktifkan pada profil lengkap Alpine. Pertahankan SELinux enforcing.

## Persyaratan

- VPS yang menjalankan Debian 12/13, Ubuntu 22.04/24.04/26.04, atau AlmaLinux, Rocky Linux, CentOS Stream 9/10; arsitektur x86_64 atau arm64 (aarch64). Alpine Linux 3.25 (OpenRC, amd64/arm64).
- Minimal RAM 256 MiB.
- Akses root (atau `sudo`).
- Alamat IP publik; nama domain bersifat opsional dan dapat ditambahkan nanti.

## Menginstal

Masuk ke VPS lewat SSH sebagai root, lalu jalankan:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

Installer akan:

1. Memeriksa sistem operasi dan arsitektur, lalu berhenti jika tidak didukung.
2. Mengunduh program `mpn` dari [rilis GitHub terbaru](https://github.com/marixdev/mini-panel/releases/latest) dan memeriksanya. `SHA256SUMS` hanya dipercaya setelah tanda tangan minisign-nya diverifikasi dengan kunci rilis (menggunakan `openssl`, tanpa mengunduh tambahan apa pun), lalu program harus cocok dengan SHA-256-nya. Tanda tangan yang hilang atau salah, atau ketidakcocokan, akan menghentikan installer dan tidak ada yang diinstal.
3. Nginx 1.30.9 di semua keluarga. PageSpeed pada Debian/Ubuntu, EL, dan Alpine amd64/arm64 dengan profil memori lengkap (nominal 512 MiB atau lebih); ModSecurity dengan OWASP CRS tersedia pada ketiga keluarga dan dipasang otomatis saat diaktifkan pada profil lengkap Alpine. Pertahankan SELinux enforcing.
4. Menginstal panel sebagai dua layanan, `mpn-web` (tanpa hak istimewa, mendengarkan pada Unix socket yang hanya dapat dibuka Nginx) dan `mpn-root` (helper berhak istimewa), dengan sertifikat TLS self-signed sehingga panel melayani HTTPS sejak awal.
5. Menampilkan petunjuk dan **tautan penyiapan**, dalam bentuk `https://<your-ip>:2610/setup?t=…`. Tautan ini membawa kunci sekali pakai untuk membuat akun administrator.

Instalasi memakan waktu beberapa menit tergantung kecepatan jaringan.

Installer memverifikasi tanda tangan minisign SHA256SUMS dan checksum program. PHP, Node.js dan database opsional. PHP 5.6, 7.0–7.4, 8.0–8.5 dan Node.js 18/20/22/24/26; versi lama hanya untuk kompatibilitas. Ikhtisar situs → ekstensi PHP: sakelar per situs; ionCube disiapkan bila kompatibel dan nonaktif hingga diaktifkan. Modul bawaan atau tidak tersedia tidak dapat diubah.

<span id="installation-statistics"></span>

## Statistik instalasi

Setelah **instalasi baru berhasil**, `install.sh` mengirim satu laporan HTTPS ke `https://mpanel.biz/api/installations` agar halaman landing dapat menampilkan berapa kali Mini Panel telah diinstal. Installer menampilkan pemberitahuan sebelum mengirimnya. Pembaruan, penjalanan ulang, dan instalasi yang gagal tidak dihitung.

- **Dikirim:** pengenal satu arah, sumbernya (`hardware`, `machine` atau `random`), versi panel, dan platform VPS yang terdeteksi (atau `unknown`).
- **Tidak dikirim:** tautan penyiapan, kredensial, hostname, domain, berkas situs web, isi database, UUID perangkat keras mentah atau `/etc/machine-id`.
- **Dihitung sekali:** pengenal disimpan di `/var/lib/mpn/install-statistics/` (hanya root), sehingga sebuah server dihitung sekali meskipun IP-nya berubah.
- **Privasi:** IP mentah tidak disimpan atau dicatat. Hash berkunci disimpan untuk pembatasan laju dan dihapus setelah 48 jam.
- **Tidak berdampak pada instalasi:** permintaan menunggu paling lama tiga detik. Jika gagal, instalasi tetap selesai. Tidak ada telemetri berulang atau layanan latar belakang.

Total ini merupakan perkiraan instalasi yang tercatat, bukan jumlah pengguna atau server unik: menginstal ulang atau mengkloning OS dapat mengubah atau menggandakan pengenal.

### Opsi

| Variabel | Arti |
|---|---|
| `MPN_VERSION` | Instal rilis tertentu, seperti `1.0.0`. Defaultnya adalah rilis terbaru. |
| `MPN_PANEL_PORT` | Port HTTPS panel. Defaultnya adalah `2610`. Alpine: 2610. |

Contoh:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

Untuk membaca installer sebelum menjalankannya:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

Installer tidak menginstal program yang tidak dapat diverifikasinya. Untuk memeriksa tanda tangan sendiri, unduh `SHA256SUMS` dan `SHA256SUMS.minisig` dari rilis lalu jalankan [minisign](https://jedisct1.github.io/minisign/) dengan kunci rilis:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

Komentar tepercaya dari tanda tangan yang valid berbunyi `mpn <version>`. Kunci ini sama dengan yang digunakan `mpn update`.

## AlmaLinux, Rocky Linux dan CentOS Stream

Pada sistem ini Mini Panel melakukan beberapa hal secara berbeda dari Debian dan Ubuntu:

- Nginx 1.30.9 berasal dari repositori nginx.org dan dikunci dengan `dnf versionlock`, sehingga `dnf upgrade` tidak menyentuhnya.
- PHP 7.4 dan yang lebih baru berasal dari repositori Remi (memerlukan EPEL, yang diaktifkan oleh installer). PHP 7.0 hingga 7.3 dan modul ModSecurity dibangun oleh proyek dan diperiksa dengan SHA-256.
- MariaDB berasal dari rpm.mariadb.org dan MySQL dari repo.mysql.com. Versi 10 hanya memiliki MySQL 8.4, karena repo.mysql.com tidak menerbitkan MySQL 8.0 untuknya.
- **SELinux tetap aktif.** Panel melabeli folder situs web, log, socket PHP-FPM, dan port miliknya sendiri, sehingga tidak perlu mematikan SELinux.
- **firewalld dimatikan.** Panel mengelola firewall dengan nftables di halaman [Firewall](/firewall/).
- PHP 7.0 hingga 7.3 pada versi 10 tidak memiliki ekstensi `intl`.

## Setelah instalasi

1. Buka tautan penyiapan yang dicetak installer dan buat akun administrator. Lihat [Penyiapan pertama kali](/setup/).
2. Buka halaman [Services](/services/) untuk menginstal PHP, Node.js dan database sesuai kebutuhan.
3. [Tambahkan situs web](/websites/add/), arahkan domainnya ke IP server, lalu aktifkan [SSL](/websites/ssl/).

Jika penyedia VPS Anda memiliki firewall sendiri, buka port TCP 80 dan 443 serta port panel (2610 secara default).

:::caution
Installer **tidak** membuat akun administrator. Halaman penyiapan hanya terbuka dengan tautan yang membawa kunci, sehingga orang yang mengetahui alamat panel tetap tidak dapat membuat akun. Rahasiakan tautan tersebut dan segera buat akunnya. Jika Anda kehilangannya, masuk lewat SSH dan jalankan `mpn web setup-link`.
:::

## Memperbarui

Mulai 1.2.0 Anda memperbarui di dalam panel: klik **Update** di menu utama, lalu klik **Check for updates** dan kemudian **Update**. Dari terminal, jalankan:

```bash
mpn update -apply
```

Panel hanya menginstal rilis jika tanda tangannya cocok dengan kunci yang tertanam di program, sehingga berkas yang diubah di tengah jalan akan ditolak. Program yang sedang berjalan disimpan sebagai `/usr/local/bin/mpn.prev` dan dikembalikan jika panel tidak merespons setelah pembaruan. Panel dimulai ulang selama pembaruan; muat ulang halaman setelah sekitar satu menit.

Server dengan versi 1.1.x atau lebih lama belum memiliki perintah ini: jalankan perintah instalasi sekali lagi. Installer mengunduh rilis terbaru, mengganti program `mpn` dan `mpn-cloud`, lalu menjalankan `mpn panel migrate` untuk memperbarui konfigurasi. Situs web, database, dan akun administrator tetap dipertahankan.

## Mencopot instalasi

Mulai 1.2.7, buka halaman **Update** dan pilih **Uninstall**. Pilih mode dan ketik hostname server untuk mengonfirmasi:

- **Backup first:** mencadangkan setiap situs web ke `/root/mpn-backups-<time>`, bersama kunci penandatanganan cadangan, sebelum menghapus panel dan komponen yang dikelolanya. Pencadangan yang gagal menghentikan pencopotan sebelum penghapusan.
- **Delete everything:** menghapus panel dan komponen yang dikelolanya tanpa membuat cadangan tersebut.

Ini adalah penghapusan menyeluruh di seluruh server, bukan penghapusan satu situs web atau layanan. Salin cadangan penting keluar dari VPS terlebih dahulu. Panel tidak tersedia selama penghapusan.

Untuk memeriksa rencana lewat SSH tanpa mengubah apa pun:

```sh
sudo mpn uninstall -mode backup
```

Hanya setelah meninjau rencana, jalankan dengan menambahkan `-confirm YOUR_HOSTNAME -apply`, mengganti `YOUR_HOSTNAME` dengan hostname server yang sebenarnya. Mode `all` melewati langkah pencadangan.
