---
title: Firewall
description: Kontrol lalu lintas masuk dan blokir alamat IP atau jaringan tertentu.
---

![The Firewall page](../../../../assets/screenshots/id/firewall.png)

Halaman **Firewall** memblokir setiap koneksi ke server kecuali yang Anda izinkan. Panel menggunakan nftables.

## Selalu terbuka

Port **SSH** dan port **panel** (beserta phpMyAdmin) selalu terbuka dan tidak dapat dihapus, sehingga Anda tidak bisa terkunci di luar. Keduanya dibaca dari sshd dan nginx setiap kali aturan dimuat, sehingga port SSH selain 22 yang ditetapkan penyedia Anda sudah terbuka sejak awal.

## Port layanan

Kartu **Port layanan** memindahkan SSH, panel, phpMyAdmin, atau webmail ke port lain. Masukkan port baru di samping layanan lalu klik **Ubah**. Aturan firewall dan jail fail2ban mengikuti perubahan tersebut.

SSH dan panel diubah dalam dua langkah, sehingga port yang salah tidak akan mengunci Anda:

1. Port baru dibuka di samping port lama. Keduanya berfungsi.
2. Periksa port baru. Untuk SSH, buka sesi SSH baru melalui port tersebut; sesi yang sedang terbuka tetap terbuka. Untuk panel, klik **Buka panel di port …**.
3. Tutup port lama: **Berfungsi, tutup …** untuk SSH, **Tutup port …** pada halaman panel yang dibuka di port baru. **Batal, pertahankan port lama** akan mengembalikannya.

Jika tidak ada tindakan selama 10 menit, hanya port lama yang dipulihkan.

phpMyAdmin dan webmail diubah dalam satu langkah. Memindahkan panel tidak mengubah port keduanya. Port webmail yang ditetapkan saat webmail nonaktif akan digunakan ketika webmail diaktifkan. Melalui domain panel (`/pma/`, `/webmail/`), port tidak berpengaruh.

| Layanan | Port yang diizinkan |
|---|---|
| SSH | 1 sampai 65535 |
| Panel, phpMyAdmin, webmail | 1024 sampai 65535 |

Port yang digunakan oleh situs web (80, 443), email, MySQL, PHP-FPM, layanan lain, situs Node.js atau Python, atau program lain akan ditolak.

:::caution
Jika penyedia Anda memiliki firewall sendiri (security group, cloud firewall), buka port baru di sana sebelum Anda mengubahnya. Panel tidak dapat mengubah firewall tersebut.
:::

Hal yang sama dapat dilakukan dari SSH, berguna jika panel tidak dapat diakses:

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # or: mpn port cancel -service ssh -apply
```

Port SSH diubah di `/etc/ssh/sshd_config.d/00-mpn-port.conf`. Baris `Port` di file lain dijadikan komentar, dan file asli disimpan di `/var/backups/mpn-ssh-port`. Jika `sshd -t` menolak hasilnya, semua file dikembalikan. Konfigurasi dengan `ListenAddress` yang menyebut port-nya sendiri tidak diubah; ubahlah secara manual.

## Mengaktifkan firewall

Klik **Aktifkan firewall**. Pertama kali, panel memasang nftables jika belum ada dan membuka port 80 dan 443 (situs web) serta port SSH dan panel. Server tetap dapat mengakses Internet seperti biasa.

**Nonaktifkan firewall** mempertahankan aturan dan hanya menghentikan penerapannya. Jika mesin menjalankan ufw, matikan terlebih dahulu: dua firewall sekaligus membuat aturan tidak dapat diprediksi. Pada AlmaLinux, Rocky Linux, dan CentOS Stream, penginstal sudah mematikan firewalld.

## Menambahkan aturan

| Bidang | Arti |
|---|---|
| **Tindakan** | Izinkan atau Blokir |
| **Protokol** | TCP, UDP, atau keduanya |
| **Port** | Satu port (`443`), rentang (`8000-8100`), atau kosong untuk semua port |
| **Dari alamat** | Satu IP (`203.0.113.7`) atau jaringan (`203.0.113.0/24`); kosong untuk semua alamat |
| **Catatan** | Opsional |

Ada batas maksimum jumlah aturan, ditampilkan di samping tombol tambah.

## Blokir alamat

Bagian **Blokir alamat** memblokir IP atau jaringan dari seluruh server, misalnya alamat yang menebak kata sandi.

:::note
Halaman menampilkan alamat IP Anda saat ini. Aturan yang akan memblokir alamat ini dari SSH atau panel akan ditolak.
:::
