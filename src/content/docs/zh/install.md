---
title: 安装
description: 用一条命令在您的 VPS 上安装 Mini Panel。
---

:::note
Alpine 3.25：若没有 curl，请运行 `apk add curl`。网站默认通过 IPv4 和 IPv6 公开（80/443）；请在服务商防火墙中放行这些端口。面板固定使用 2610 端口。升级前请备份；回滚二进制文件不等于恢复全部数据。Alpine 支持通过更新页面或 `mpn uninstall` 卸载 Mini Panel，可先备份网站。卸载前请单独导出邮件和 DNS 数据。
:::

## 1.5.0 支持范围和限制

- 最低 RAM 256 MiB，建议 512 MiB。256 MiB 配置提供静态站、反向代理、PHP 和 SQLite CLI；隐藏数据库管理、重型服务及后台应用。128 MiB 不在正式支持范围。
- Alpine Linux 3.25（amd64/arm64）使用 OpenRC 和原生 musl 软件包。面板 HTTPS 固定 2610；网站默认公开（80/443），SSH/SFTP 独立。Alpine 不提供 MySQL；完整配置可用 MariaDB、PostgreSQL 和 Valkey（Redis 协议）。
- 修复 systemd 内存检测：面板进程的内存限制不再导致功能被错误隐藏。
- 所有系统系列统一 Nginx 1.30.9。Debian/Ubuntu、EL 和完整内存配置的 Alpine amd64/arm64（标称 512 MiB 及以上）提供 PageSpeed；三个系统系列均支持 ModSecurity 和 OWASP CRS；Alpine 完整内存配置下启用时自动安装，关闭时不加载模块。保持 SELinux enforcing。

## 系统要求

- 运行 Debian 12/13、Ubuntu 22.04/24.04/26.04，或 AlmaLinux、Rocky Linux、CentOS Stream 9/10 的 VPS，x86_64 或 arm64（aarch64）架构。 Alpine Linux 3.25 (OpenRC, amd64/arm64).
- 至少 256 MiB 内存。
- Root 权限（或 `sudo`）。
- 公网 IP 地址；域名可选，之后可以再添加。

## 安装

以 root 身份 SSH 登录 VPS，然后运行：

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

安装程序将执行以下操作：

