---
title: Peringatan Telegram
description: Dapatkan pesan Telegram saat server atau situs web bermasalah, untuk satu mesin maupun banyak mesin.
---

![Halaman Telegram](../../../../assets/screenshots/en/notify.png)

Mini Panel dapat mengirim pesan Telegram saat ada yang salah: sebuah layanan berhenti, situs web tidak merespons, disk penuh, atau seseorang masuk dari alamat baru. Satu panel menjadi **hub**. Hub menyimpan bot, mengumpulkan laporan dari server Anda yang lain (para **agen**), dan mengirim pesan untuk semuanya ke satu obrolan.

Peringatan berjalan dalam layanannya sendiri, `mpn-notify`, sehingga tetap berfungsi saat panel dimulai ulang atau diperbarui.

## Menyiapkan hub

1. Di Telegram, kirim `/newbot` ke [@BotFather](https://t.me/BotFather) dan ikuti langkah-langkahnya. Anda akan mendapatkan token.
2. Buka **Telegram** di menu panel. Di bawah **This machine is the hub**, tempel token, beri nama mesin, lalu pilih bahasa pesan.
3. Kirim `/start` ke bot Anda. Untuk grup, tambahkan bot ke grup lalu kirim `/start` di sana.
4. Muat ulang halaman, pilih obrolan, lalu klik **Send the alerts to this chat**. Sebuah pesan uji akan masuk.

Dengan satu server saja, hanya ini yang Anda perlukan.

## Menambahkan server lain

1. Di hub, di bawah **Add a machine**, ketik nama untuk server baru dan alamat panel hub sebagaimana dijangkau oleh server lain (misalnya `https://203.0.113.10:2610`). Klik **Make a pairing code**.
2. Salin kodenya. Kode hanya ditampilkan sekali, hanya berlaku sekali, dan kedaluwarsa setelah 1 jam.
3. Di server lain, buka **Telegram**, tempel kode di bawah **This machine reports to a hub**, lalu klik **Connect**.

Agen melapor setiap menit. Kode memuat sidik jari sertifikat hub, sehingga sertifikat yang ditandatangani sendiri dapat digunakan dan tidak ada server lain yang bisa berpura-pura menjadi hub. Server lain harus dapat menjangkau port panel hub melalui HTTPS.

Halaman hub mencantumkan setiap mesin beserta CPU, memori, disk, versi, dan laporan terakhirnya. **Remove the machine** mencabut kuncinya.

## Apa yang dilaporkan

| Jenis | Kapan |
| --- | --- |
| Sumber daya | CPU atau memori melewati batas selama beberapa menit berturut-turut (bawaan 90% selama 5 menit), disk melewati batas (bawaan 90%) |
| Layanan | nginx, PHP-FPM, database, email, atau fail2ban berhenti |
| Situs web | sebuah situs web tidak merespons melalui nginx, diperiksa setiap 2 menit |
| Keamanan | masuk dari alamat IP baru, banyak percobaan masuk yang gagal, fail2ban memblokir sebuah alamat |
| Operasional | pencadangan gagal atau berhasil, sertifikat segera berakhir atau gagal diperpanjang, rilis Mini Panel baru |
| Perubahan penting | entri yang ditandai Important di [log aktivitas](/id/activity/) |

Sebuah masalah harus terlihat pada dua pemeriksaan berturut-turut sebelum dikirim, sehingga gangguan singkat tidak dilaporkan. Anda mendapat satu pesan saat masalah dimulai, pengingat setiap 30 menit selama masalah berlangsung, dan satu pesan saat masalah berakhir.

Batas dan jenis ditetapkan sekali di hub di bawah **What is reported**. Setiap mesin dapat memiliki aturannya sendiri: klik **Edit** di sebelahnya.

## Saat sebuah mesin diam

- Agen yang tidak melapor selama **3 menit** dilaporkan hilang, dan dilaporkan lagi saat kembali.
- Saat hub itu sendiri mati, setiap agen menyadarinya setelah 3 menit dan mengirim peringatannya langsung ke Telegram, dengan bot yang dibagikan hub. Saat hub kembali merespons, agen memberi tahu sekali.

## Perintah bot

Kirim `/status` ke bot di obrolan yang dipilih untuk mendapatkan ringkasan setiap mesin. Bot hanya menjawab obrolan itu.

## Mematikan peringatan

Di bawah **Turn alerts off**, ketik `off` dan konfirmasi. Pada hub, bot berhenti mengirim dan laporan agen gagal; daftar agen tetap disimpan. Pada agen, agen berhenti melapor; hapus agen tersebut di hub.

Token hanya disimpan di `/etc/mpn/notify.json`, yang dapat dibaca oleh root. Agen menyimpan salinannya untuk mengirim langsung saat hub mati.
