---
title: Mga Backup
description: Gabi-gabing at manual na mga backup, ilang kopya ang itinatago, pag-restore, at pagkopya ng mga backup palabas ng server papunta sa Google Drive, S3, B2, SFTP at 50 pang storage provider.
---

## Suporta at limitasyon ng 1.5.0

- May consistent WAL-aware SQLite snapshot ang backup; hindi ino-overwrite ang umiiral na ID sa restore. Sa Alpine, hiwalay na OpenRC service ang DNS Agent; kailangan ng TCP at UDP 53 ang authoritative DNS.

Pinamamahalaan ng tab na **Mga Backup** ang mga backup ng mga file at database ng isang website.

## Mga awtomatikong backup

Tuwing gabi, bandang 03:30, binabackup ang bawat website. Nasa server na ito ang mga backup (`/var/backups/mpn`), kaya **hindi ka nito pinoprotektahan kapag nawala ang server**. I-on ang [off-site backup](#off-site-backup) sa ibaba.

## Ilang backup ang itatago

Itinatakda ng card na **Ilang backup ang itatago** kung ilan sa pinakabagong mga backup ng website ang itatago, mula 1 hanggang 365. 7 ito hangga't hindi mo binabago.

- Ang gabi-gabing backup, ang backup na ginawa gamit ang **Back up**, at ang kopya sa off-site na storage ay pawang tumatago ng ganoong dami.
- Kapag mas maliit na numero ang itinakda, agad na buburahin ang mga mas lumang backup ng website.
- May sariling numero ang bawat website.

Sa SSH: `mpn backup keep -site NAME -n 3 -apply` (kung walang `-n`, ipapakita ang kasalukuyang numero).

## Itinatago sa server na ito

Kapag naka-on ang [off-site backup](#off-site-backup) para sa isang website, may **Itinatago sa server na ito** din ang card, mula 0 hanggang sa numerong nasa itaas. Buburahin sa server ang mga backup na lampas dito, pero pagkatapos lamang masuri nang buo ang kopya ng bawat isa sa storage; mananatili ang backup na hindi masuri. Itinatago pa rin ng storage ang buong bilang.

- Sa pag-save ng numero, agad na magsisimula ang isang kopya, kaya mabubura ang mga mas lumang backup sa loob ng ilang minuto at hindi na hihintaying sumunod na gabi. Hindi kusang nagre-refresh ang pahina: i-reload ito.
- Kapag 0, walang itatago sa server nang mas matagal kaysa sa tagal ng pagkopya. Mananatili sa server ang backup na pumalya ang kopya.
- Kung may kasalukuyan nang tumatakbong kopya, mase-save ang numero at mabubura ang mga mas lumang backup pagkatapos ng susunod na kopya.

Sa SSH: `mpn backup local -site NAME -n 2 -apply` (kung walang `-n`, ipapakita ang kasalukuyang numero). Gumagana lamang ito sa website na naka-on ang off-site na pagkopya.

## Listahan ng mga backup

Ipinapakita ng bawat hilera ang **Oras**, **Katayuan** (Kumpleto / Hindi kumpleto / Hindi mabasa), **Nilalaman** (Files, DB) at **Laki**.

## Mag-backup ngayon

I-click ang **Back up** sa seksyong **Mag-backup ngayon** para gumawa ng manual na kopya, halimbawa bago mag-update ng WordPress.

## Pag-restore

I-click ang **Restore** sa kopyang gusto mo, saka piliin ang mga file, ang database, o pareho.

:::caution
Pinapalitan ng pag-restore ang mga tumutugmang file at database table sa server ng mga bersyong nasa backup. Mananatili ang mga file at table na ginawa pagkatapos ng backup. Kung mahalaga ang kasalukuyang estado, gumawa muna ng bagong backup.
:::

## Off-site backup

Pagkatapos ng bawat gabi-gabing backup, ipinapadala ang bagong kopya sa storage na pipiliin mo, para mabuhay ang mga backup kahit masira ang server. Iisa ang koneksyon para sa lahat ng website; hiwalay na ino-on o ino-off ng bawat website ang pagkopya.

### Mga storage provider

May search box ang listahang **Piliin ang storage**. Nag-aalok ito ng:

| Storage | Ano ang kailangan mo |
|---|---|
| **Google Drive** | Isang Client ID at Client secret mula sa Google Cloud Console. Tingnan ang [Google Drive](#google-drive). |
| **Google Drive (rclone token)** | Isang token mula sa `rclone authorize "drive"` sa iyong computer. Tingnan ang [Pagkuha ng token](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, iba pang S3) | Access key ID, secret access key, bucket; nakadepende sa provider ang endpoint at region. Para sa Cloudflare R2, ang endpoint ay `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID at application key, mas mainam kung limitado sa isang bucket. Dapat umiiral na ang bucket. |
| **SFTP** | Host, port, user, isang password o private key na walang passphrase, at ang **host key** bilang `ssh-ed25519 AAAA…` (kunin ito gamit ang `ssh-keyscan -t ed25519 <host>` sa isang pinagkakatiwalaang makina). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | Ang WebDAV address at isang account. Para sa Nextcloud, ang address ay `https://<host>/remote.php/dav/files/<user>/`; gumamit ng app password. |
| **FTP** | Host, port, user, password. Naka-on bilang default ang TLS (FTPS); i-off lamang ito kapag wala nito ang FTP server, dahil dadaan nang walang encryption sa network ang password at data. |

Kasunod nito sa listahan ang iba pang storage na sinusuportahan ng rclone. Ang mga field ng mga ito ay ang sariling mga opsyon ng rclone, sa Ingles.

- **Mag-sign in sa pamamagitan ng browser** (tingnan ang [Pag-sign in sa isang storage](#signing-in-to-a-storage)): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Mga key, account o address**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (at Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (Windows share, NAS), Hadoop HDFS.

### Pagkonekta

1. Sa tab na **Mga Backup**, sa card na **Off-site backup**, sa ilalim ng **Piliin ang storage**, pumili ng uri at punan ang mga field. Opsyonal ang **Folder sa storage**; inilalagay nito ang mga backup sa sarili nilang folder, gaya ng `server1`.
2. I-click ang **Connect and test**. Nagsusulat ang panel ng maliit na file, binabasa ito pabalik at binubura; sine-save lamang ang koneksyon kapag gumana ang tatlo. Kung hindi, sasabihin nito kung aling hakbang ang pumalya at walang ise-save.
3. Para sa bawat website, i-click ang **Enable copying**. Maaari mo ring i-click ang **Copy now** para magpatakbo ng isang kopya sa background.

Iniimbak ang mga backup sa `mpn-backups/<website>/<time>/`. Itinatago ng storage ang kasing-daming kopya ng [Ilang backup ang itatago](#backups-to-keep) ng website at inaalis ang mga mas luma. Ang kopyang naputol ay itutuloy sa susunod gamit ang kulang pa.

### Pag-sign in sa isang storage

Para sa storage na nagsa-sign in sa pamamagitan ng browser (Google Drive, OneDrive, Dropbox, Box, pCloud at iba pa sa listahan sa itaas), piliin ito at i-click ang **Sign in to …**. Walang kailangang i-install sa iyong computer.

1. I-click ang link na ipinapakita ng panel at payagan ang access.
2. Pagkatapos ay magpapakita ang storage ng code, o magpapakita ang browser ng pahinang hindi maabot (`localhost:53682`). Inaasahan ito. Kopyahin ang code, o ang buong address mula sa address bar.
3. I-paste ito sa panel at i-click ang **Connect**. Susubukan ng panel ang storage gamit ang maliit na file.

Maaaring tapusin ang pag-sign in hanggang sa oras na ipinapakita ng panel, at maaari itong kanselahin. Ang **Use your own app** ay tumatanggap ng sarili mong client ID at secret. Kung hindi ito gagamitin, gagamitin ng pag-sign in ang app ng rclone, na pinagsasaluhan ng bawat gumagamit ng rclone at maaaring pabagalin ng provider.

Kung hindi ito gumana para sa isang storage, gumawa ng token sa sarili mong computer ayon sa paliwanag sa ibaba at i-paste ito.

### Pagkuha ng token gamit ang rclone authorize

Sapat na ang pag-sign in sa itaas para sa karamihan. Gumamit ng token kung iyon ang mas gusto mo, o kung hindi gumagana ang pag-sign in. Ang storage na nagsa-sign in sa pamamagitan ng browser (Google Drive na may token, OneDrive, Dropbox, Box, pCloud…) ay nangangailangan ng token na ginawa sa sarili mong computer gamit ang [rclone](https://rclone.org/downloads/). Walang kailangang i-install sa server.

Ginagamit ng mga command sa ibaba ang `drive` (Google Drive). Para sa ibang storage, ilagay ang uri nito:

| Storage | Uri |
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

**1. I-download ang rclone para sa iyong computer at i-unzip ito.**

| Sistema | Download |
|---|---|
| Windows (64-bit) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64-bit) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64-bit) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Magbukas ng terminal sa na-unzip na folder at patakbuhin ang rclone authorize.**

- **Windows**: buksan ang folder na naglalaman ng `rclone.exe`, i-click ang address bar, i-type ang `cmd` at pindutin ang Enter. Magbubukas ang Command Prompt sa folder na iyon. Patakbuhin ang:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: sa Terminal, pumunta sa folder (i-type ang `cd `, i-drag ang folder sa window, pindutin ang Enter). Sa unang pagkakataon, alisin ang download quarantine, saka patakbuhin ang rclone:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: sa isang terminal, sa na-unzip na folder:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Gamit ang Homebrew (macOS) o isang package manager, maaari mo na lang i-install ang rclone (`brew install rclone`, o `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) at patakbuhin ang `rclone authorize "drive"` kahit saan.

**3. Payagan ang access sa browser.**

Bubuksan ng rclone ang iyong browser. Mag-sign in sa account na dapat magtago ng mga backup at i-click ang **Allow**. Pagkatapos ay magpapakita ang browser ng *Success!* sa isang `http://127.0.0.1:53682/` na address. Kung hindi bumukas ang browser, kopyahin ang link na `http://127.0.0.1:53682/auth?state=…` mula sa terminal papunta sa isang browser sa parehong computer. Panatilihing bukas ang terminal hanggang mailimbag nito ang token.

**4. Kopyahin ang token.**

Ini-print ng terminal ang:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Kopyahin ang JSON mula `{` hanggang `}`. Gumagana rin ang pagkopya kasama ang mga linyang may arrow: aalisin ito ng panel.

**5. I-paste ito sa panel.**

Sa **Piliin ang storage**, buksan ang **Google Drive (rclone token)**, i-paste ang JSON sa **OAuth Access Token as a JSON blob** (ang field na `token`), iwanang walang laman ang iba pang field at i-click ang **Connect and test**.

:::note
- Kapag iniwang walang laman ang **Google Application Client Id** at **Client Secret**, gagamitin ang shared key ng rclone. Gumagana ito, pero nililimitahan ng Google kung gaano kabilis makakakilos ang lahat ng gumagamit ng rclone nang magkakasama, kaya maaaring bumagal ang malalaking backup. Para sa buong bilis, [gumawa ng sarili mong client ID](https://rclone.org/drive/#making-your-own-client-id) at patakbuhin ang `rclone authorize "drive" "<client id>" "<client secret>"`, saka ilagay ang parehong ID at secret sa panel.
- Ang token mula sa `rclone authorize "drive"` ay nagbibigay ng access sa buong Drive. Kung dapat makita ng panel ang sarili nitong mga file lamang, gamitin na lang ang [sarili mong OAuth client](#google-drive).
- Ang token ang susi sa account. Huwag itong ipadala kaninuman; itinatago ito ng panel sa isang file na root lamang ang makakabasa.
:::

### Google Drive

May dalawang paraan para ikonekta ang Google Drive:

- **Gamit ang token** (sa itaas): pinakamabilis, walang kailangang i-set up sa Google.
- **Gamit ang sarili mong OAuth client**: ang `drive.file` scope lamang ang hinihingi ng panel, kaya ang mga file lamang na nililikha nito ang nakikita nito.

Para sa sarili mong OAuth client:

1. Sa [Google Cloud Console](https://console.cloud.google.com/), gumawa ng project (o pumili ng mayroon na).
2. **APIs & Services → Library**: hanapin ang **Google Drive API** at i-click ang **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): piliin ang **External**, punan ang pangalan ng app at ang iyong email, at sa ilalim ng **Audience** idagdag ang iyong Google account bilang **Test user** (o i-click ang **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, uri na **TVs and Limited Input devices**. Kopyahin ang **Client ID** at **Client secret**.
5. Sa panel, buksan ang **Google Drive** (hindi ang may "rclone token"), ilagay ang dalawa at i-click ang **Connect Google Drive**.
6. Buksan ang ipinapakitang address, mag-sign in sa Google at ilagay ang code, saka bumalik at i-click ang **I have authorized access**.

:::note
Habang nasa **Testing** ang app, tinatapos ng Google ang pag-sign in pagkalipas ng 7 araw at humihinto ang kopya na may mensaheng kumonekta muli. I-publish ang app (hakbang 3) para maiwasan ito; hindi kailangang i-verify ng Google ang app na ikaw lamang ang gumagamit.
:::

### Pag-restore mula sa off-site na storage

I-click ang **View backups in the storage** para ilista ang mga kopya ng website, saka ang **Download to server** sa kopyang kailangan mo. Tumatakbo sa background ang pag-download. Sinusuri ng panel ang bawat file at tumatanggap lamang ito ng backup na pinirmahan ng makinang ito (tingnan sa ibaba). Kapag na-download na, i-restore ito mula sa listahan sa itaas ng tab gaya ng ibang backup.

### Mga lagda ng backup

Mula 1.2.0, itinatala ng MANIFEST ng bawat backup ang SHA-256 ng bawat file at isang HMAC signature na ginawa gamit ang sariling key ng makina, `/etc/mpn/backup.key` (root lamang ang makakabasa). Ang sinumang makakapagbago ng storage ay hindi pa rin makakapagpasok ng pekeng backup sa iyong server.

:::caution
Ang mga backup na ginawa gamit ang 1.1.x o mas luma ay hindi pinirmahan, kaya hindi ma-download ang mga ito mula sa off-site na storage. Nare-restore pa rin gaya ng dati ang mga kopya sa server. Kapag lilipat sa bagong server, kopyahin din ang `/etc/mpn/backup.key` kung gusto mong ma-download doon ang mga lumang kopya.
:::

:::note
Naglalaman ang mga backup ng parehong database at mga file, kaya kopyahin lamang ang mga ito sa storage na pinagkakatiwalaan mo. Root lamang ang makakabasa ng mga credential ng storage.
:::

Binubura ng **Disconnect** ang mga credential ng storage mula sa server (para sa Google Drive na may sarili mong OAuth client, binabawi rin nito ang access sa Google). Mananatili sa storage ang mga kopyang nandoon na. Nalalapat ito sa lahat ng website.

## Mga PostgreSQL database

Mula 1.2.7, dina-dump din ng mga backup ng site ang mga PostgreSQL database gamit ang `pg_dump` at nire-restore ang mga ito gamit ang `psql`. Ang naitalang engine ng database ang tumutukoy kung aling tool ang gagamitin. Mag-restore sa server na may naka-install na katugmang database engine; hindi nito kino-convert ang data ng PostgreSQL sa MySQL o kabaligtaran.
