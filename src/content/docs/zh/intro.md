---
title: 简介
description: "Mini Panel 是一款单文件的轻量级 VPS 控制面板，用 Go 编写，可管理网站、数据库、邮件、SSL 和备份。"
---

## 1.5.0 支持范围和限制

- 最低 RAM 256 MiB，建议 512 MiB。256 MiB 配置提供静态站、反向代理、PHP 和 SQLite CLI；隐藏数据库管理、重型服务及后台应用。128 MiB 不在正式支持范围。
- Alpine Linux 3.25（amd64/arm64）使用 OpenRC 和原生 musl 软件包。面板 HTTPS 固定 2610；网站公开访问（80/443）需选择开启，SSH/SFTP 独立。Alpine 不提供 MySQL 和 PageSpeed；完整配置可用 MariaDB、PostgreSQL 和 Valkey（Redis 协议）。

Mini Panel（`mpn`）是一个用 Go 编写的网站服务器管理面板，以单个二进制文件发布。它专为低配 VPS 设计（最低 256 MiB 内存），无需容器，也无需另行安装 Go 运行环境。

## Mini Panel 管理的内容

- **网站**：PHP、Node.js、Python、Go / Linux 二进制程序、静态网站、反向代理。每种类型都有独立的设置标签页。
- **数据库**: 支持 MariaDB、MySQL 和 PostgreSQL，每个数据库使用专属账户，可通过 phpMyAdmin 或 Adminer 在浏览器中管理。
- **Redis / Memcached**: Redis 和 Memcached 按网站账户独立运行，使用私有套接字，支持自定义内存限制。
- **邮箱**：Postfix + Dovecot + OpenDKIM，每个域名可配置网页邮箱。
- **SSL**：Let's Encrypt 证书自动续期，或使用您自己的证书。
- **备份**：每晚自动备份，保留最近 7 份，可复制到 Google Drive、S3、Backblaze B2、SFTP、WebDAV 或 FTP。
- **防火墙**：基于 nftables，默认规则会保留 SSH 和面板端口。
- **安全**: ModSecurity、fail2ban，以及可选的 YARA 扫描；报告可疑 PHP 和 JavaScript，不会自动删除文件。
- **监控**：实时查看 CPU、内存、磁盘和网络。

## Mini Panel 的用途

Mini Panel 面向自己管理一台或几台小型 VPS 的用户，让您无需为每项操作输入命令，就能在上面运行网站、数据库和邮箱。面板负责日常重复的工作：创建网站、签发 SSL 证书、备份、开放防火墙端口和查看日志。

Mini Panel 注重降低资源占用，面板本身无需 MySQL 或 PHP。安装要求 VPS 至少配备 256 MiB 内存，实际所需内存取决于运行的网站和服务。

## 架构概览

面板分为两个独立部分：

1. **`mpn-web`**：以非 root 权限运行，只提供 HTTP(S) 网页界面。
2. **`mpn-root`**（辅助程序）：以 root 身份运行，执行真正的系统命令（创建网站、安装服务等）。

需要执行特权系统操作时，网页界面会向 root 辅助进程发送 `ctl.Request`。权限分离可减少网页进程的攻击面。

## 下一步

- 在您的 VPS 上[安装](/zh/install/)。
- 进行[首次运行设置](/zh/setup/)，创建管理员账户。
