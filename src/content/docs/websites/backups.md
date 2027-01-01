---
title: Backups
description: Nightly and manual backups, how many copies are kept, restoring, and copying backups off the server to Google Drive, S3, B2, SFTP and 50 other storage providers.
---

## 1.5.0 support and limits

- Backups include consistent WAL-aware SQLite snapshots; restore is verified and does not replace an existing SQLite ID. On Alpine, the DNS Agent is a separate OpenRC service; authoritative DNS requires TCP and UDP 53.

The **Backups** tab manages backups of a website's files and databases.

## Automatic backups

Every night at about 03:30 each website is backed up. The backups live on this server (`/var/backups/mpn`), so they **do not protect you if the server is lost**. Turn on [off-site backup](#off-site-backup) below.

## Backups to keep

The **Backups to keep** card sets how many of the newest backups of the website are kept, from 1 to 365. It is 7 until you change it.

- The nightly backup, a backup made with **Back up**, and the copy to off-site storage all keep that many.
- A smaller number deletes the older backups of the website at once.
- Each website has its own number.

Over SSH: `mpn backup keep -site NAME -n 3 -apply` (without `-n`, it shows the current number).

## Kept on this server

When [off-site backup](#off-site-backup) is on for a website, the card also has **Kept on this server**, from 0 up to the number above. Backups beyond it are deleted from the server, but only after the copy of each one in the storage is checked in full; a backup that cannot be checked stays. The storage still keeps the full number.

- Saving the number starts a copy at once, so the older backups go within a few minutes and not at the next night. The page does not refresh by itself: reload it.
- 0 keeps none on the server for longer than a copy takes. A backup whose copy failed stays on the server.
- If a copy is already running, the number is saved and the older backups go after the next copy.

Over SSH: `mpn backup local -site NAME -n 2 -apply` (without `-n`, it shows the current number). It works only for a website with off-site copying on.

## Backup list

Each row shows **Time**, **State** (Complete / Incomplete / Unreadable), **Content** (Files, DB) and **Size**.

## Backup now

Click **Back up** in the **Back up now** section to create a manual copy, for example before updating WordPress.

## Restoring

Click **Restore** on the copy you want, then choose files, database or both.

:::caution
Restoring replaces matching files and database tables on the server with the backed-up versions. Files and tables created after the backup remain. If the current state matters, take a fresh backup first.
:::

## Off-site backup

After each nightly backup, the new copy is sent to the storage you choose, so backups survive a server failure. The connection is shared by all websites; each website turns copying on or off separately.

### Storage providers

The **Choose the storage** list has a search box. It offers:

| Storage | What you need |
|---|---|
| **Google Drive** | A Client ID and Client secret from Google Cloud Console. See [Google Drive](#google-drive). |
| **Google Drive (rclone token)** | A token from `rclone authorize "drive"` on your computer. See [Getting a token](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, other S3) | Access key ID, secret access key, bucket; endpoint and region depend on the provider. For Cloudflare R2 the endpoint is `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID and application key, ideally limited to one bucket. The bucket must exist. |
| **SFTP** | Host, port, user, a password or a private key without a passphrase, and the **host key** as `ssh-ed25519 AAAA…` (get it with `ssh-keyscan -t ed25519 <host>` on a trusted machine). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | The WebDAV address and an account. For Nextcloud the address is `https://<host>/remote.php/dav/files/<user>/`; use an app password. |
| **FTP** | Host, port, user, password. TLS (FTPS) is on by default; turn it off only when the FTP server lacks it, because the password and data then cross the network unencrypted. |

The list then has the other storage rclone supports. Their fields are rclone's own options, in English.

- **Sign in through a browser** (see [Signing in to a storage](#signing-in-to-a-storage)): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Keys, account or address**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (and Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (Windows share, NAS), Hadoop HDFS.

### Connecting

1. In the **Backups** tab, on the **Off-site backup** card, under **Choose the storage**, pick a type and fill in the fields. **Folder in the storage** is optional; it puts the backups in a folder of their own, such as `server1`.
2. Click **Connect and test**. The panel writes a small file, reads it back and deletes it; the connection is saved only when all three work. Otherwise it tells you which step failed and saves nothing.
3. For each website, click **Enable copying**. You can also click **Copy now** to run one copy in the background.

Backups are stored under `mpn-backups/<website>/<time>/`. The storage keeps as many copies as the website's [Backups to keep](#backups-to-keep) and removes older ones. A copy that is cut off continues with what is missing next time.

### Signing in to a storage

For storage that signs in through a browser (Google Drive, OneDrive, Dropbox, Box, pCloud and the others in the list above), choose it and click **Sign in to …**. Nothing has to be installed on your computer.

1. Click the link the panel shows and allow access.
2. The storage then shows a code, or the browser shows a page that cannot be reached (`localhost:53682`). That is expected. Copy the code, or the whole address from the address bar.
3. Paste it into the panel and click **Connect**. The panel tests the storage with a small file.

A sign-in can be finished until the time the panel shows, and can be cancelled. **Use your own app** takes your own client ID and secret. Without it the sign-in uses the app of rclone, which every rclone user shares and which the provider may slow down.

If this does not work for a storage, make a token on your own computer as described below and paste it.

### Getting a token with rclone authorize

The sign-in above is enough for most people. Use a token when you prefer it, or when the sign-in does not work. Storage that signs in through a browser (Google Drive with a token, OneDrive, Dropbox, Box, pCloud…) needs a token made on your own computer with [rclone](https://rclone.org/downloads/). Nothing has to be installed on the server.

The commands below use `drive` (Google Drive). For other storage, put its type instead:

| Storage | Type |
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

**1. Download rclone for your computer and unzip it.**

| System | Download |
|---|---|
| Windows (64-bit) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64-bit) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64-bit) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Open a terminal in the unzipped folder and run rclone authorize.**

- **Windows**: open the folder that holds `rclone.exe`, click the address bar, type `cmd` and press Enter. A Command Prompt opens in that folder. Run:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: in Terminal, go to the folder (type `cd `, drag the folder into the window, press Enter). The first time, remove the download quarantine, then run rclone:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: in a terminal, in the unzipped folder:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  With Homebrew (macOS) or a package manager you can install rclone instead (`brew install rclone`, or `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) and run `rclone authorize "drive"` anywhere.

**3. Allow access in the browser.**

rclone opens your browser. Sign in to the account that should hold the backups and click **Allow**. The browser then shows *Success!* on a `http://127.0.0.1:53682/` address. If the browser does not open, copy the `http://127.0.0.1:53682/auth?state=…` link from the terminal into a browser on the same computer. Keep the terminal open until it prints the token.

**4. Copy the token.**

The terminal prints:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Copy the JSON from `{` to `}`. Copying the arrow lines with it also works: the panel removes them.

**5. Paste it in the panel.**

In **Choose the storage**, open **Google Drive (rclone token)**, paste the JSON in **OAuth Access Token as a JSON blob** (the `token` field), leave the other fields empty and click **Connect and test**.

:::note
- Leaving **Google Application Client Id** and **Client Secret** empty uses rclone's shared key. It works, but Google limits how fast all rclone users together may go, so large backups can be slow. For full speed, [make your own client ID](https://rclone.org/drive/#making-your-own-client-id) and run `rclone authorize "drive" "<client id>" "<client secret>"`, then put the same ID and secret in the panel.
- A token from `rclone authorize "drive"` gives access to the whole Drive. If the panel should see only its own files, use [your own OAuth client](#google-drive) instead.
- The token is the key to the account. Do not send it to anyone; the panel keeps it in a file only root can read.
:::

### Google Drive

There are two ways to connect Google Drive:

- **With a token** (above): quickest, nothing to set up at Google.
- **With your own OAuth client**: the panel asks only for the `drive.file` scope, so it sees only the files it creates.

For your own OAuth client:

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project (or pick one).
2. **APIs & Services → Library**: search for **Google Drive API** and click **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): choose **External**, fill in the app name and your email, and under **Audience** add your Google account as a **Test user** (or click **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, type **TVs and Limited Input devices**. Copy the **Client ID** and **Client secret**.
5. In the panel, open **Google Drive** (not the one with "rclone token"), enter both and click **Connect Google Drive**.
6. Open the address shown, sign in to Google and enter the code, then return and click **I have authorized access**.

:::note
While the app is in **Testing**, Google ends the sign-in after 7 days and the copy stops with a message to connect again. Publish the app (step 3) to avoid that; Google does not need to verify an app that only you use.
:::

### Restoring from off-site storage

Click **View backups in the storage** to list the website's copies, then **Download to server** on the one you need. The download runs in the background. The panel checks every file and accepts only a backup signed by this machine (see below). Once it is downloaded, restore it from the list at the top of the tab like any other backup.

### Backup signatures

From 1.2.0, each backup's MANIFEST records the SHA-256 of every file and an HMAC signature made with the machine's own key, `/etc/mpn/backup.key` (readable by root only). Someone who can change the storage still cannot slip a forged backup onto your server.

:::caution
Backups made with 1.1.x or older are not signed, so they cannot be downloaded from off-site storage. Copies on the server restore as before. When moving to a new server, copy `/etc/mpn/backup.key` over as well if you want to download the old copies there.
:::

:::note
Backups contain both the database and the files, so copy them only to storage you trust. The storage credentials can be read only by root.
:::

**Disconnect** deletes the storage credentials from the server (for Google Drive with your own OAuth client it also revokes access at Google). Copies already in the storage stay there. This applies to all websites.

## PostgreSQL databases

From 1.2.7, site backups also dump PostgreSQL databases with `pg_dump` and restore them with `psql`. The database's recorded engine determines which tool is used. Restore to a server with the corresponding database engine installed; this does not convert PostgreSQL data to MySQL or vice versa.
