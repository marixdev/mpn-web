---
title: Keamanan
description: Sertifikat SSL milik panel itu sendiri, web application firewall ModSecurity dengan aturan OWASP, fail2ban, dan alamat pengunjung di balik Cloudflare.
---

![Halaman Keamanan](../../../../assets/screenshots/id/security.png)

Halaman **Keamanan** mencakup: sertifikat SSL milik panel itu sendiri, pemblokiran serangan pada situs web (ModSecurity dengan aturan OWASP), pemblokiran otomatis alamat yang menebak kata sandi (fail2ban), dan pemindaian malware YARA opsional.

## Sertifikat SSL panel

Kartu pertama menunjukkan sertifikat yang digunakan panel. Instalasi baru menggunakan sertifikat **self-signed**, sehingga browser memperingatkan bahwa koneksi tidak aman saat Anda membuka panel melalui alamat IP. Terbitkan sertifikat untuk sebuah domain untuk menghilangkan peringatan tersebut.

Panel (port 2610) dan phpMyAdmin (port 2611) berbagi satu sertifikat, sehingga menerbitkannya sekali akan menghilangkan peringatan di kedua port.

| Sumber | Arti |
|---|---|
| **Self-signed** | Bawaan. Browser memberi peringatan; gunakan hanya sampai Anda memiliki domain |
| **Let's Encrypt** | Gratis, diperbarui otomatis 30 hari sebelum kedaluwarsa (dengan timer yang sama seperti sertifikat situs web) |
| **Sertifikat kustom** | Sertifikat yang Anda beli atau dapatkan dari tempat lain. Sertifikat ini tidak diperbarui otomatis |

Setelah sertifikat terpasang, kartu menampilkan domain, sumber, dan alamat akses. Peringatan muncul jika sertifikat **tidak mencakup** domain yang sedang digunakan.

### Terbitkan dengan Let's Encrypt

1. Pilih domain terpisah untuk panel, misalnya `panel.example.com`. Jangan gunakan nama situs web, panel menolaknya.
2. Arahkan record **A** domain ke alamat IP server. Kartu menunjukkan IP yang harus digunakan.
3. Buka port 80 ke Internet, termasuk di firewall penyedia VPS Anda.
4. Masukkan domain lalu klik **Terbitkan sertifikat**.

Panel memeriksa DNS terlebih dahulu. Jika domain belum mengarah ke server, panel melaporkan masalahnya alih-alih mengirim permintaan yang akan ditolak. Untuk verifikasi, panel membuka server block Nginx di port 80 khusus untuk domain panel. Server block itu menjawab tantangan Let's Encrypt dan meneruskan permintaan lainnya ke port panel. Alur kerja panel ini hanya menerbitkan sertifikat untuk nama domain.

### Tempel sertifikat kustom

Masukkan domain, lalu kolom **Sertifikat**, **Kunci privat**, dan **Rantai intermediate** (opsional), sama seperti di [tab SSL situs web](/websites/ssl/). Sertifikat harus mencakup domain di atas. Untuk sertifikat origin Cloudflare atau CA privat, centang opsi untuk tetap memasang meskipun browser tidak memercayai rantainya.

:::caution
Sertifikat kustom tidak diperbarui otomatis. Tempel sertifikat baru sebelum kedaluwarsa.
:::

### Alamat akses

Setelah sertifikat sesuai dengan domain, kartu mencantumkan alamat yang dapat digunakan:

- Panel: `https://domain:2610`, phpMyAdmin: `https://domain:2611`.
- Dengan sertifikat Let's Encrypt atau kustom yang sesuai dengan nama tersebut, Nginx juga melayani domain di port 443: panel di `https://domain` dan phpMyAdmin di `https://domain/pma/`. Membuka panel melalui IP tetap menggunakan dua port di atas.

:::note
Sesi masuk terikat pada alamat tempat sesi itu dibuat. Setelah mengubah sertifikat, buka panel menggunakan domain baru dan masuk kembali.
:::

### Kembali ke self-signed

Buka **Kembali ke sertifikat self-signed** dan klik **Gunakan sertifikat self-signed**. Panel berhenti merespons di domain tersebut dan hanya dapat diakses melalui alamat IP dengan sertifikat self-signed.

## Web application firewall

