---
title: 网站概览
description: 网站列表以及 Mini Panel 支持的网站类型。
---

## 1.5.0 支持范围和限制

- 最低 RAM 256 MiB，建议 512 MiB。256 MiB 配置提供静态站、反向代理、PHP 和 SQLite CLI；隐藏数据库管理、重型服务及后台应用。128 MiB 不在正式支持范围。
- Alpine Linux 3.25（amd64/arm64）使用 OpenRC 和原生 musl 软件包。面板 HTTPS 固定 2610；网站公开访问（80/443）需选择开启，SSH/SFTP 独立。Alpine 不提供 MySQL 和 PageSpeed；完整配置可用 MariaDB、PostgreSQL 和 Valkey（Redis 协议）。
- PHP 5.6、7.0–7.4、8.0–8.5 和 Node.js 18/20/22/24/26；旧版本仅用于兼容。网站概述 → PHP 扩展支持按网站切换；兼容时预备 ionCube，启用前默认不加载。内置或不可用模块不能切换。

**网站**页面是面板的主页面，列出服务器上当前运行的所有网站。

![网站列表页面，显示一个正在运行的 PHP 网站 demo-com](../../../../assets/screenshots/zh/websites.png)

## 每个网站显示的信息

- **名称**：网站的系统名称，同时用作 SSH/SFTP 账户名和主目录名。
- **类型**：PHP、Node.js、Python、Go / Linux 二进制程序、静态或反向代理。
- **域名**：主域名；其他域名会折叠为"+N 个其他域名"。
- **详情**：运行时版本（PHP 8.4、Node 22 等）或上游地址（反向代理）。
- **SSL**：是否已安装 TLS 证书。

## 网站类型

| 类型 | 用途 | 默认网站根目录 |
|---|---|---|
| **PHP** | WordPress、Laravel、自定义 PHP 代码 | `htdocs`（使用 PHP 框架时为 `public`） |
| **Node.js** | 长期运行的 Node 应用（Express、Next.js 等） | 创建时选择的目录 |
| **Python** | Flask、Django、FastAPI，运行在各自的虚拟环境中 | 创建时选择的目录 |
| **Go / Linux 二进制程序** | 将编译好的 Go 或其他 Linux HTTP 应用作为网站服务运行。 | 创建时选择的目录 |
| **静态** | 纯 HTML/CSS/JS，无服务端处理 | `htdocs` |
| **反向代理** | 将请求转发到另一个地址（运行在其他主机或端口上的应用） | 不适用 |

打开网站详情页后，每种类型会有不同的设置标签页。请参阅[添加网站](/zh/websites/add/)和[概览标签页](/zh/websites/overview-tab/)。

## 在此页面可执行的操作

- [添加新网站](/zh/websites/add/)
- 点击网站名称打开其详情页，包含以下标签页：概览、数据库、备份等。SSH/SFTP 设置位于概览标签页。
- **应用**：重新加载网站的 Nginx 配置（在手动编辑后，或运行中的配置似乎与已保存的设置不同步时使用）。
- **移除网站**：从服务器删除网站（执行前会有确认步骤）。

## 使用 PM2 管理已有的 Node.js 进程

打开 Node.js 网站的 **PM2** 标签页。输入 PM2 可执行文件的绝对路径。如使用自定义目录，请填写网站 Linux 用户的 `PM2_HOME`。点击 **List processes** 可查看工作目录位于网站内的进程，并可逐个启动、停止或重启。

接管现有应用时，保留 Nginx 上游配置。如果应用已由 systemd 启动，请安排切换时间，确保只有一个进程管理器负责启动应用。

## 从 CI 部署静态网站

在 Debian 或 Ubuntu 上，打开静态网站的 **Deployment** 标签页。网站需要有效的公共 HTTPS 证书和面板生成的 Nginx 配置。启用部署后，将显示的 URL 和仅显示一次的令牌配置为 `DEPLOY_URL` 和 `DEPLOY_TOKEN`。请将令牌保存为 CI 密钥。

构建完成后，将输出目录的内容压缩为 ZIP，确保 `index.html` 位于压缩包根目录。压缩包不得超过 64 MiB，解压后不得超过 256 MiB。

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

在同一标签页可回滚至上一构建或轮换令牌。

## 网站工具

- 在 Cloudflare DNS 页面连接 API 令牌。令牌需在要管理的区域中拥有 Zone Read 和 DNS Edit 权限。
- Website Speed Test 从面板服务器测量 HTTP 响应。选择域名和设备。CheckHost 提供更多测量地点。配置 Google API 密钥后，PageSpeed Insights 提供 Lighthouse 评分。报告可导出为 CSV 或 HTML。
