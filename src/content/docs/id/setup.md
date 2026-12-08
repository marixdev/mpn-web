---
title: Penyiapan awal
description: Buat akun administrator pertama untuk panel.
---

Setelah [menginstal](/id/install/), buka **tautan penyiapan** yang dicetak oleh installer, dengan format `https://<vps-ip>:2610/setup?t=…`. Tautan ini membawa kunci sekali pakai. Jika dibuka tanpa kunci, `/setup` menampilkan bahwa halaman terkunci, sehingga orang yang mengetahui alamat panel tidak dapat membuat akun.

Jika Anda kehilangan tautan tersebut, masuk ke server melalui SSH dan jalankan perintah di bawah ini untuk mencetaknya kembali. Pesan login SSH juga menampilkannya sampai akun dibuat.

```bash
mpn web setup-link
```

![Halaman penyiapan awal dengan formulir untuk membuat nama pengguna dan kata sandi administrator](../../../assets/screenshots/en/setup.png)

## Membuat akun

Isi formulir:

- **Nama pengguna**: hanya huruf kecil, angka, serta tanda hubung/garis bawah, dan harus diawali dengan huruf.
- **Kata sandi**: minimal 12 karakter. Frasa sandi cocok digunakan, misalnya `purple-horse-jumps-the-fence`.
- **Konfirmasi kata sandi**: harus sama dengan kata sandi di atas.

Klik **Create account and sign in**. Panel menyimpan akun ke `/var/lib/mpn-web/account.json` (dikelola langsung oleh panel tanpa helper root) dan langsung membawa Anda ke halaman utama.

:::caution[Hanya satu akun]
Mini Panel mendukung satu akun administrator dan tidak memiliki peran per pengguna. Lindungi akun dengan [autentikasi dua faktor](/id/account-settings/).
:::

## Setelah akun dibuat

- Kunci penyiapan dihapus dan `/setup` tidak lagi dapat dibuka; mulai sekarang Anda masuk melalui [halaman login](/id/login/) biasa.
- Sebaiknya segera aktifkan [autentikasi dua faktor (2FA)](/id/account-settings/), terutama jika panel terbuka di IP publik tanpa pembatasan firewall terhadap siapa yang dapat mengaksesnya.
