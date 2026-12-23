---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/zh/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [本地 DNS](/zh/tools/local-dns/)

## API token

管理员从主菜单打开 **DNS → Cloudflare**。在 Cloudflare 创建用户 API 令牌，授予 Zone Read 和 DNS Edit 权限，仅限需要管理的区域。粘贴令牌并连接，妥善保密。

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

选择并打开区域。添加或编辑 A、AAAA、CNAME、MX、TXT、NS 记录，填写名称、值和 TTL（1 表示自动），MX 还需优先级。仅 A、AAAA、CNAME 支持代理。邮件主机记录使用 DNS only。保存或确认删除前检查内容。刷新重新加载记录，断开连接移除面板连接。
