---
title: Berkas
description: Kelola berkas situs web di browser, termasuk unggah, edit, kompresi, izin akses, potong, salin, dan tempel.
---

Tab **Berkas** adalah pengelola berkas situs web. Setiap tindakan dijalankan sebagai akun sistem situs web tersebut melalui SFTP, sehingga hanya dapat menyentuh berkas situs web itu dan memiliki persis izin akses akun tersebut.

![Tab Berkas yang menampilkan direktori htdocs](../../../../assets/screenshots/id/site-files.png)

## Persyaratan

Tab Berkas memerlukan login SSH/SFTP yang diaktifkan untuk situs web, lihat [SSH/SFTP](/websites/ssh/). Jika panel menyatakan tidak dapat masuk sebagai akun situs web, buka kartu SSH/SFTP dan periksa kunci panel.

## Menjelajahi

- Bilah jalur di bagian atas menampilkan direktori yang sedang dibuka. Klik bagian dari jalur untuk kembali ke sana, atau klik **Naik satu tingkat**.
- Klik nama direktori untuk membukanya. Klik nama berkas teks untuk mengeditnya.
- **Filter berdasarkan nama** menyembunyikan entri yang tidak cocok dengan yang Anda ketik.
- Klik header kolom **Nama**, **Ukuran**, atau **Diubah** untuk mengurutkan.

Setiap direktori menampilkan hingga 5.000 entri. Jika lebih banyak, panel akan memberi tahu; gunakan [Terminal](/websites/terminal/) atau SFTP untuk melihat semuanya.

## Membuat dan mengunggah

- **Berkas baru** dan **Direktori baru** membuat entri di direktori yang sedang dibuka.
- **Unggah** membuka pemilih berkas. Anda juga dapat menyeret berkas ke halaman. Bilah progres ditampilkan saat mengunggah. Centang **Timpa berkas yang ada** untuk mengganti berkas dengan nama yang sama.

Setiap unggahan dapat berukuran hingga 1 GB.

## Memilih beberapa entri

Centang kotak di sisi kiri setiap baris, atau kotak di header tabel untuk memilih semua. Saat entri dipilih, bilah alat muncul dengan **Potong**, **Salin**, **Kompres yang dipilih**, **Ubah izin akses**, dan **Hapus**. Klik **Hapus pilihan** untuk membatalkan.

## Menu klik kanan

Klik kanan sebuah entri untuk membuka menunya. Menu bergantung pada entri: berkas memiliki **Unduh** (berkas teks juga memiliki **Edit**, berkas ZIP juga memiliki **Ekstrak**), direktori memiliki **Buka**. Klik kanan area kosong untuk **Unggah**, **Berkas baru**, **Direktori baru**, **Segarkan**, dan **Tempel**.

![Menu klik kanan pada index.html](../../../../assets/screenshots/en/site-files-menu.png)

## Potong, salin, dan tempel

1. Pilih satu entri atau lebih, lalu pilih **Potong** atau **Salin** (dari bilah alat, menu klik kanan, atau pintasan).
2. Buka direktori tujuan. Sebuah bilah di atas tabel menunjukkan berapa banyak entri yang menunggu untuk ditempel.
3. Klik **Tempel N entri di sini**, atau klik kanan sebuah direktori dan pilih **Tempel** untuk menempel ke dalamnya.

![Bilah tempel dan menu klik kanan pada sebuah direktori](../../../../assets/screenshots/en/site-files-paste.png)

**Potong** memindahkan entri, **Salin** membuat salinan. Klik **Batal** pada bilah tempel untuk membuangnya. Daftar tunggu hanya ada di tab browser yang sedang dibuka dan hanya berfungsi di dalam situs web yang sama.

Sebuah direktori tidak dapat ditempel ke dalam dirinya sendiri atau ke dalam salah satu subdirektorinya. Jika terjadi kesalahan di tengah proses, panel melaporkan berapa banyak berkas dan direktori yang telah diproses sebelum kesalahan terjadi.

## Mengedit berkas

Pilih **Edit** untuk membuka berkas di editor dengan penyorotan sintaks. Tekan **Ctrl+S** untuk menyimpan. Panel hanya membuka berkas teks di bawah 2 MB.

Jika berkas diubah di tempat lain setelah Anda membukanya, panel tidak langsung menimpanya dan memberi tahu Anda. Perubahan Anda tetap ada di halaman; simpan lagi untuk menimpa.

## Mengompres dan mengekstrak

- **Kompres** (atau **Kompres yang dipilih**) membuat berkas ZIP di direktori yang sedang dibuka. Anda yang menentukan namanya.
- **Ekstrak** membuka berkas ZIP ke direktori yang sedang dibuka. Centang **Timpa saat mengekstrak** untuk mengganti berkas yang ada.

Panel melewati tautan dan berkas khusus di dalam ZIP, dan menolak berkas ZIP yang akan menulis di luar direktori tujuan.

## Mengubah izin akses

Pilih satu atau beberapa berkas atau folder, lalu tekan **F8** untuk membuka dialog **Ubah izin akses** (chmod). Periksa pilihan dan konfirmasikan di dialog.

**Ubah izin akses** membuka dialog dengan sembilan kotak (izin baca, tulis, dan eksekusi untuk pemilik, grup, dan lainnya) atau kolom oktal seperti `644`. Untuk direktori, Anda dapat menerapkan perubahan ke isinya secara rekursif, dengan memilih hanya berkas, hanya direktori, atau keduanya. Nilai umum: berkas `644`, direktori `755`.

Jika akun situs web tidak berada dalam grup sebuah direktori, sistem dapat menghapus bit setgid-nya saat izin akses diubah. Panel memberi tahu Anda saat hal ini terjadi.

## Pintasan keyboard

Pintasan hanya berfungsi saat Anda tidak sedang mengetik di sebuah kolom.

| Tombol | Tindakan |
|---|---|
| **F2** | Ganti nama entri yang dipilih |
| **F8** | Buka dialog izin akses (chmod) untuk item yang dipilih |
| **Delete** | Hapus entri yang dipilih |
| **Ctrl+X** | Potong |
| **Ctrl+C** | Salin (saat tidak ada teks yang dipilih di halaman) |
| **Ctrl+V** | Tempel ke direktori yang sedang dibuka |
| **Esc** | Tutup menu, hapus pilihan |

:::caution
Penghapusan tidak dapat dibatalkan. Direktori yang dihapus akan hilang beserta seluruh isinya. Buat [pencadangan](/websites/backups/) sebelum menghapus sesuatu yang penting.
:::
