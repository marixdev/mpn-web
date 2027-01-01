---
title: 服务
description: 启动、停止、重载和安装 Mini Panel 管理的组件。
---

## 1.5.0 支持范围和限制

- 最低 RAM 256 MiB，建议 512 MiB。256 MiB 配置提供静态站、反向代理、PHP 和 SQLite CLI；隐藏数据库管理、重型服务及后台应用。128 MiB 不在正式支持范围。
- Alpine Linux 3.25（amd64/arm64）使用 OpenRC 和原生 musl 软件包。面板 HTTPS 固定 2610；网站默认公开（80/443），SSH/SFTP 独立。Alpine 不提供 MySQL；完整配置可用 MariaDB、PostgreSQL 和 Valkey（Redis 协议）。
- 所有系统系列统一 Nginx 1.30.9。Debian/Ubuntu、EL 和完整内存配置的 Alpine amd64/arm64（标称 512 MiB 及以上）提供 PageSpeed；ModSecurity 可选。保持 SELinux enforcing。
- PHP 5.6、7.0–7.4、8.0–8.5 和 Node.js 18/20/22/24/26；旧版本仅用于兼容。网站概述 → PHP 扩展支持按网站切换；兼容时预备 ionCube，启用前默认不加载。内置或不可用模块不能切换。
- SQLite 可选，无守护进程。在服务中安装；完整配置下，网站 → 数据库可创建、删除和管理 Web 根目录之外的私有文件。编辑行/表，导入/导出 JSON、CSV 及字面值 SQL INSERT（每次导入 100 行 / 64 KiB，分页导出）。不执行任意 SQL 或还原完整 dump；完整恢复请使用签名备份。

![服务页面](../../../../assets/screenshots/zh/services.png)

**服务**页面列出了 Mini Panel 在服务器上管理的内容。已安装的组件可以直接在此启动、停止或重载。未安装的组件只需点击一个按钮即可安装。

## 服务分类

- **后台服务**：Web 服务器、安全和邮件服务器程序。邮件套件和 fail2ban 需在各自的页面中安装。
- **数据库服务器**：MariaDB 或 MySQL 二选一，可另外安装 PostgreSQL 共存。请在安装前选择版本。
- **PHP 版本**：网站需要时可以再安装。某个版本只有在网站使用时才会运行，因此刚安装的版本显示为已停止。
- **Node.js 版本**：安装在 `/opt/node` 目录中。Node 网站在创建时或在其设置中选择版本。
- **工具**：phpMyAdmin，可通过每个网站的[数据库](/zh/websites/databases/)标签页中的按钮打开。从 1.2.0 起，安装 MariaDB 或 MySQL 时会同时安装 phpMyAdmin。

## 状态和操作

状态包括：**未安装**、**已安装**、**运行中**、**已停止**、**失败**。

- **重新加载**：重新读取配置，不会断开现有连接。
- **重启**：先停止，再重新启动。
- **停止**：停止后，使用该服务的网站将无法正常工作，直到重新启动。面板会要求确认。
- **安装**：可能需要几分钟，请勿关闭页面。
- **卸载**：见下文。

面板、SSH 和防火墙不在此列表中，因为停止它们会切断您的访问。

## PostgreSQL 与缓存（1.2.7）

可从 PGDG 仓库安装 PostgreSQL 17 或 18，与 MariaDB 或 MySQL 共存。Adminer 随 PostgreSQL 安装，phpMyAdmin 随 MariaDB/MySQL 安装。从网站的[数据库](/zh/websites/databases/)标签页打开相应工具。

在此安装 Redis 或 Memcached 后，再到每个网站的[概览](/zh/websites/overview-tab/)标签页启用独立实例。仅安装软件包不会为所有网站自动启用缓存。

### 旧版 PHP 与 MySQL 8

安装 PHP 7.3 或更早版本时，会在 `99-mpn_legacy.cnf` 中启用 MySQL 旧密码插件并重启 MySQL。如果启动失败，面板会删除该文件并重新启动 MySQL。现有数据库用户仍保留更强的认证方式，直到在数据库标签页或通过 `mpn db passwd` 重设密码；重设后将改用旧插件。仅在应用程序确实需要时使用此兼容方式。

## 卸载服务

未被使用的 PHP、Node.js 版本、fail2ban、Redis、Memcached 和 PostgreSQL 可在此卸载，需输入名称确认。卸载前，请先切换网站运行时、关闭相关网站缓存实例，或删除相关 PostgreSQL 数据库。

phpMyAdmin 和 Adminer 随数据库服务器安装，没有单独的卸载按钮。MariaDB、MySQL 和邮件服务不能在此卸载。卸载整个面板是另一项操作，参见[卸载 Mini Panel](/zh/install/#卸载-mini-panel)。卸载操作会写入[操作日志](/zh/activity/)。
