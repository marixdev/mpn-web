---
title: インストール
description: "Debian、Ubuntu、AlmaLinux、Rocky Linux の VPS に Mini Panel をワンコマンドでインストールし、その場でアップデートします。"
---

:::note
Alpine 3.25：curl がなければ `apk add curl` を実行します。サイトは既定で IPv4 と IPv6（80/443）に公開されます。プロバイダーのファイアウォールでこれらのポートを許可してください。パネルは 2610 固定です。更新前にバックアップしてください。バイナリの巻き戻しはデータ全体の復元ではありません。Alpine では更新ページまたは `mpn uninstall` から Mini Panel をアンインストールでき、事前にサイトをバックアップするオプションがあります。メールと DNS は別途エクスポートしてください。
:::

## 1.5.0 の対応範囲と制限

- RAM 最小 256 MiB、512 MiB 推奨。256 MiB では静的サイト、リバースプロキシ、PHP、SQLite CLI を利用でき、DB 管理や重いサービス、バックグラウンドアプリは非表示。128 MiB は正式サポート外。
- Alpine Linux 3.25（amd64/arm64）は OpenRC と musl ネイティブパッケージを使用。パネル HTTPS は 2610 固定、Web 公開（80/443）は既定で有効、SSH/SFTP は別設定。Alpine では MySQL は非対応。完全プロファイルで MariaDB、PostgreSQL、Valkey（Redis プロトコル）を利用可能。
- systemd の RAM 検出を修正し、個別プロセスの制限で機能が誤って非表示になる問題を解消。
- 全 OS 系統で Nginx 1.30.9。PageSpeed は Debian/Ubuntu、EL、および完全メモリプロファイル（公称 512 MiB 以上）の Alpine amd64/arm64、ModSecurity と OWASP CRS は全3系統で利用でき、Alpine の完全メモリプロファイルで有効化時に自動インストール。SELinux enforcing を維持。

## 要件

- Debian 12/13、Ubuntu 22.04/24.04/26.04、または AlmaLinux、Rocky Linux、CentOS Stream 9/10 を実行している VPS。アーキテクチャは x86_64 または arm64 (aarch64)。 Alpine Linux 3.25 (OpenRC, amd64/arm64).
- 256 MiB 以上の RAM。
- root アクセス (または `sudo`)。
- パブリック IP アドレス。ドメイン名は任意で、後から追加できます。

## インストール

root として VPS に SSH 接続し、次を実行します。

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

インストーラーは次の処理を行います。

