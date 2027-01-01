---
title: 备份
description: 每晚备份和立即备份、设置保留份数、恢复，以及把备份复制到 Google Drive、S3、B2、SFTP 和另外 50 多种存储。
---

## 1.5.0 支持范围和限制

- 备份包含 WAL 一致的 SQLite 快照；恢复不覆盖现有 ID。Alpine 的 DNS Agent 独立运行于 OpenRC；权威 DNS 需要 TCP/UDP 53。

**备份**标签页用于管理网站文件和数据库的备份。

## 自动备份

每晚约 03:30，每个网站都会被备份。备份保存在本服务器上（`/var/backups/mpn`），因此**如果服务器丢失，它们无法起到保护作用**。请开启下方的[异地备份](#异地备份)。

## 保留的备份数量

**保留的备份数量**卡片用于设置该网站保留最新的多少份备份，范围 1 到 365。未修改时为 7。

- 每晚备份、用**备份**按钮创建的备份，以及复制到异地存储的副本，都保留这个数量。
- 调小数量会立即删除该网站较早的备份。
- 每个网站有各自的数量。

通过 SSH：`mpn backup keep -site 名称 -n 3 -apply`（不带 `-n` 则显示当前数量）。

## 保留在本服务器

网站开启[异地备份](#异地备份)后，该卡片还有**保留在本服务器**，范围从 0 到上面的数量。超出此数量的备份会从服务器删除，但只有在确认每一份在存储中的副本完整之后才删除；无法确认的备份会保留。存储中仍保留完整数量。

- 保存该数字会立即启动一次复制，旧备份几分钟内就会被删除，不必等到次日夜里。页面不会自动刷新，请重新加载。
- 0 表示备份在服务器上的停留时间不超过一次复制所需的时间。复制失败的备份会留在服务器上。
- 如果已有一次复制在运行，数字仍会保存，旧备份在下一次复制后删除。

通过 SSH：`mpn backup local -site 名称 -n 2 -apply`（不带 `-n` 则显示当前数量）。仅适用于已开启异地复制的网站。

## 备份列表

每一行显示**时间**、**状态**（完整 / 不完整 / 无法读取）、**内容**（文件、数据库）和**大小**。

## 立即备份

在**立即备份**区域点击**备份**，即可创建一份手动副本，例如在更新 WordPress 之前。

## 恢复

在需要的副本上点击**恢复**，然后选择文件、数据库或两者都恢复。

:::caution
恢复时，服务器上与备份同名的文件和数据表会被备份中的版本覆盖。备份之后创建的文件和数据表会被保留。如果当前状态很重要，请先重新创建一份备份。
:::

## 异地备份

每次夜间备份完成后，新副本会复制到您选择的存储中，即使服务器发生故障，备份也能保留。该连接由所有网站共享，每个网站可单独开启或关闭复制。

### 支持的存储

**选择存储**列表带有搜索框，包括：

| 存储 | 需要准备 |
|---|---|
| **Google Drive** | 在 Google Cloud Console 创建的 Client ID 和 Client secret。见 [Google Drive](#google-drive)。 |
| **Google Drive (rclone token)** | 在您电脑上用 `rclone authorize "drive"` 获取的令牌。见[获取令牌](#用-rclone-authorize-获取令牌)。 |
| **S3**（Cloudflare R2、AWS、Wasabi、DigitalOcean、Linode、Scaleway、Hetzner、IDrive、BizflyCloud、MinIO、Ceph、其他 S3） | Access key ID、secret access key、bucket；endpoint 和 region 视服务商而定。Cloudflare R2 的 endpoint 为 `https://<account id>.r2.cloudflarestorage.com`。 |
| **Backblaze B2** | Key ID 和 application key，最好限定到一个 bucket。bucket 必须已存在。 |
| **SFTP** | 主机、端口、用户、密码或无口令的私钥，以及形如 `ssh-ed25519 AAAA…` 的**主机密钥**（在可信的机器上用 `ssh-keyscan -t ed25519 <主机>` 获取）。 |
| **WebDAV**（Nextcloud、ownCloud、SharePoint…） | WebDAV 地址和账户。Nextcloud 的地址为 `https://<主机>/remote.php/dav/files/<用户>/`；请使用应用密码。 |
| **FTP** | 主机、端口、用户、密码。默认使用 TLS（FTPS）；只有 FTP 服务器不支持时才关闭，因为此时密码和数据会以明文在网络中传输。 |

之后是 rclone 支持的其他存储。它们的输入框是 rclone 自己的选项，为英文。

- **通过浏览器登录**（见[登录存储服务](#登录存储服务)）：Microsoft OneDrive、Dropbox、Box、pCloud、Yandex Disk、Zoho、Jottacloud、Infomaniak kDrive、HiDrive、Huawei Drive、Citrix ShareFile、Put.io、premiumize.me、Google Cloud Storage。
- **使用密钥、账户或地址**：Microsoft Azure Blob Storage、Microsoft Azure Files、Oracle Cloud Object Storage、OpenStack Swift（OVH、Rackspace、Memset、Blomp）、QingStor（青云）、Akamai NetStorage、Storj、Sia、Mega、Proton Drive、iCloud Drive、Internxt、Koofr（及 Digi Storage）、Mail.ru Cloud、OpenDrive、PikPak、Pixeldrain、Linkbox、1Fichier、Gofile、Uloz.to、FileLu、Filen、Files.com、Enterprise File Fabric、Quatrix、Seafile、SugarSync、Internet Archive、Cloudinary、ImageKit、Drime、dosya.dev、Shade、SMB / CIFS（Windows 共享、NAS）、Hadoop HDFS。

### 连接

1. 在**备份**标签页的**异地备份**卡片中，于**选择存储**下选择类型并填写各项。**存储中的文件夹**为可选项，用于把备份放进单独的文件夹，例如 `server1`。
2. 点击**连接并测试**。面板会写入一个小文件，读回并删除它；三步都成功后才保存连接。否则面板会指出失败的步骤，不保存任何内容。
3. 对每个网站，点击**开启异地复制**。也可以点击**立即复制**，在后台运行一次复制。

备份保存在 `mpn-backups/<网站>/<时间>/` 下。存储中保留的份数与该网站的[保留的备份数量](#保留的备份数量)相同，较旧的副本会被自动删除。中断的复制会在下次继续完成缺少的部分。

### 登录存储服务

对于通过浏览器登录的存储（Google Drive、OneDrive、Dropbox、Box、pCloud 以及上面列表中的其他存储），选择它并点击**登录 …**。无需在你的电脑上安装任何东西。

1. 点击面板显示的链接并允许访问。
2. 存储服务会显示一个代码，或者浏览器显示一个无法访问的页面（`localhost:53682`）。这是正常的。复制该代码，或复制地址栏中的完整地址。
3. 粘贴到面板中并点击**连接**。面板会用一个小文件测试存储。

登录可在面板显示的时间之前完成，也可以取消。**使用自己的应用**可填入自己的 client ID 和 secret。不使用时，登录会用 rclone 的应用，所有 rclone 用户共用它，服务商可能会限速。

如果某个存储用这种方式不行，请按下文在自己的电脑上生成令牌后粘贴。

### 用 rclone authorize 获取令牌

面板运行在没有浏览器的服务器上。通过浏览器登录的存储（使用令牌的 Google Drive、OneDrive、Dropbox、Box、pCloud…）需要在您自己的电脑上用 [rclone](https://rclone.org/downloads/) 生成令牌。服务器上无需安装任何东西。

下面的命令以 `drive`（Google Drive）为例。其他存储请换成对应的类型：

| 存储 | 类型 |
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

**1. 下载适合您电脑的 rclone 并解压。**

| 系统 | 下载 |
|---|---|
| Windows（64 位） | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS（Apple 芯片：M1、M2…） | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS（Intel） | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux（64 位） | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux（ARM 64 位） | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. 在解压后的文件夹中打开终端，运行 rclone authorize。**

- **Windows**：打开包含 `rclone.exe` 的文件夹，点击地址栏，输入 `cmd` 并回车，即会在该文件夹中打开命令提示符。运行：

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**：在“终端”中进入该文件夹（输入 `cd `，把文件夹拖进窗口，回车）。第一次运行前，先去掉下载文件的隔离标记，然后运行 rclone：

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**：在终端中进入解压后的文件夹：

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  如果有 Homebrew（macOS）或软件包管理器，也可以直接安装 rclone（`brew install rclone`，或 `sudo -v ; curl https://rclone.org/install.sh | sudo bash`），然后在任意位置运行 `rclone authorize "drive"`。

**3. 在浏览器中授权。**

rclone 会打开浏览器。登录用来保存备份的账户并点击 **Allow**（允许）。浏览器随后在 `http://127.0.0.1:53682/` 地址上显示 *Success!*。如果浏览器没有自动打开，请把终端中的 `http://127.0.0.1:53682/auth?state=…` 链接复制到同一台电脑的浏览器中。在终端打印出令牌之前，请保持终端开启。

**4. 复制令牌。**

终端会打印：

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

复制从 `{` 到 `}` 的 JSON。连同两行箭头一起复制也可以，面板会自动去掉它们。

**5. 粘贴到面板。**

在**选择存储**中打开 **Google Drive (rclone token)**，把 JSON 粘贴到 **OAuth Access Token as a JSON blob**（`token` 字段），其他字段留空，然后点击**连接并测试**。

:::note
- **Google Application Client Id** 和 **Client Secret** 留空时，rclone 使用共享密钥。可以使用，但 Google 对所有 rclone 用户的总速度有限制，大的备份可能较慢。如需完整速度，请[创建自己的 client ID](https://rclone.org/drive/#making-your-own-client-id)，运行 `rclone authorize "drive" "<client id>" "<client secret>"`，并在面板中填写相同的 ID 和 secret。
- `rclone authorize "drive"` 生成的令牌可以访问整个 Drive。如果希望面板只看到它自己的文件，请改用[您自己的 OAuth 客户端](#google-drive)。
- 令牌就是账户的钥匙。不要发给任何人；面板把它保存在只有 root 能读取的文件中。
:::

### Google Drive

连接 Google Drive 有两种方式：

- **使用令牌**（见上文）：最快，无需在 Google 做任何设置。
- **使用您自己的 OAuth 客户端**：面板仅请求 `drive.file` 权限范围，只能看到它自己创建的文件。

使用您自己的 OAuth 客户端：

1. 在 [Google Cloud Console](https://console.cloud.google.com/) 中创建一个项目（或选择已有项目）。
2. **APIs & Services → Library**：搜索 **Google Drive API** 并点击 **Enable**。
3. **APIs & Services → OAuth consent screen**（Google Auth Platform）：选择 **External**，填写应用名称和邮箱，然后在 **Audience** 中把您的 Google 账户添加为 **Test user**（或点击 **Publish app**）。
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**，类型选 **TVs and Limited Input devices**。复制 **Client ID** 和 **Client secret**。
5. 在面板中打开 **Google Drive**（不是带 “rclone token” 的那项），填写两者并点击**连接 Google Drive**。
6. 打开显示的地址，登录 Google 并输入代码，然后返回点击**我已完成授权**。

:::note
应用处于 **Testing** 状态时，Google 会在 7 天后结束登录，复制会停止并提示需要重新连接。请发布应用（第 3 步）以避免这种情况；仅供您自己使用的应用无需 Google 审核。
:::

### 从异地存储恢复

点击**查看存储中的备份**列出该网站的副本，然后在需要的副本上点击**下载到服务器**。下载在后台进行。面板会检查每个文件，并且只接受由本机签名的备份（见下文）。下载完成后，像其他备份一样在标签页顶部的列表中恢复它。

### 备份签名

从 1.2.0 起，每份备份的 MANIFEST 会记录每个文件的 SHA-256，以及用本机专属密钥 `/etc/mpn/backup.key`（只有 root 能读取）生成的 HMAC 签名。即使有人能修改存储中的内容，也无法把伪造的备份放到您的服务器上。

:::caution
用 1.1.x 或更早版本制作的备份没有签名，无法从异地存储下载。保存在服务器上的副本仍可照常恢复。迁移到新服务器时，如果想在新服务器上下载旧副本，请同时复制 `/etc/mpn/backup.key`。
:::

:::note
备份同时包含数据库和文件，因此请只复制到您信任的存储。存储的凭据只有 root 能读取。
:::

**断开连接**会从服务器删除存储凭据（使用您自己 OAuth 客户端的 Google Drive 还会在 Google 端撤销访问权限）。已在存储中的副本会保留。此操作对所有网站生效。

## PostgreSQL 数据库

从 1.2.7 起，网站备份也支持 PostgreSQL 数据库，使用 `pg_dump` 导出、`psql` 恢复。工具由数据库记录中的引擎决定。恢复目标服务器需要安装相应数据库引擎；这不会将 PostgreSQL 数据转换为 MySQL，反之亦然。
