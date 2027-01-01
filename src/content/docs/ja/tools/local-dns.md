---
title: ローカル DNS
description: BIND9 で権威 DNS ゾーンを管理し、セカンダリ VPS を登録します。
---

## 1.5.0 の対応範囲と制限

- バックアップは WAL に対応した一貫性のある SQLite スナップショットを含み、既存 ID を上書きせず復元。Alpine の DNS Agent は独立した OpenRC サービス。権威 DNS は TCP/UDP 53 が必要。

ローカル DNS は Mini Panel **1.4.0** 以降で利用でき、初期状態では無効です。管理者として **DNS → Local DNS** を開くと、VPS 上の BIND9 で権威 DNS を提供できます。Cloudflare で引き続きホストするゾーンは **DNS → Cloudflare** を使用します。 [Cloudflare DNS](/ja/tools/cloudflare-dns/).

## プライマリサーバーの設定

**システム要件（v1.4.1 以降）：** プライマリ DNS サーバーは Debian と Ubuntu（APT）に加え、AlmaLinux、Rocky Linux、CentOS Stream、RHEL（DNF）に対応します。Mini Panel は標準の BIND9 パッケージをインストールし、RPM 系 OS では SELinux ラベルを設定します。v1.4.0 では RPM 系 OS はセカンダリ DNS Agent のみ対応しているため、プライマリとして使用する前に更新してください。

![ローカル DNS](../../../../assets/screenshots/ja/local-dns.webp)

1. **ローカル DNS を開始** を選択します。必要に応じて Mini Panel が対応する APT または DNF 系 OS に BIND9 をインストールします。別のサービスがポート 53 を使用している場合は、有効化する前に移動してください。
2. **ゾーンを作成 → プライマリゾーン** を選択し、ドメインとネームサーバーを入力して **管理** を開き、レコードを追加します。ドメイン自体には `@`、サブドメインには `www` などを使います。
3. サーバーと VPS プロバイダーの両方のファイアウォールで UDP および TCP の受信ポート 53 を許可します。

## 別の VPS に DNS Agent をインストール

![ローカル DNS — DNS Agent](../../../../assets/screenshots/ja/local-dns-agents.webp)

1. プライマリで **DNS → Local DNS → セカンダリサーバー** を開きます。セカンダリ VPS の IP、root の SSH アカウントとパスワードを入力し、**Install and connect** (インストールして接続) を選択します。
2. 表示された SSH フィンガープリントをセカンダリ VPS のコンソールから独立して取得したものと照合します。一致する場合のみ承認し、作業の進捗を確認するためページを開いたままにします。
3. プライマリからセカンダリ VPS の TCP ポート 22 に接続できる必要があります。root の SSH アカウントはパスワード認証を許可する必要があります。プライマリの SSH 送信元 IP がゾーン転送に適さない場合は **プライマリサーバーの IP** を開き、セカンダリから到達可能なアドレスを指定します。
4. エージェントが起動したら、プライマリゾーンを開き **ネームサーバーとゾーン転送** でセカンダリのネームサーバーを指定し、保存済みの IP を選択します。保存して **同期を確認** を選択します。SOA シリアルが一致すれば同じゾーンのバージョンを提供しています。

セカンダリ VPS には独立した DNS Agent のみが必要で、Mini Panel の Web インターフェースは不要です。Debian、Ubuntu、および DNF を使用する Enterprise Linux に対応します。**ゾーンを作成 → セカンダリゾーン** は Mini Panel を実行中のサーバーでゾーンを受信するための設定です。別の VPS には **セカンダリサーバー** を使用します。

SSH 鍵を使用する場合や root のパスワードログインが無効な場合は **Manual setup** (手動設定) を開きます。[1.4.1 リリース](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1)からエージェントを取得し、署名付きマニフェストのチェックサムを検証して、[手動登録ガイド](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent)に従います。

## ドメインを委任する

レジストラで委任を変更する前に、両方のネームサーバーを UDP と TCP で直接確認します。ネームサーバーが委任対象ドメイン内にある場合は、レジストラでグルーレコードを作成します。Mini Panel で保存したレコードはローカル DNS を更新しますが、公開 DNS は委任済みのネームサーバーを使用します。
