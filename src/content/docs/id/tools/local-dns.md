---
title: DNS lokal
description: Kelola zona DNS otoritatif dengan BIND9 dan sambungkan VPS sekunder.
---

## Dukungan dan batasan 1.5.0

- Cadangan mencakup snapshot SQLite konsisten dengan WAL; pemulihan tidak menimpa ID yang ada. Di Alpine, DNS Agent memakai OpenRC terpisah; DNS otoritatif perlu TCP dan UDP 53.

DNS lokal tersedia mulai Mini Panel **1.4.0** dan dinonaktifkan secara default. Sebagai administrator, buka **DNS → Local DNS** untuk menjalankan DNS otoritatif dengan BIND9 pada VPS Anda. Untuk zona yang tetap dihosting Cloudflare, gunakan **DNS → Cloudflare**. [Cloudflare DNS](/id/tools/cloudflare-dns/).

## Konfigurasi server primer

**Persyaratan sistem (mulai v1.4.1):** server DNS primer mendukung Debian dan Ubuntu (APT), serta AlmaLinux, Rocky Linux, CentOS Stream, dan RHEL (DNF). Mini Panel memasang paket BIND9 bawaan sistem dan mengonfigurasi layanan dengan label SELinux pada sistem RPM. Pada v1.4.0, sistem RPM hanya didukung sebagai DNS Agent sekunder; perbarui sebelum menggunakannya sebagai server primer.

![DNS lokal](../../../../assets/screenshots/id/local-dns.webp)

1. Klik **Jalankan DNS lokal**. Mini Panel memasang BIND9 pada sistem APT dan DNF yang didukung jika diperlukan. Jika port 53 sudah digunakan layanan lain, pindahkan layanan tersebut sebelum mengaktifkan DNS lokal.
2. Pilih **Buat zona → Zona primer**, masukkan domain dan nameserver, lalu buka **Kelola** untuk menambah rekaman. Gunakan `@` untuk domain itu sendiri atau nama seperti `www` untuk subdomain.
3. Izinkan port 53 masuk melalui UDP dan TCP pada firewall server serta firewall penyedia VPS.

## Pasang DNS Agent pada VPS sekunder terpisah

![DNS lokal — DNS Agent](../../../../assets/screenshots/id/local-dns-agents.webp)

1. Di server primer, buka **DNS → Local DNS → Server sekunder**. Masukkan IP, akun SSH root, dan kata sandi VPS sekunder, lalu pilih **Install and connect** (Pasang dan sambungkan).
2. Cocokkan fingerprint SSH yang ditampilkan dengan fingerprint yang diperoleh secara independen dari konsol VPS sekunder. Konfirmasikan hanya jika sama dan biarkan halaman terbuka untuk memantau progres.
3. Server primer harus dapat mengakses port TCP 22 VPS sekunder. Akun SSH root harus mengizinkan login dengan kata sandi. Jika IP SSH keluar server primer tidak cocok untuk transfer zona, buka **IP server primer** dan masukkan alamat yang bisa dijangkau server sekunder.
4. Setelah agent aktif, buka zona primer dan **Nameserver dan transfer zona**. Tetapkan nameserver sekunder, pilih IP yang telah tersimpan, simpan, lalu pilih **Periksa sinkronisasi**. Serial SOA yang sama menunjukkan revisi zona yang sama.

VPS sekunder hanya membutuhkan DNS Agent mandiri, bukan antarmuka web Mini Panel. Agent mendukung Debian, Ubuntu, dan sistem Enterprise Linux dengan DNF. **Buat zona → Zona sekunder** mengatur mesin yang menjalankan Mini Panel untuk menerima zona; gunakan **Server sekunder** untuk VPS lain.

Jika menggunakan kunci SSH atau login root dengan kata sandi dinonaktifkan, buka **Manual setup** (Penyiapan manual). Unduh agent dari [rilis 1.4.1](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1), verifikasi checksum dengan manifes bertanda tangan, lalu ikuti [panduan pendaftaran manual](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## Delegasikan domain

Uji kedua nameserver secara langsung melalui UDP dan TCP sebelum mengubah delegasi di registrar. Jika nameserver berada dalam domain yang didelegasikan, buat glue record di registrar. Rekaman yang disimpan di Mini Panel memperbarui DNS lokal, sedangkan DNS publik menggunakan nameserver yang sudah didelegasikan.