1. 检查操作系统和架构，如果不受支持则停止。
2. 从[最新 GitHub 发布版](https://github.com/marixdev/mini-panel/releases/latest)下载 `mpn` 程序，并进行校验。只有用发布密钥验证了 `SHA256SUMS` 的 minisign 签名后才信任它（使用 `openssl`，不会额外下载任何内容），然后程序的 SHA-256 必须与之一致。签名缺失或错误，或不一致，安装程序都会停止，不安装任何内容。
3. 所有系统系列统一 Nginx 1.30.9。Debian/Ubuntu、EL 和完整内存配置的 Alpine amd64/arm64（标称 512 MiB 及以上）提供 PageSpeed；三个系统系列均支持 ModSecurity 和 OWASP CRS；Alpine 完整内存配置下启用时自动安装，关闭时不加载模块。保持 SELinux enforcing。
4. 将面板安装为两个服务：`mpn-web`（非特权，监听只有 Nginx 能打开的 Unix 套接字）和 `mpn-root`（特权辅助程序）。同时生成自签名 TLS 证书，使面板从一开始就通过 HTTPS 提供服务。
5. 输出说明和**设置链接**，格式为 `https://<your-ip>:2610/setup?t=…`。该链接带有用于创建管理员账户的一次性密钥。

安装耗时几分钟，具体取决于网络速度。

安装程序验证 SHA256SUMS 的 minisign 签名和程序校验和。PHP、Node.js 和数据库均为可选。 PHP 5.6、7.0–7.4、8.0–8.5 和 Node.js 18/20/22/24/26；旧版本仅用于兼容。网站概述 → PHP 扩展支持按网站切换；兼容时预备 ionCube，启用前默认不加载。内置或不可用模块不能切换。

<span id="installation-statistics"></span>

## 安装统计

**全新安装成功后**，`install.sh` 会通过 HTTPS 向 `https://mpanel.biz/api/installations` 发送一次报告，用于在首页显示 Mini Panel 的安装次数。发送前安装程序会显示提示。更新、重新运行或安装失败不计入。

- **发送内容：**单向标识符、标识来源（`hardware`、`machine` 或 `random`）、面板版本及识别到的 VPS 平台（或 `unknown`）。
- **不发送：**设置链接、登录凭据、主机名、域名、网站文件、数据库内容、原始硬件 UUID 或 `/etc/machine-id`。
- **只计一次：**标识保存在 `/var/lib/mpn/install-statistics/`（仅 root 可访问），即使 IP 改变，同一台服务器也只计一次。
- **隐私：**不存储或记录原始 IP，仅为限流保留带密钥的哈希值，48 小时后删除。
- **不影响安装：**请求最多等待三秒，失败时安装仍会完成。没有定期遥测或后台服务。

该数字是已记录安装的估算值，不代表独立用户数或唯一服务器数：重装或克隆系统可能改变或复制标识。

### 选项

| 变量 | 含义 |
|---|---|
| `MPN_VERSION` | 安装指定版本，例如 `1.0.0`。默认为最新版本。 |
| `MPN_PANEL_PORT` | 面板的 HTTPS 端口。默认为 `2610`。 Alpine: 2610. |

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

安装程序不会安装无法验证的程序。如需自行验证签名，请从发布版下载 `SHA256SUMS` 和 `SHA256SUMS.minisig`，然后用发布密钥运行 [minisign](https://jedisct1.github.io/minisign/)：

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

有效签名的 trusted comment 形如 `mpn <版本>`。该密钥与 `mpn update` 使用的相同。

## AlmaLinux、Rocky Linux 与 CentOS Stream

在这些系统上，Mini Panel 与 Debian、Ubuntu 有以下不同：

- Nginx 1.30.9 来自 nginx.org 软件源，并用 `dnf versionlock` 锁定版本，`dnf upgrade` 不会更换它。
- PHP 7.4 及以上来自 Remi 软件源（需要 EPEL，安装程序会自动启用）。PHP 7.0 至 7.3 和 ModSecurity 模块由本项目自行构建，并校验 SHA-256。
- MariaDB 来自 rpm.mariadb.org，MySQL 来自 repo.mysql.com。版本 10 只有 MySQL 8.4，因为 repo.mysql.com 没有为它发布 MySQL 8.0。
- **SELinux 保持开启。** 面板会为网站目录、日志、PHP-FPM 套接字和面板端口设置标签，无需关闭 SELinux。
- **firewalld 会被关闭。** 面板在[防火墙](/zh/firewall/)页面用 nftables 管理防火墙。
- 版本 10 上的 PHP 7.0 至 7.3 没有 `intl` 扩展。

## 安装之后

1. 打开安装程序输出的设置链接，创建管理员账户。参见[首次运行设置](/zh/setup/)。
2. 前往[服务](/zh/services/)页面，按需安装 PHP、Node.js 和数据库。
3. [添加网站](/zh/websites/add/)，将其域名解析到服务器 IP，然后开启 [SSL](/zh/websites/ssl/)。

如果您的 VPS 服务商提供了自己的防火墙，请开放 TCP 端口 80、443 和面板端口（默认为 2610）。

:::caution
安装程序**不会**创建管理员账户。设置页面只能通过带密钥的链接打开，即使别人知道面板地址也无法创建账户。请妥善保管该链接并立即创建账户。如果链接丢失，请通过 SSH 登录并运行 `mpn web setup-link`。
:::

## 更新

从 1.2.0 起可以在面板中更新：点击主菜单中的**更新**，然后点击**检查更新**，然后点击**更新**。在终端中运行：

```bash
mpn update -apply
```

面板只安装签名与程序内置密钥相符的发布版本，下载途中被篡改的文件会被拒绝。正在运行的程序保存为 `/usr/local/bin/mpn.prev`，更新后面板若无响应会自动换回。更新期间面板会重启，约一分钟后刷新页面。

运行 1.1.x 或更早版本的服务器还没有这个命令：请再运行一次安装命令。安装程序会下载最新版本、替换 `mpn` 和 `mpn-cloud` 程序，并运行 `mpn panel migrate` 更新配置。网站、数据库和管理员账户都会保留。

## 卸载 Mini Panel

从 1.2.7 起，在**更新**页面选择**卸载**，选择模式并输入服务器主机名确认：

- **先备份：**先将所有网站及备份签名密钥保存到 `/root/mpn-backups-<time>`，再卸载面板及其管理的组件。任何备份失败都会在删除前停止卸载。
- **全部删除：**卸载面板及其管理的组件，不创建上述备份。

这是整个服务器范围的卸载，不是删除单个网站或服务。请提前将重要备份复制到 VPS 之外。卸载过程中面板将无法访问。

通过 SSH 仅查看计划，不做更改：

```sh
sudo mpn uninstall -mode backup
```

核查计划后，添加 `-confirm YOUR_HOSTNAME -apply` 执行，并将 `YOUR_HOSTNAME` 替换为服务器的实际主机名。`all` 模式会跳过备份步骤。
