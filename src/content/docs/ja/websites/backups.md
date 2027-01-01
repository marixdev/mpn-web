---
title: バックアップ
description: 毎晩の自動バックアップと手動バックアップ、保持する世代数、復元の方法、そしてバックアップをサーバーの外にある Google Drive、S3、B2、SFTP など 50 種類のストレージにコピーする方法。
---

## 1.5.0 の対応範囲と制限

- バックアップは WAL に対応した一貫性のある SQLite スナップショットを含み、既存 ID を上書きせず復元。Alpine の DNS Agent は独立した OpenRC サービス。権威 DNS は TCP/UDP 53 が必要。

**Backups** タブでは、ウェブサイトのファイルとデータベースのバックアップを管理します。

## 自動バックアップ

毎晩 3:30 頃に、各ウェブサイトのバックアップが作成されます。バックアップはこのサーバー(`/var/backups/mpn`)に保存されるため、**サーバーを失った場合は保護されません**。下の[オフサイトバックアップ](#off-site-backup)を有効にしてください。

## 保持するバックアップ数

**Backups to keep** カードでは、ウェブサイトの新しいバックアップを何世代保持するかを 1 から 365 の範囲で設定します。変更するまでは 7 です。

- 毎晩のバックアップ、**Back up** で作成したバックアップ、オフサイトストレージへのコピーは、いずれもこの数だけ保持されます。
- 数を減らすと、そのウェブサイトの古いバックアップはただちに削除されます。
- この数はウェブサイトごとに設定します。

SSH の場合: `mpn backup keep -site NAME -n 3 -apply`(`-n` を省略すると現在の数が表示されます)。

## このサーバーに保持する数

ウェブサイトで[オフサイトバックアップ](#off-site-backup)が有効な場合、このカードには **Kept on this server** も表示されます。設定できる値は 0 から上記の数までです。この数を超えるバックアップはサーバーから削除されますが、削除されるのは、各バックアップのストレージ上のコピーが完全に検証された後に限ります。検証できなかったバックアップは残ります。ストレージ側には、引き続き上記の全世代が保持されます。

- 数を保存するとすぐにコピーが開始されるため、古いバックアップは翌晩ではなく数分以内に削除されます。ページは自動では更新されないので、再読み込みしてください。
- 0 にすると、コピーに必要な時間を超えてサーバーに保持されるバックアップはなくなります。コピーに失敗したバックアップはサーバーに残ります。
- すでにコピーが実行中の場合、数は保存され、古いバックアップは次回のコピー後に削除されます。

SSH の場合: `mpn backup local -site NAME -n 2 -apply`(`-n` を省略すると現在の数が表示されます)。オフサイトコピーが有効なウェブサイトでのみ使用できます。

## バックアップ一覧

各行には **Time**、**State**(Complete / Incomplete / Unreadable)、**Content**(Files、DB)、**Size** が表示されます。

## 今すぐバックアップ

WordPress を更新する前など、手動でコピーを作成するには、**Back up now** セクションの **Back up** をクリックします。

## 復元

復元したいコピーの **Restore** をクリックし、ファイル、データベース、またはその両方を選択します。

:::caution
復元すると、サーバー上の該当するファイルとデータベースのテーブルが、バックアップ時のものに置き換えられます。バックアップ後に作成されたファイルとテーブルは残ります。現在の状態が重要な場合は、先に新しいバックアップを作成してください。
:::

## オフサイトバックアップ

毎晩のバックアップが完了するたびに、新しいコピーが選択したストレージに送信されます。これにより、サーバーに障害が発生してもバックアップは失われません。接続はすべてのウェブサイトで共有され、コピーのオン/オフはウェブサイトごとに設定します。

### ストレージプロバイダー

**Choose the storage** の一覧には検索ボックスがあります。次のストレージを選択できます。

| ストレージ | 必要なもの |
|---|---|
| **Google Drive** | Google Cloud Console で取得した Client ID と Client secret。[Google Drive](#google-drive) を参照してください。 |
| **Google Drive (rclone token)** | 自分のコンピューターで `rclone authorize "drive"` を実行して得たトークン。[トークンの取得](#getting-a-token-with-rclone-authorize)を参照してください。 |
| **S3**(Cloudflare R2、AWS、Wasabi、DigitalOcean、Linode、Scaleway、Hetzner、IDrive、BizflyCloud、MinIO、Ceph、その他の S3) | アクセスキー ID、シークレットアクセスキー、バケット。エンドポイントとリージョンはプロバイダーによって異なります。Cloudflare R2 のエンドポイントは `https://<account id>.r2.cloudflarestorage.com` です。 |
| **Backblaze B2** | キー ID とアプリケーションキー(できれば 1 つのバケットに限定したもの)。バケットはあらかじめ作成しておく必要があります。 |
| **SFTP** | ホスト、ポート、ユーザー、パスワードまたはパスフレーズなしの秘密鍵、そして `ssh-ed25519 AAAA…` 形式の**ホストキー**(信頼できるマシンで `ssh-keyscan -t ed25519 <host>` を実行して取得します)。 |
| **WebDAV**(Nextcloud、ownCloud、SharePoint など) | WebDAV のアドレスとアカウント。Nextcloud の場合、アドレスは `https://<host>/remote.php/dav/files/<user>/` です。アプリパスワードを使用してください。 |
| **FTP** | ホスト、ポート、ユーザー、パスワード。TLS(FTPS)はデフォルトで有効です。FTP サーバーが TLS に対応していない場合にのみ無効にしてください。無効にすると、パスワードとデータが暗号化されずにネットワークを流れます。 |

一覧には、rclone が対応するその他のストレージも含まれます。それらの入力項目は rclone 独自のオプションで、英語で表示されます。

- **ブラウザーでサインインするもの**([ストレージへのサインイン](#signing-in-to-a-storage)を参照): Microsoft OneDrive、Dropbox、Box、pCloud、Yandex Disk、Zoho、Jottacloud、Infomaniak kDrive、HiDrive、Huawei Drive、Citrix ShareFile、Put.io、premiumize.me、Google Cloud Storage。
- **キー、アカウント、アドレスを使うもの**: Microsoft Azure Blob Storage、Microsoft Azure Files、Oracle Cloud Object Storage、OpenStack Swift(OVH、Rackspace、Memset、Blomp)、QingStor、Akamai NetStorage、Storj、Sia、Mega、Proton Drive、iCloud Drive、Internxt、Koofr(および Digi Storage)、Mail.ru Cloud、OpenDrive、PikPak、Pixeldrain、Linkbox、1Fichier、Gofile、Uloz.to、FileLu、Filen、Files.com、Enterprise File Fabric、Quatrix、Seafile、SugarSync、Internet Archive、Cloudinary、ImageKit、Drime、dosya.dev、Shade、SMB / CIFS(Windows 共有、NAS)、Hadoop HDFS。

### 接続する

1. **Backups** タブの **Off-site backup** カードにある **Choose the storage** で種類を選び、各項目を入力します。**Folder in the storage** は任意です。指定すると、バックアップが `server1` などの専用フォルダーに保存されます。
2. **Connect and test** をクリックします。パネルは小さなファイルを書き込み、読み戻し、削除します。3 つすべてに成功した場合にのみ、接続が保存されます。失敗した場合は、どの手順で失敗したかが表示され、何も保存されません。
3. ウェブサイトごとに **Enable copying** をクリックします。**Copy now** をクリックすると、バックグラウンドで 1 回コピーを実行することもできます。

バックアップは `mpn-backups/<website>/<time>/` の下に保存されます。ストレージには、ウェブサイトの[保持するバックアップ数](#backups-to-keep)と同じ数のコピーが保持され、それより古いものは削除されます。途中で中断されたコピーは、次回、不足している分から再開されます。

### ストレージへのサインイン

ブラウザーでサインインするストレージ(Google Drive、OneDrive、Dropbox、Box、pCloud、および上の一覧にあるその他)では、ストレージを選択して **Sign in to …** をクリックします。お使いのコンピューターに何かをインストールする必要はありません。

1. パネルに表示されるリンクをクリックし、アクセスを許可します。
2. ストレージにコードが表示されるか、ブラウザーに到達できないページ(`localhost:53682`)が表示されます。これは想定どおりの動作です。コード、またはアドレスバーのアドレス全体をコピーします。
3. パネルに貼り付けて **Connect** をクリックします。パネルは小さなファイルでストレージをテストします。

サインインは、パネルに表示される時刻まで完了でき、キャンセルもできます。**Use your own app** では、自分のクライアント ID とシークレットを使用します。これを使わない場合、サインインには rclone のアプリが使われます。このアプリはすべての rclone ユーザーが共有しており、プロバイダーによって速度が制限されることがあります。

ストレージによってはこの方法がうまくいかない場合があります。その場合は、後述の手順で自分のコンピューター上でトークンを作成し、貼り付けてください。

### rclone authorize でトークンを取得する

ほとんどの場合、上記のサインインで十分です。トークンを使いたい場合や、サインインがうまくいかない場合に、この方法を使用してください。ブラウザーでサインインするストレージ(トークンを使う Google Drive、OneDrive、Dropbox、Box、pCloud など)では、自分のコンピューター上で [rclone](https://rclone.org/downloads/) を使ってトークンを作成する必要があります。サーバーには何もインストールする必要はありません。

以下のコマンドでは `drive`(Google Drive)を使用しています。他のストレージの場合は、その種類を指定してください。

| ストレージ | 種類 |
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

**1. お使いのコンピューター用の rclone をダウンロードして展開します。**

| システム | ダウンロード |
|---|---|
| Windows(64 ビット) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS(Apple Silicon: M1、M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS(Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux(64 ビット) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux(ARM 64 ビット) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. 展開したフォルダーでターミナルを開き、rclone authorize を実行します。**

- **Windows**: `rclone.exe` があるフォルダーを開き、アドレスバーをクリックして `cmd` と入力し、Enter キーを押します。そのフォルダーでコマンドプロンプトが開きます。次を実行します。

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: ターミナルでそのフォルダーに移動します(`cd ` と入力し、フォルダーをウィンドウにドラッグして Enter キーを押します)。初回のみ、ダウンロードの隔離属性を削除してから rclone を実行します。

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: ターミナルで、展開したフォルダーに移動して実行します。

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Homebrew(macOS)やパッケージマネージャーを使って rclone をインストールすることもできます(`brew install rclone`、または `sudo -v ; curl https://rclone.org/install.sh | sudo bash`)。その場合は、どこからでも `rclone authorize "drive"` を実行できます。

**3. ブラウザーでアクセスを許可します。**

rclone がブラウザーを開きます。バックアップを保存したいアカウントでサインインし、**Allow** をクリックします。ブラウザーに `http://127.0.0.1:53682/` のアドレスで *Success!* と表示されます。ブラウザーが開かない場合は、ターミナルに表示される `http://127.0.0.1:53682/auth?state=…` のリンクを、同じコンピューターのブラウザーにコピーしてください。トークンが表示されるまで、ターミナルは閉じないでください。

**4. トークンをコピーします。**

ターミナルには次のように表示されます。

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

`{` から `}` までの JSON をコピーします。矢印の行を含めてコピーしても問題ありません。パネルが取り除きます。

**5. パネルに貼り付けます。**

**Choose the storage** で **Google Drive (rclone token)** を開き、**OAuth Access Token as a JSON blob**(`token` フィールド)に JSON を貼り付けます。他の項目は空のままにして、**Connect and test** をクリックします。

:::note
- **Google Application Client Id** と **Client Secret** を空のままにすると、rclone の共有キーが使われます。動作はしますが、Google はすべての rclone ユーザー全体の速度を制限するため、大きなバックアップは遅くなることがあります。最高速度で使うには、[自分のクライアント ID を作成](https://rclone.org/drive/#making-your-own-client-id)し、`rclone authorize "drive" "<client id>" "<client secret>"` を実行してから、同じ ID とシークレットをパネルにも入力してください。
- `rclone authorize "drive"` で得たトークンは、Drive 全体へのアクセス権を与えます。パネルに自分のファイルだけを見せたい場合は、代わりに[自分の OAuth クライアント](#google-drive)を使用してください。
- トークンはアカウントへの鍵です。誰にも送らないでください。パネルは、root だけが読み取れるファイルに保存します。
:::

### Google Drive

Google Drive には 2 つの接続方法があります。

- **トークンを使う方法**(上記): 最も手早く、Google 側での設定は不要です。
- **自分の OAuth クライアントを使う方法**: パネルは `drive.file` スコープのみを要求するため、パネルが作成したファイルだけが見えます。

自分の OAuth クライアントを使う手順:

1. [Google Cloud Console](https://console.cloud.google.com/) で、プロジェクトを作成します(または既存のものを選びます)。
2. **APIs & Services → Library**: **Google Drive API** を検索し、**Enable** をクリックします。
3. **APIs & Services → OAuth consent screen**(Google Auth Platform): **External** を選び、アプリ名とメールアドレスを入力します。**Audience** で、自分の Google アカウントを **Test user** として追加します(または **Publish app** をクリックします)。
4. **APIs & Services → Credentials → Create credentials → OAuth client ID** で、種類に **TVs and Limited Input devices** を選びます。**Client ID** と **Client secret** をコピーします。
5. パネルで **Google Drive**(「rclone token」付きではないほう)を開き、両方を入力して **Connect Google Drive** をクリックします。
6. 表示されたアドレスを開き、Google にサインインしてコードを入力し、パネルに戻って **I have authorized access** をクリックします。

:::note
アプリが **Testing** の間は、Google によってサインインが 7 日後に終了し、コピーは再接続を促すメッセージとともに停止します。これを避けるには、アプリを公開してください(手順 3)。自分だけが使うアプリであれば、Google による審査は不要です。
:::

### オフサイトストレージからの復元

**View backups in the storage** をクリックしてウェブサイトのコピーを一覧表示し、必要なものの **Download to server** をクリックします。ダウンロードはバックグラウンドで実行されます。パネルはすべてのファイルを検証し、このマシンによって署名されたバックアップのみを受け付けます(下記参照)。ダウンロードが完了したら、タブ上部の一覧から、他のバックアップと同じように復元します。

### バックアップの署名

1.2.0 以降、各バックアップの MANIFEST には、すべてのファイルの SHA-256 と、マシン固有の鍵 `/etc/mpn/backup.key`(root のみ読み取り可能)で作成した HMAC 署名が記録されます。ストレージを書き換えられる人がいても、偽造したバックアップをサーバーに紛れ込ませることはできません。

:::caution
1.1.x 以前で作成したバックアップには署名がないため、オフサイトストレージからダウンロードできません。サーバー上のコピーは、これまでどおり復元できます。新しいサーバーに移行する場合に、古いコピーをそこでダウンロードしたいときは、`/etc/mpn/backup.key` も一緒にコピーしてください。
:::

:::note
バックアップにはデータベースとファイルの両方が含まれるため、信頼できるストレージにのみコピーしてください。ストレージの認証情報は root のみが読み取れます。
:::

**Disconnect** は、ストレージの認証情報をサーバーから削除します(自分の OAuth クライアントを使った Google Drive では、Google 側のアクセス権も取り消されます)。ストレージにすでにあるコピーはそのまま残ります。この操作はすべてのウェブサイトに適用されます。

## PostgreSQL データベース

1.2.7 以降、ウェブサイトのバックアップでは、PostgreSQL データベースも `pg_dump` でダンプされ、`psql` で復元されます。どちらのツールを使うかは、データベースに記録されたエンジンによって決まります。対応するデータベースエンジンがインストールされているサーバーに復元してください。PostgreSQL のデータを MySQL に、またはその逆に変換することはできません。