1. オペレーティングシステムとアーキテクチャを確認し、サポート対象外であれば停止します。
2. [最新の GitHub リリース](https://github.com/marixdev/mini-panel/releases/latest)から `mpn` プログラムをダウンロードして検証します。`SHA256SUMS` は、リリースキーで minisign 署名が検証された場合にのみ信頼されます (`openssl` を使用し、追加のものはダウンロードしません)。そのうえで、プログラムが SHA-256 と一致する必要があります。署名がない、または誤っている場合や不一致の場合、インストーラーは停止し、何もインストールしません。
3. 全 OS 系統で Nginx 1.30.9。PageSpeed は Debian/Ubuntu、EL、および完全メモリプロファイル（公称 512 MiB 以上）の Alpine amd64/arm64、ModSecurity と OWASP CRS は全3系統で利用でき、Alpine の完全メモリプロファイルで有効化時に自動インストール。SELinux enforcing を維持。
4. パネルを 2 つのサービスとしてインストールします。`mpn-web` (非特権で、Nginx のみが開ける Unix ソケットでのみ待ち受け) と `mpn-root` (特権ヘルパー) です。自己署名 TLS 証明書を使用するため、パネルは最初から HTTPS で提供されます。
5. 手順と **セットアップリンク** を表示します。形式は `https://<your-ip>:2610/setup?t=…` です。このリンクには、管理者アカウントを作成するための一度限りのキーが含まれています。

インストールには、ネットワーク速度に応じて数分かかります。

インストーラーは SHA256SUMS の minisign 署名とチェックサムを検証します。PHP、Node.js、DB は任意です。 PHP 5.6、7.0–7.4、8.0–8.5、Node.js 18/20/22/24/26。旧版は互換性用。サイト概要 → PHP 拡張でサイト別に切替。互換性がある ionCube は準備され、有効化するまで無効。組み込み・未対応モジュールは切替不可。

<span id="installation-statistics"></span>

## インストール統計

**新規インストールが成功した後**、`install.sh` は `https://mpanel.biz/api/installations` に HTTPS レポートを 1 回送信します。これは、Mini Panel がインストールされた回数をランディングページに表示するためです。インストーラーは送信前に通知を表示します。アップデート、再実行、失敗したインストールはカウントされません。

- **送信されるもの:** 一方向の識別子、その由来 (`hardware`、`machine`、`random`)、パネルのバージョン、検出された VPS プラットフォーム (または `unknown`)。
- **送信されないもの:** セットアップリンク、認証情報、ホスト名、ドメイン、ウェブサイトのファイル、データベースの内容、生のハードウェア UUID、`/etc/machine-id`。
- **一度だけカウント:** 識別子は `/var/lib/mpn/install-statistics/` (root のみ) に保存されるため、IP が変わってもサーバーは一度しかカウントされません。
- **プライバシー:** 生の IP は保存もログ記録もされません。キー付きハッシュがレート制限のために保持され、48 時間後に削除されます。
- **インストールへの影響なし:** リクエストの待機時間は最大 3 秒です。失敗してもインストールは完了します。定期的なテレメトリやバックグラウンドサービスはありません。

合計は記録されたインストール数の推定値であり、ユニークユーザー数やサーバー数ではありません。OS の再インストールやクローンにより、識別子が変わったり重複したりすることがあります。

### オプション

| 変数 | 意味 |
|---|---|
| `MPN_VERSION` | `1.0.0` など、固定のリリースをインストールします。デフォルトは最新リリースです。 |
| `MPN_PANEL_PORT` | パネルの HTTPS ポート。デフォルトは `2610` です。 Alpine: 2610. |

例:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

実行前にインストーラーの内容を確認するには:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

インストーラーは、検証できないプログラムをインストールしません。署名を自分で確認するには、リリースから `SHA256SUMS` と `SHA256SUMS.minisig` をダウンロードし、リリースキーを指定して [minisign](https://jedisct1.github.io/minisign/) を実行します。

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

正しい署名の trusted comment は `mpn <version>` となります。このキーは `mpn update` が使用するものと同じです。

## AlmaLinux、Rocky Linux、CentOS Stream

これらのシステムでは、Mini Panel は Debian や Ubuntu といくつか異なる動作をします。

- Nginx 1.30.9 は nginx.org リポジトリから取得され、`dnf versionlock` でロックされるため、`dnf upgrade` では変更されません。
- PHP 7.4 以降は Remi リポジトリから取得されます (EPEL が必要で、インストーラーが有効にします)。PHP 7.0〜7.3 と ModSecurity モジュールはプロジェクトによってビルドされ、SHA-256 で検証されます。
- MariaDB は rpm.mariadb.org から、MySQL は repo.mysql.com から取得されます。バージョン 10 では、repo.mysql.com が MySQL 8.0 を提供していないため、MySQL 8.4 のみとなります。
- **SELinux は有効のままです。** パネルはウェブサイトのフォルダ、ログ、PHP-FPM ソケット、自身のポートにラベルを付けるため、SELinux を無効にする必要はありません。
- **firewalld はオフになります。** パネルは [Firewall](/firewall/) ページで nftables を使ってファイアウォールを管理します。
- バージョン 10 の PHP 7.0〜7.3 には `intl` 拡張がありません。

## インストール後

1. インストーラーが表示したセットアップリンクを開き、管理者アカウントを作成します。[初回セットアップ](/setup/)を参照してください。
2. [Services](/services/) ページで、必要に応じて PHP、Node.js、データベースをインストールします。
3. [ウェブサイトを追加](/websites/add/)し、そのドメインをサーバーの IP に向けてから、[SSL](/websites/ssl/) を有効にします。

VPS プロバイダーが独自のファイアウォールを提供している場合は、TCP ポート 80 と 443、およびパネルのポート (デフォルトは 2610) を開放してください。

:::caution
インストーラーは管理者アカウントを作成**しません**。セットアップページは、キーを含むリンクからのみ開くため、パネルのアドレスを知っているだけの人がアカウントを作成することはできません。リンクは他人に教えず、すぐにアカウントを作成してください。リンクを紛失した場合は、SSH でサインインし、`mpn web setup-link` を実行してください。
:::

## アップデート

1.2.0 以降は、パネル内でアップデートできます。メインメニューの **Update** をクリックし、**Check for updates**、続いて **Update** をクリックします。ターミナルからは、次を実行します。

```bash
mpn update -apply
```

パネルは、署名がプログラムに組み込まれたキーと一致する場合にのみリリースをインストールするため、途中で改ざんされたファイルは拒否されます。実行中のプログラムは `/usr/local/bin/mpn.prev` として保持され、アップデート後にパネルが応答しない場合は元に戻されます。アップデート中、パネルは再起動します。約 1 分後にページを再読み込みしてください。

1.1.x 以前のサーバーには、このコマンドはまだありません。インストールコマンドをもう一度実行してください。インストーラーは最新リリースをダウンロードし、`mpn` と `mpn-cloud` プログラムを置き換え、`mpn panel migrate` を実行して設定を最新の状態にします。ウェブサイト、データベース、管理者アカウントは保持されます。

## アンインストール

1.2.7 以降は、**Update** ページを開き、**Uninstall** を選択します。モードを選び、確認のためにサーバーのホスト名を入力します。

- **Backup first:** パネルと管理対象コンポーネントを削除する前に、すべてのウェブサイトを、バックアップ署名キーとともに `/root/mpn-backups-<time>` にバックアップします。バックアップに失敗した場合、削除前にアンインストールが停止します。
- **Delete everything:** これらのバックアップを作成せずに、パネルと管理対象コンポーネントを削除します。

これはサーバー全体の削除であり、単一のウェブサイトやサービスの削除ではありません。事前に重要なバックアップを VPS の外にコピーしてください。削除中、パネルは利用できなくなります。

何も変更せずに、SSH で計画を確認するには:

```sh
sudo mpn uninstall -mode backup
```

計画を確認した後にのみ、`-confirm YOUR_HOSTNAME -apply` を追加して実行します。`YOUR_HOSTNAME` はサーバーの実際のホスト名に置き換えてください。`all` モードはバックアップ手順をスキップします。
