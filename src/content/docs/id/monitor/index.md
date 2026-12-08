---
title: Pemantauan
description: Pantau CPU, memori, disk, jaringan, dan layanan server.
---

![Halaman Pemantauan](../../../../assets/screenshots/en/monitor.png)

Halaman **Pemantauan** menampilkan kondisi prosesor, memori, disk, dan jaringan. Metrik diambil sampelnya setiap 30 detik. Panel menyimpan sampel terperinci selama 24 jam terakhir dan menyimpan riwayat hingga 30 hari. Panel yang baru dipasang memerlukan beberapa menit untuk mengumpulkan dua sampel sebelum grafik muncul.

## Rentang waktu

Pilih **1 jam**, **6 jam**, **24 jam**, **7 hari**, atau **30 hari** untuk mengubah rentang grafik. Setiap grafik juga dapat dilihat sebagai tabel.

Data 24 jam terakhir mempertahankan detail sampel 30 detik yang asli. Riwayat yang lebih lama dipadatkan menjadi rata-rata 5 menit untuk mengurangi penggunaan penyimpanan. Akibatnya, lonjakan singkat pada data yang lebih lama dapat menjadi tersamarkan.

## Metrik

- **Prosesor**: penggunaan CPU dan jumlah inti.
- **Memori**: memori yang digunakan, tidak termasuk cache sistem yang dapat diambil kembali, ditambah swap.
- **Rata-rata beban**: beban 1 menit dibandingkan dengan jumlah inti. Beban yang sama dengan jumlah inti berarti penuh. Label: Normal, Cukup tinggi, Kelebihan beban.
- **Waktu aktif**: sejak boot terakhir.
- **Disk**: penggunaan per partisi. Label **Hampir terisi** dan **Nyaris penuh** memberi peringatan dini.
- **Jaringan**: kecepatan terima dan kirim di seluruh antarmuka jaringan fisik.
- **Layanan**: Berjalan, Berhenti, atau Gagal. Kelola di [Layanan](/id/services/).
