---
title: Menambahkan DNS melalui Cloudflare
description: Biarkan panel menambahkan record DNS domain email ke Cloudflare untuk Anda.
---

Jika domain email menggunakan name server Cloudflare, panel dapat menambahkan record DNS (MX, SPF, DKIM, DMARC) untuk Anda, sehingga Anda tidak perlu menyalinnya secara manual. Tombol **Add DNS through Cloudflare** berada di samping domain pada halaman [Email](/id/email/) atau tab Email milik situs web.

## Membuat API token

1. Buka halaman API token Cloudflare.
2. Pilih **Create Token** dan gunakan template **Edit zone DNS**.
3. Di bawah **Zone Resources**, pilih zona milik domain tersebut. Izin yang diperlukan: **Zone · DNS · Edit** dan **Zone · Zone · Read**.
4. Buat token, salin, tempelkan ke kolom **API token** di panel, lalu klik **Add records**.

Token hanya digunakan untuk satu kali proses ini dan **tidak disimpan** di server. Hapus token di Cloudflare setelahnya.

## Hasil untuk setiap record

- **Added**
- **Already exists**: dibiarkan apa adanya.
- **Differs from the existing record**: ada record lain di posisi ini, dan panel tidak menimpa maupun menghapusnya. Periksa dan ubah di Cloudflare jika Anda ingin mengubahnya.
- **Error**

Jika nama server email tidak memiliki record A dan mesin memiliki IP publik, panel juga menambahkan record A **tanpa proxy Cloudflare**, karena email tidak melewati proxy.

## Kesalahan umum

| Pesan | Yang harus dilakukan |
|---|---|
| Cloudflare rejected the token | Pastikan seluruh token telah disalin |
| Token lacks permission | Memerlukan Zone · DNS · Edit dan Zone · Zone · Read |
| No zone found for this domain | Pilih zona yang tepat saat membuat token |
| Cloudflare is rate limiting | Coba lagi setelah satu menit |
