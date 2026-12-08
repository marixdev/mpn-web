---
title: Terminal
description: Command line di browser, masuk sebagai akun milik website itu sendiri.
---

Tab **Terminal** membuka sesi command line di browser, masuk sebagai akun sistem milik website itu sendiri. Sesi ini hanya memiliki izin akun tersebut dan tidak dapat menyentuh website lain.

Panel tidak menyimpan apa pun yang Anda ketik atau lihat di terminal.

## Persyaratan

Terminal memerlukan login SSH/SFTP yang diaktifkan untuk website, lihat [SSH/SFTP](/id/websites/ssh/). Jika dinonaktifkan, tab akan menampilkan pemberitahuan dengan tautan ke Overview tempat Anda dapat mengaktifkannya.

## Status sesi

- **Connecting…** lalu **Connected**.
- **Session ended**: Anda mengetik `exit` atau sesi telah ditutup.
- **Could not connect**: biasanya kunci panel rusak. Buka kartu SSH/SFTP di Overview di Overview lalu klik **Restore key**.

Terminal dan file manager terhubung melalui SSH ke server itu sendiri, pada port yang didengarkan oleh sshd. Port selain 22, yang ditetapkan oleh penyedia Anda atau diubah di [Firewall › Service ports](/firewall/#service-ports), akan ditemukan secara otomatis.

Jumlah terminal yang dapat dibuka sekaligus dibatasi. Jika panel melaporkan terlalu banyak terminal, tutup sesi yang lebih lama lalu coba lagi.
