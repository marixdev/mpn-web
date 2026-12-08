---
title: Email
description: Server email Anda sendiri dengan Postfix, Dovecot, dan OpenDKIM; domain, kotak surat, dan alias.
---

![Halaman Email di panel](../../../../assets/screenshots/en/email.png)

Halaman **Email** mengelola server email untuk seluruh server: halaman ini menerima dan mengirim email untuk domain situs web Anda, dan kotak surat dibaca melalui IMAP. Server email hanya dipasang saat Anda mengaktifkannya.

## Mengaktifkan server email

Saat diaktifkan, panel memasang Postfix (menerima dan mengirim), Dovecot (kotak surat, IMAP), dan OpenDKIM (penandatanganan). Ketiga layanan ini menggunakan sekitar 40 hingga 80 MB RAM. Menonaktifkannya akan menghentikan layanan dan mempertahankan kotak surat serta kunci DKIM.

1. Masukkan **Mail server name**, misalnya `mail.example.com`.
2. Arahkan record **A**-nya ke IP server, lalu atur **PTR** (reverse DNS) dari IP tersebut ke nama yang sama di penyedia hosting Anda.
3. Klik **Enable mail server**.

Panel membuka port email di firewall jika firewall panel aktif. Banyak penyedia VPS memblokir port 25 keluar. Minta mereka membukanya jika email tidak terkirim.

Jika Exim, Sendmail, atau OpenSMTPD menggunakan port 25 di mesin tersebut, hapus terlebih dahulu.

## Sertifikat TLS

Sertifikat awal bersifat self-signed, sehingga aplikasi email akan menampilkan peringatan. Klik **Get Let's Encrypt certificate** untuk nama server email sebelum digunakan secara nyata. Hal ini memerlukan record A yang benar dan Nginx berjalan di port 80. Panel memperbaruinya secara otomatis.

## Domain email

Tambahkan domain di **Mail domains**. Panel membuat kunci DKIM dan menampilkan record DNS yang perlu ditambahkan (MX, SPF, DKIM, DMARC). DMARC dimulai dalam mode pemantauan (`p=none`).

Jika domain menggunakan Cloudflare, lihat [Menambahkan DNS melalui Cloudflare](/id/email/cloudflare/).

## Kotak surat dan alias

Anda juga dapat mengelola kotak surat dan alias di tab **Email** pada setiap situs web.

- **Mailboxes**: nama, kata sandi 10 hingga 128 karakter (panel hanya menyimpan hash-nya), dan ukuran maksimum opsional.
- **Aliases**: email yang dikirim ke alias diteruskan ke hingga 20 alamat tujuan, termasuk yang berada di domain lain.
- Menghapus domain akan menghapus semua kotak surat dan alias miliknya dari panel. Centang kotak tambahan untuk juga menghapus email tersimpan di disk.

### Membuat kotak surat dari file

Di tab **Email** pada situs web, formulir kotak surat baru dimulai dengan kata sandi acak yang dapat diedit. Untuk pembuatan massal, unggah satu file CSV UTF-8, Excel `.xlsx`, atau TXT UTF-8 dengan hingga 50 kotak surat dan ukuran maksimum 256 KiB. Gunakan `address,password,quota_mb` pada CSV atau lembar Excel pertama, atau satu alamat per baris pada TXT. Gunakan nama lokal atau alamat lengkap pada domain email situs web tersebut. Kosongkan kata sandi untuk membuatnya otomatis, lalu salin kata sandi yang dibuat dari hasil sebelum meninggalkan halaman.

## Pengaturan klien email

- **Masuk (IMAP)**: nama server email Anda, port 993 (SSL/TLS).
- **Keluar (SMTP)**: port 465 (SSL/TLS) atau 587 (STARTTLS).
- Nama pengguna adalah alamat email lengkap.

Selanjutnya: [Webmail](/id/email/webmail/).
