---
title: 安装
description: 用一条命令在您的 VPS 上安装 Mini Panel。
---

## 系统要求

- 运行 Debian 12/13、Ubuntu 22.04/24.04/26.04，或 AlmaLinux、Rocky Linux、CentOS Stream 9/10 的 VPS，x86_64 或 arm64（aarch64）架构。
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
2. 从[最新 GitHub 发布版](https://github.com/marixdev/mini-panel/releases/latest)下载 `mpn` 程序，并进行校验。只有用发布密钥验证了 `SHA256SUMS` 的 minisign 签名后才信任它（使用 `openssl`，不会额外下载任何内容），然后程序的 SHA-256 必须与之一致。签名缺失或错误，或不一致，安装程序都会停止，不安装任何内容。
3. 安装带有 pagespeed 模块的 Nginx 1.30.7（来自 nginx.org 的固定版本）。ModSecurity 模块是为该 Nginx 版本专门编译的，只有在您于 [安全](/zh/security/) 标签页中开启Web 应用防火墙时才会安装，因为它会占用更多内存。
4. 将面板安装为两个服务：`mpn-web`（非特权，监听只有 Nginx 能打开的 Unix 套接字）和 `mpn-root`（特权辅助程序）。同时生成自签名 TLS 证书，使面板从一开始就通过 HTTPS 提供服务。
5. 输出说明和**设置链接**，格式为 `https://<your-ip>:2610/setup?t=…`。该链接带有用于创建管理员账户的一次性密钥。

安装耗时几分钟，具体取决于网络速度。

安装程序**不会**安装 PHP、Node.js 或数据库。登录后，请在[服务](/zh/services/)页面选择网站所需的组件：PHP 7.0 至 8.5、Node.js 18 至 24、MariaDB 或 MySQL、phpMyAdmin。

<span id="installation-statistics"></span>

## 安装统计

当**全新安装完成并输出账户设置链接后**，`install.sh` 会自动通过 HTTPS 向 `https://mpanel.biz/api/installations` 发送一次小型报告，没有开关选项。下载安装脚本、在此步骤前失败、更新现有面板或在已有安装上重新运行脚本，不会产生新的首次安装报告。发送前，安装程序会显示提示。

报告仅包含 Mini Panel 专用的单向标识符、标识来源类别（`hardware`、`machine` 或 `random`）、安装的面板版本及从本地提示识别的提供商标签（或 `unknown`）。不会发送设置链接或密钥、登录凭据、主机名、托管域名、网站文件或数据库内容，也不会发送原始硬件 UUID 或 `/etc/machine-id`。接收服务器另记录收到报告的时间。

去重时优先使用有效的虚拟机 UUID；不可用时从 `/etc/machine-id` 派生应用专用标识；最后才使用随机标识。所选标识保存在 `/var/lib/mpn/install-statistics/`，仅 root 可访问。同一标识只计数一次，即使 IP 改变。相同 IP 下的不同标识仍可计数，以兼容共享或重新分配的地址。

**该数字是已记录安装的估算值，不是准确的独立用户数或唯一服务器数。** UUID 是否在重装系统后保留取决于 VPS 提供商。重装或克隆系统可能改变或复制标识，安装程序无法可靠判断 VPS 是否更换所有者。报告本身不能证明真实安装，也无法完全防止人为操纵。统计从此功能部署时开始，不补算历史安装。

API 会看到连接的 IP。为限制滥用，服务器临时保存使用服务器密钥计算的地址 HMAC（IPv6 按 /64 分组），不保存原始 IP；该值仍属于可用于关联的派生标识。限流记录在 48 小时后过期，由服务定期清理。统计端点不写入访问日志或请求内容；Cloudflare 等基础设施服务商可能另行处理连接信息。目前每个来源网络每小时最多接受 60 个新标识，全系统每个 UTC 日最多 3,000 个。失败或超过限制的报告不计入总数。

网络请求最多等待三秒。API 不可用或拒绝报告不影响安装成功，设置链接仍然有效。没有定期遥测、后台服务或自动重试。不会为此计数器在用户 VPS 上安装数据库。项目服务器的 API 使用独立 MySQL 数据库存储记录。首页显示已记录总数，可缓存最多五分钟；无法获取时隐藏。


### VPS 提供商统计

同一次报告还包含规范化的平台/提供商标签，例如 `hetzner` 或 `digitalocean`。检测仅读取现有的本地 cloud-init 和 DMI 提示，不请求元数据服务、不查询 IP、不安装 cloud-init，也不发送原始提示。QEMU、KVM、Hyper-V、OpenStack 和 NoCloud 等通用名称不被视为提供商；没有受支持的明确提示时记录为 `unknown`。

这是尽力而为的平台识别，不是对收费公司的验证：转售商可能使用其他公司的基础设施。缺少提供商字段的旧报告记为 `unknown`，不会为其编造名称。提供商排名仅使用已记录的报告，并保留未知类别。历史访问量和测试数据不会作为真实安装或提供商记录写入统计。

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

安装程序不会安装无法验证的程序。如需自行验证签名，请从发布版下载 `SHA256SUMS` 和 `SHA256SUMS.minisig`，然后用发布密钥运行 [minisign](https://jedisct1.github.io/minisign/)：

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

有效签名的 trusted comment 形如 `mpn <版本>`。该密钥与 `mpn update` 使用的相同。

## AlmaLinux、Rocky Linux 与 CentOS Stream

在这些系统上，Mini Panel 与 Debian、Ubuntu 有以下不同：

- Nginx 1.30.7 来自 nginx.org 软件源，并用 `dnf versionlock` 锁定版本，`dnf upgrade` 不会更换它。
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