Firewall ini memeriksa setiap permintaan yang dikirim ke situs web untuk memblokir SQL injection, XSS, pembacaan file tanpa izin, eksekusi perintah jarak jauh, dan pemindai. Berlaku untuk setiap situs web. Panel dan phpMyAdmin dikecualikan.

| Mode | Arti |
|---|---|
| **Nonaktif** | Tanpa pemeriksaan, tidak ada paket yang dipasang |
| **Deteksi saja** | Mencatat permintaan yang akan diblokir oleh aturan, tetapi tetap meloloskannya |
| **Blokir** | Memblokir permintaan yang melanggar dan mengembalikan 403 |

:::tip
Jalankan **Deteksi saja** selama beberapa hari sebelum beralih ke **Blokir**, untuk melihat apakah ada plugin atau kode kustom yang terblokir secara keliru.
:::

Pada pertama kali, panel memasang `libnginx-mod-http-modsecurity` dan `modsecurity-crs`. Kumpulan aturan menggunakan sekitar 30 hingga 60 MB RAM. Permintaan yang terdeteksi dicatat ke `/var/log/mpn/modsec_audit.log` (disimpan 7 hari). Permintaan yang benar-benar diblokir juga ditulis ke `/var/log/mpn/sites/<website>/error.log`.

Pada Alpine 3.25 (AMD64/ARM64), ModSecurity dengan OWASP CRS tersedia pada profil memori lengkap (nominal 512 MiB atau lebih). Pilih Deteksi atau Blokir di Keamanan untuk memasang otomatis modul native Nginx 1.30.9 yang terverifikasi. Nonaktifkan melepas modul; fitur disembunyikan pada 256 MiB. Log audit Alpine: `/var/log/mpn-modsec/audit.log`.

## Alamat pengunjung di balik Cloudflare

Ketika situs web diproksi oleh Cloudflare, Nginx hanya melihat alamat Cloudflare. Aktifkan kartu **Alamat pengunjung di balik Cloudflare** agar log, fail2ban, dan firewall melihat alamat asli pengunjung. Dari terminal: `mpn security cloudflare -on -apply`.

Nginx mengambil alamat dari header `CF-Connecting-IP` hanya pada koneksi yang berasal dari jaringan yang dipublikasikan Cloudflare; header yang dikirim oleh pihak lain diabaikan. Nonaktif secara bawaan.

## fail2ban

fail2ban memblokir sebuah alamat IP setelah login SSH atau panel yang salah berulang kali, dan setelah banyak permintaan yang diblokir oleh aturan OWASP. Pemblokiran berlangsung selama 1 jam.

- **Alamat yang tidak pernah diblokir**: satu IP atau jaringan per baris. IP Anda saat ini selalu ditambahkan ketika Anda mengaktifkannya.
- **Jail**: SSH, Login panel, Diblokir oleh aturan OWASP. Tabel menunjukkan kegagalan, alamat yang sedang diblokir, dan total yang diblokir.
- **Buka blokir**: mencabut pemblokiran pada sebuah alamat secara langsung.

## Pemindaian malware dengan YARA

Mulai versi 1.2.7, **Keamanan → Pemindaian malware** dapat memindai PHP dan JavaScript situs web untuk pola yang terkait dengan webshell, backdoor, dan miner Node.js. Aktifkan untuk memasang YARA dan mengaktifkan pemindaian malam hari; **Pindai sekarang** menjalankan pemeriksaan segera. Halaman menampilkan temuan per situs web, dan sebuah temuan dapat diabaikan setelah ditinjau.

Tugas malam hari berjalan dengan prioritas CPU dan disk rendah, dibatasi hingga 25% dari satu inti CPU. Tugas ini biasanya hanya membaca file baru atau yang berubah, melewati `node_modules` dan `vendor`, serta melewati file yang lebih besar dari 2 MB. Pengecualian ini berarti tidak setiap file diperiksa. Sebuah temuan perlu diselidiki; hasil bersih tidak membuktikan bahwa sebuah situs web bebas dari malware. Pemindai hanya melaporkan: tidak mengarantina, menghapus, atau mengubah file situs web.

Perintah SSH (jalankan sebagai root):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

Untuk mengabaikan temuan yang sudah ditinjau, gunakan `mpn scan ignore -site example-com -file path/to/file.php -apply`. Path bersifat relatif terhadap document root situs web tersebut.
