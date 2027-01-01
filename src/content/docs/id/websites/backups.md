---
title: Pencadangan
description: Pencadangan malam hari dan manual, jumlah salinan yang disimpan, pemulihan, serta menyalin cadangan dari server ke Google Drive, S3, B2, SFTP, dan 50 penyedia penyimpanan lainnya.
---

## Dukungan dan batasan 1.5.0

- Cadangan mencakup snapshot SQLite konsisten dengan WAL; pemulihan tidak menimpa ID yang ada. Di Alpine, DNS Agent memakai OpenRC terpisah; DNS otoritatif perlu TCP dan UDP 53.

Tab **Backups** mengelola pencadangan file dan database sebuah situs web.

## Pencadangan otomatis

Setiap malam sekitar pukul 03:30, setiap situs web dicadangkan. Cadangan tersimpan di server ini (`/var/backups/mpn`), sehingga **tidak melindungi Anda jika server hilang**. Aktifkan [pencadangan off-site](#off-site-backup) di bawah.

## Cadangan yang disimpan

Kartu **Backups to keep** menentukan berapa banyak cadangan terbaru dari situs web yang disimpan, dari 1 hingga 365. Nilainya 7 sampai Anda mengubahnya.

- Pencadangan malam hari, cadangan yang dibuat dengan **Back up**, dan salinan ke penyimpanan off-site semuanya menyimpan sejumlah itu.
- Angka yang lebih kecil langsung menghapus cadangan lama dari situs web tersebut.
- Setiap situs web memiliki angkanya sendiri.

Melalui SSH: `mpn backup keep -site NAME -n 3 -apply` (tanpa `-n`, perintah ini menampilkan angka saat ini).

## Disimpan di server ini

Ketika [pencadangan off-site](#off-site-backup) aktif untuk sebuah situs web, kartu tersebut juga memiliki **Kept on this server**, dari 0 hingga angka di atas. Cadangan di luar jumlah itu dihapus dari server, tetapi hanya setelah salinan masing-masing di penyimpanan diperiksa sepenuhnya; cadangan yang tidak dapat diperiksa tetap disimpan. Penyimpanan tetap menyimpan jumlah penuh.

- Menyimpan angka tersebut langsung memulai penyalinan, sehingga cadangan lama terhapus dalam beberapa menit dan tidak menunggu malam berikutnya. Halaman tidak menyegarkan diri sendiri: muat ulang halaman.
- Angka 0 berarti tidak ada yang disimpan di server lebih lama dari waktu yang dibutuhkan untuk menyalin. Cadangan yang penyalinannya gagal tetap berada di server.
- Jika penyalinan sedang berjalan, angka tersebut disimpan dan cadangan lama dihapus setelah penyalinan berikutnya.

Melalui SSH: `mpn backup local -site NAME -n 2 -apply` (tanpa `-n`, perintah ini menampilkan angka saat ini). Hanya berfungsi untuk situs web yang penyalinan off-site-nya aktif.

## Daftar cadangan

Setiap baris menampilkan **Time**, **State** (Complete / Incomplete / Unreadable), **Content** (Files, DB), dan **Size**.

## Cadangkan sekarang

Klik **Back up** di bagian **Back up now** untuk membuat salinan manual, misalnya sebelum memperbarui WordPress.

## Memulihkan

Klik **Restore** pada salinan yang Anda inginkan, lalu pilih file, database, atau keduanya.

:::caution
Pemulihan menggantikan file dan tabel database yang cocok di server dengan versi dari cadangan. File dan tabel yang dibuat setelah pencadangan tetap ada. Jika kondisi saat ini penting, buat cadangan baru terlebih dahulu.
:::

## Pencadangan off-site

Setelah setiap pencadangan malam hari, salinan baru dikirim ke penyimpanan yang Anda pilih, sehingga cadangan tetap aman jika server rusak. Koneksi ini dipakai bersama oleh semua situs web; setiap situs web mengaktifkan atau menonaktifkan penyalinan secara terpisah.

### Penyedia penyimpanan

Daftar **Choose the storage** memiliki kotak pencarian. Daftar ini menawarkan:

| Penyimpanan | Yang Anda perlukan |
|---|---|
| **Google Drive** | Client ID dan Client secret dari Google Cloud Console. Lihat [Google Drive](#google-drive). |
| **Google Drive (rclone token)** | Token dari `rclone authorize "drive"` di komputer Anda. Lihat [Getting a token](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, S3 lainnya) | Access key ID, secret access key, bucket; endpoint dan region bergantung pada penyedia. Untuk Cloudflare R2, endpoint-nya adalah `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID dan application key, sebaiknya dibatasi untuk satu bucket. Bucket harus sudah ada. |
| **SFTP** | Host, port, pengguna, kata sandi atau kunci privat tanpa passphrase, dan **host key** dalam bentuk `ssh-ed25519 AAAA…` (dapatkan dengan `ssh-keyscan -t ed25519 <host>` di mesin tepercaya). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | Alamat WebDAV dan sebuah akun. Untuk Nextcloud, alamatnya adalah `https://<host>/remote.php/dav/files/<user>/`; gunakan kata sandi aplikasi. |
| **FTP** | Host, port, pengguna, kata sandi. TLS (FTPS) aktif secara default; matikan hanya jika server FTP tidak mendukungnya, karena kata sandi dan data kemudian melintasi jaringan tanpa enkripsi. |

Daftar tersebut juga memuat penyimpanan lain yang didukung rclone. Kolom isiannya adalah opsi asli rclone, dalam bahasa Inggris.

- **Masuk melalui browser** (lihat [Signing in to a storage](#signing-in-to-a-storage)): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Kunci, akun, atau alamat**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (dan Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (share Windows, NAS), Hadoop HDFS.

### Menghubungkan

1. Di tab **Backups**, pada kartu **Off-site backup**, di bawah **Choose the storage**, pilih jenis penyimpanan dan isi kolomnya. **Folder in the storage** bersifat opsional; kolom ini menempatkan cadangan di folder tersendiri, seperti `server1`.
2. Klik **Connect and test**. Panel menulis file kecil, membacanya kembali, lalu menghapusnya; koneksi disimpan hanya jika ketiganya berhasil. Jika tidak, panel memberi tahu langkah mana yang gagal dan tidak menyimpan apa pun.
3. Untuk setiap situs web, klik **Enable copying**. Anda juga dapat mengklik **Copy now** untuk menjalankan satu penyalinan di latar belakang.

Cadangan disimpan di `mpn-backups/<website>/<time>/`. Penyimpanan menyimpan salinan sebanyak [Backups to keep](#backups-to-keep) milik situs web dan menghapus yang lebih lama. Penyalinan yang terputus akan melanjutkan bagian yang kurang pada kesempatan berikutnya.

### Masuk ke penyimpanan

Untuk penyimpanan yang masuk melalui browser (Google Drive, OneDrive, Dropbox, Box, pCloud, dan lainnya dalam daftar di atas), pilih penyimpanan tersebut lalu klik **Sign in to …**. Tidak ada yang perlu dipasang di komputer Anda.

1. Klik tautan yang ditampilkan panel dan izinkan akses.
2. Penyimpanan kemudian menampilkan kode, atau browser menampilkan halaman yang tidak dapat dijangkau (`localhost:53682`). Itu wajar. Salin kodenya, atau seluruh alamat dari bilah alamat.
3. Tempel ke panel dan klik **Connect**. Panel menguji penyimpanan dengan file kecil.

Proses masuk dapat diselesaikan hingga waktu yang ditampilkan panel, dan dapat dibatalkan. **Use your own app** menggunakan client ID dan secret milik Anda sendiri. Tanpa itu, proses masuk memakai aplikasi rclone, yang dipakai bersama oleh semua pengguna rclone dan dapat diperlambat oleh penyedia.

Jika cara ini tidak berhasil untuk suatu penyimpanan, buat token di komputer Anda sendiri seperti dijelaskan di bawah, lalu tempel.

### Mendapatkan token dengan rclone authorize

Proses masuk di atas sudah cukup bagi kebanyakan orang. Gunakan token jika Anda lebih menyukainya, atau jika proses masuk tidak berhasil. Penyimpanan yang masuk melalui browser (Google Drive dengan token, OneDrive, Dropbox, Box, pCloud…) memerlukan token yang dibuat di komputer Anda sendiri dengan [rclone](https://rclone.org/downloads/). Tidak ada yang perlu dipasang di server.

Perintah di bawah memakai `drive` (Google Drive). Untuk penyimpanan lain, gunakan jenisnya:

| Penyimpanan | Jenis |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. Unduh rclone untuk komputer Anda dan ekstrak.**

| Sistem | Unduhan |
|---|---|
| Windows (64-bit) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64-bit) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64-bit) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Buka terminal di folder hasil ekstrak dan jalankan rclone authorize.**

- **Windows**: buka folder yang berisi `rclone.exe`, klik bilah alamat, ketik `cmd`, lalu tekan Enter. Command Prompt terbuka di folder tersebut. Jalankan:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: di Terminal, masuk ke folder (ketik `cd `, seret folder ke jendela, tekan Enter). Pada pertama kali, hapus karantina unduhan, lalu jalankan rclone:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: di terminal, di folder hasil ekstrak:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Dengan Homebrew (macOS) atau pengelola paket, Anda dapat memasang rclone sebagai gantinya (`brew install rclone`, atau `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) dan menjalankan `rclone authorize "drive"` di mana saja.

**3. Izinkan akses di browser.**

rclone membuka browser Anda. Masuk ke akun yang akan menyimpan cadangan dan klik **Allow**. Browser kemudian menampilkan *Success!* pada alamat `http://127.0.0.1:53682/`. Jika browser tidak terbuka, salin tautan `http://127.0.0.1:53682/auth?state=[REDACTED_PARAM] dari terminal ke browser di komputer yang sama. Biarkan terminal tetap terbuka sampai token dicetak.

**4. Salin token.**

Terminal mencetak:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Salin JSON dari `{` sampai `}`. Menyalin baris panah bersamanya juga berfungsi: panel akan menghapusnya.

**5. Tempel di panel.**

Di **Choose the storage**, buka **Google Drive (rclone token)**, tempel JSON di **OAuth Access Token as a JSON blob** (kolom `token`), biarkan kolom lain kosong, dan klik **Connect and test**.

:::note
- Mengosongkan **Google Application Client Id** dan **Client Secret** berarti memakai kunci bersama rclone. Ini berfungsi, tetapi Google membatasi kecepatan seluruh pengguna rclone secara bersama-sama, sehingga cadangan besar bisa lambat. Untuk kecepatan penuh, [buat client ID Anda sendiri](https://rclone.org/drive/#making-your-own-client-id) dan jalankan `rclone authorize "drive" "<client id>" "<client secret>"`, lalu masukkan ID dan secret yang sama di panel.
- Token dari `rclone authorize "drive"` memberi akses ke seluruh Drive. Jika panel hanya boleh melihat file miliknya sendiri, gunakan [OAuth client Anda sendiri](#google-drive).
- Token adalah kunci menuju akun. Jangan kirimkan kepada siapa pun; panel menyimpannya di file yang hanya dapat dibaca root.
:::

### Google Drive

Ada dua cara menghubungkan Google Drive:

- **Dengan token** (di atas): paling cepat, tidak perlu pengaturan di Google.
- **Dengan OAuth client Anda sendiri**: panel hanya meminta scope `drive.file`, sehingga hanya melihat file yang dibuatnya sendiri.

Untuk OAuth client Anda sendiri:

1. Di [Google Cloud Console](https://console.cloud.google.com/), buat proyek (atau pilih yang ada).
2. **APIs & Services → Library**: cari **Google Drive API** dan klik **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): pilih **External**, isi nama aplikasi dan email Anda, dan di bawah **Audience** tambahkan akun Google Anda sebagai **Test user** (atau klik **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, jenis **TVs and Limited Input devices**. Salin **Client ID** dan **Client secret**.
5. Di panel, buka **Google Drive** (bukan yang bertuliskan "rclone token"), masukkan keduanya, dan klik **Connect Google Drive**.
6. Buka alamat yang ditampilkan, masuk ke Google dan masukkan kode, lalu kembali dan klik **I have authorized access**.

:::note
Selama aplikasi berstatus **Testing**, Google mengakhiri sesi masuk setelah 7 hari dan penyalinan berhenti dengan pesan untuk menghubungkan ulang. Publikasikan aplikasi (langkah 3) untuk menghindarinya; Google tidak perlu memverifikasi aplikasi yang hanya Anda gunakan sendiri.
:::

### Memulihkan dari penyimpanan off-site

Klik **View backups in the storage** untuk mendaftar salinan situs web, lalu **Download to server** pada salinan yang Anda perlukan. Pengunduhan berjalan di latar belakang. Panel memeriksa setiap file dan hanya menerima cadangan yang ditandatangani oleh mesin ini (lihat di bawah). Setelah diunduh, pulihkan dari daftar di bagian atas tab seperti cadangan lainnya.

### Tanda tangan cadangan

Mulai 1.2.0, MANIFEST setiap cadangan mencatat SHA-256 dari setiap file dan tanda tangan HMAC yang dibuat dengan kunci milik mesin itu sendiri, `/etc/mpn/backup.key` (hanya dapat dibaca oleh root). Orang yang dapat mengubah penyimpanan tetap tidak dapat menyelipkan cadangan palsu ke server Anda.

:::caution
Cadangan yang dibuat dengan 1.1.x atau lebih lama tidak ditandatangani, sehingga tidak dapat diunduh dari penyimpanan off-site. Salinan di server dipulihkan seperti sebelumnya. Saat pindah ke server baru, salin juga `/etc/mpn/backup.key` jika Anda ingin mengunduh salinan lama di sana.
:::

:::note
Cadangan berisi database sekaligus file, jadi salin hanya ke penyimpanan yang Anda percayai. Kredensial penyimpanan hanya dapat dibaca oleh root.
:::

**Disconnect** menghapus kredensial penyimpanan dari server (untuk Google Drive dengan OAuth client Anda sendiri, ini juga mencabut akses di Google). Salinan yang sudah ada di penyimpanan tetap berada di sana. Ini berlaku untuk semua situs web.

## Database PostgreSQL

Mulai 1.2.7, pencadangan situs juga membuat dump database PostgreSQL dengan `pg_dump` dan memulihkannya dengan `psql`. Mesin database yang tercatat menentukan alat yang digunakan. Pulihkan ke server yang memiliki mesin database yang sesuai; ini tidak mengonversi data PostgreSQL ke MySQL atau sebaliknya.
