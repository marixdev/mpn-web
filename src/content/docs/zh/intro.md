---
title: 简介
description: Mini Panel 是什么，适合哪些用户。
---

Mini Panel（`mpn`）是一个用 Go 编写的网站服务器管理面板，以单个二进制文件发布。它专为低配 VPS 设计（最低 1 GB 内存），不使用容器，除自身外没有其他运行时依赖。

## Mini Panel 管理的内容

- **网站**：PHP、Node.js、Python、静态网站、反向代理。每种类型都有独立的设置标签页。
- **数据库**：MariaDB 或 MySQL，每个数据库都有专属用户。
- **邮箱**：Postfix + Dovecot + OpenDKIM，每个域名可配置网页邮箱。
- **SSL**：Let's Encrypt 证书自动续期，或使用您自己的证书。
- **备份**：每晚自动备份，保留最近 7 份，并可同步到 Google Drive。
- **防火墙**：基于 nftables，设计上确保不会把您锁在 SSH 或面板之外。
- **安全**：ModSecurity + OWASP CRS，通过 fail2ban 防止密码猜测攻击。
- **监控**：实时查看 CPU、内存、磁盘和网络。

## 为什么不选 cPanel、CloudPanel 或 aaPanel

Mini Panel 并非要取代大型面板。它的目标是保持**轻量**：面板本身不需要专用的 MySQL 数据库，运行面板不需要 PHP 运行时，也没有数百个用不上的功能。整个面板是一个 Go 二进制文件，运行时占用的内存不到 50 MB。

## 架构概览

面板分为两个独立部分：

1. **`mpn-web`**：以非 root 权限运行，只提供 HTTP(S) 网页界面。
2. **`mpn-root`**（辅助程序）：以 root 身份运行，执行真正的系统命令（创建网站、安装服务等）。

网页界面不会直接操作服务器：每项更改都通过发送给 root 辅助程序的 `ctl.Request` 完成。即使网页界面本身被攻破，这种设计也能减小攻击面。

## 下一步

- 在您的 VPS 上[安装](/zh/install/)。
- 进行[首次运行设置](/zh/setup/)，创建管理员账户。
