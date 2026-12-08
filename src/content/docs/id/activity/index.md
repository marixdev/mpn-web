---
title: Log aktivitas
description: Lihat siapa melakukan apa di panel, dari alamat IP mana, dan dengan hasil apa.
---

![The Activity page](../../../../assets/screenshots/en/activity.png)

Halaman **Activity** mencatat apa saja yang dilakukan melalui panel: login, situs web yang dibuat atau dihapus, file yang diubah, database, SSL, backup, serta perubahan firewall dan keamanan. Setiap entri menampilkan waktu, alamat IP, situs web, dan apakah tindakan tersebut berhasil. Entri terbaru ditampilkan paling atas.

Setiap situs web juga memiliki tab **Activity** yang hanya berisi entri untuk situs web tersebut.

## Filter

- **Website**, **Kind**, dan **IP address** mempersempit daftar.
- **From** dan **To** untuk memilih rentang tanggal.
- **Export CSV** mengunduh hingga 1000 entri terbaru yang sesuai dengan filter.

Entri yang ditandai **Important** adalah perubahan yang sulit dibatalkan, seperti menghapus situs web atau database, mengganti kata sandi, mematikan firewall, atau menghapus sebuah layanan. Jika [Telegram alerts](/id/notify/) aktif, entri ini juga dikirim ke Telegram.

## Apa yang dicatat

- Entri disimpan selama **90 hari**.
- Kata sandi, kunci, sertifikat, isi file, dan apa yang diketik di terminal **tidak pernah** ditulis. Terminal hanya mencatat bahwa sebuah sesi dibuka.
- Hanya proses root dari panel yang menulis log, sehingga tidak ada yang dapat mengubah atau menghapus entri melalui panel.
- Pekerjaan yang dilakukan panel secara otomatis, seperti backup malam hari, menampilkan **system** sebagai alamat IP.
