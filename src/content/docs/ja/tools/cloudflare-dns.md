---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/ja/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [ローカル DNS](/ja/tools/local-dns/)

## API token

管理者として **DNS → Cloudflare** を開き、Cloudflare で Zone Read と DNS Edit 権限を持つユーザー API トークンを作成します。対象ゾーンだけに制限し、パネルに貼り付けて接続します。トークンは秘密にしてください。

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

ゾーンを選択して開き、A、AAAA、CNAME、MX、TXT、NS の名前、値、TTL（1 は自動）を設定します。MX は優先度も必要です。プロキシは A、AAAA、CNAME のみ対応し、メールホストは DNS only にします。保存や削除の確認前に内容を確認します。更新で再取得、切断で接続を解除します。
