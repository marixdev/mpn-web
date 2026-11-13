---
title: 安装
description: 用一条命令在您的 VPS 上安装 Mini Panel。
---

## 系统要求

- 运行 Debian 12/13 或 Ubuntu 22.04/24.04/26.04 的 VPS，x86_64 或 arm64（aarch64）架构。
- 至少 1 GB 内存。
- Root 权限（或 `sudo`）。
- 公网 IP 地址；域名可选，之后可以再添加。

## 安装

以 root 身份 SSH 登录 VPS，然后运行：

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

安装程序将执行以下操作：

1. 检查操作系统和架构，如果不受支持则停止。
2. 从[最新 GitHub 发布版](https://github.com/marixdev/mini-panel/releases/latest)下载 `mpn` 程序，并将其 SHA-256 与 `SHA256SUMS` 文件比对。如果不一致，则停止安装，不做任何更改。
3. 安装带有 pagespeed 模块的 Nginx 1.28.3（来自 nginx.org 的固定版本）。ModSecurity 模块是为该 Nginx 版本专门编译的，只有在您于 [安全](/zh/security/) 标签页中开启Web 应用防火墙时才会安装，因为它会占用更多内存。
4. 将面板安装为两个服务：`mpn-web`（非特权）和 `mpn-root`（特权辅助程序）。同时生成自签名 TLS 证书，使面板从一开始就通过 HTTPS 提供服务。
5. 输出说明，以及打开面板的地址，格式为 `https://<your-ip>:2610/setup`。

安装耗时几分钟，具体取决于网络速度。

安装程序**不会**安装 PHP、Node.js 或数据库。登录后，请在[服务](/zh/services/)页面选择网站所需的组件：PHP 7.0 至 8.5、Node.js 18 至 24、MariaDB 或 MySQL、phpMyAdmin。

### 选项

| 变量 | 含义 |
|---|---|
| `MPN_VERSION` | 安装指定版本，例如 `1.0.0`。默认为最新版本。 |
| `MPN_PANEL_PORT` | 面板的 HTTPS 端口。默认为 `2610`。 |

示例：

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

如需在运行前先阅读安装脚本：

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

## 安装之后

1. 打开 `https://<your-ip>:2610/setup`，创建管理员账户。参见[首次运行设置](/zh/setup/)。
2. 前往[服务](/zh/services/)页面，按需安装 PHP、Node.js 和数据库。
3. [添加网站](/zh/websites/add/)，将其域名解析到服务器 IP，然后开启 [SSL](/zh/websites/ssl/)。

如果您的 VPS 服务商提供了自己的防火墙，请开放 TCP 端口 80、443 和面板端口（默认为 2610）。

:::caution
安装程序**不会**创建管理员账户。在账户创建之前，任何先于您打开面板地址的人都可以创建账户。安装程序完成后，请**立即**打开面板并创建您的账户。
:::

## 更新

再次运行安装命令即可。它会下载最新版本并替换 `mpn` 程序；网站、数据库和管理员账户都会保留。
