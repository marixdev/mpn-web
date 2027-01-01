---
title: 本地 DNS
description: 使用 BIND9 管理权威 DNS 区域并连接辅助 VPS。
---

## 1.5.0 支持范围和限制

- 备份包含 WAL 一致的 SQLite 快照；恢复不覆盖现有 ID。Alpine 的 DNS Agent 独立运行于 OpenRC；权威 DNS 需要 TCP/UDP 53。

本地 DNS 从 Mini Panel **1.4.0** 开始提供，默认关闭。以管理员身份打开 **DNS → Local DNS**，即可在 VPS 上使用 BIND9 提供权威 DNS 服务。仍由 Cloudflare 托管的区域请使用 **DNS → Cloudflare**。 [Cloudflare DNS](/zh/tools/cloudflare-dns/).

## 配置主服务器

**系统要求（v1.4.1 及更高版本）：** 主 DNS 服务器支持 Debian 和 Ubuntu（APT），以及 AlmaLinux、Rocky Linux、CentOS Stream 和 RHEL（DNF）。Mini Panel 安装系统原生的 BIND9 软件包，并在 RPM 系统上配置服务的 SELinux 标签。v1.4.0 中 RPM 系统仅支持辅助 DNS Agent；作为主服务器使用前请先更新。

![本地 DNS](../../../../assets/screenshots/zh/local-dns.webp)

1. 点击**启动本地 DNS**。必要时 Mini Panel 会在受支持的 APT 和 DNF 系统上安装 BIND9。如果其他服务已占用 53 端口，请先迁移该服务再启用本地 DNS。
2. 选择**创建区域 → 主区域**，输入域名和名称服务器，然后打开**管理**添加记录。根域名使用 `@`，子域名可使用 `www` 等名称。
3. 在服务器及 VPS 提供商的防火墙中同时放行入站 UDP 和 TCP 53 端口。

## 在另一台 VPS 上安装 DNS Agent

![本地 DNS — DNS Agent](../../../../assets/screenshots/zh/local-dns-agents.webp)

1. 在主服务器打开 **DNS → Local DNS → 辅助服务器**。输入辅助 VPS 的 IP、root SSH 账户和密码，然后点击**Install and connect** (安装并连接)。
2. 将显示的 SSH 指纹与从辅助 VPS 控制台独立获取的指纹进行核对。仅在一致时确认，并保持页面打开以查看安装进度。
3. 主服务器必须能够访问辅助 VPS 的 TCP 22 端口，root SSH 账户必须允许密码登录。如果主服务器的 SSH 出站 IP 不适用于区域传送，请展开**主服务器 IP** 并输入辅助服务器可以访问的地址。
4. Agent 启动后，打开主区域并进入**名称服务器与区域传送**。设置辅助名称服务器，选择已保存的辅助 IP，保存并点击**检查同步**。SOA 序列号一致表示两台服务器正在提供相同版本的区域。

辅助 VPS 只需要独立的 DNS Agent，无需 Mini Panel 网页界面。Agent 支持 Debian、Ubuntu 以及使用 DNF 的 Enterprise Linux。**创建区域 → 辅助区域**是配置当前运行 Mini Panel 的主机接收其他服务器的区域；若要在另一台 VPS 上安装 Agent，请使用**辅助服务器**。

如果使用 SSH 密钥或禁用了 root 密码登录，请展开**Manual setup** (手动设置)。从 [1.4.1 版本](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1)下载 Agent，根据已签名的清单核验校验和，并按照[手动注册指南](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent)操作。

## 委派域名

在注册商处更改委派之前，先通过 UDP 和 TCP 直接测试两台名称服务器。如果名称服务器位于所委派的域名内，请在注册商处创建 glue 记录。在 Mini Panel 中保存的记录会更新本地 DNS，而公共 DNS 仍使用已委派的名称服务器。
