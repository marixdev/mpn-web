---
title: 后台服务
description: 用 systemd 以网站自身账户持续运行网站的长期程序，例如队列工作进程或调度程序。
---

![后台服务标签页](../../../../assets/screenshots/zh/site-background.png)

**后台服务**标签页用于添加由 systemd 保持运行的程序，例如队列工作进程（`php artisan queue:work`）、调度程序或小型 Node.js 服务器。按计划运行后即结束的任务请使用[计划任务](/zh/websites/cron/)。

程序以网站自身的账户运行，没有 root 权限。程序停止后，systemd 会自动重启它。

## 添加服务

1. 输入服务的**名称**。
2. 设置**内存限制**：`0` 表示不限制，或填写 32 到 4096 MB 之间的数值。
3. 输入**参数**。第一个参数是脚本，路径相对于网站目录。面板会自动在前面加上运行环境：PHP、Node.js 或网站的 python。例如在 Laravel 网站上，`artisan queue:work --tries=3` 会运行 `php artisan queue:work --tries=3`。
4. 保持勾选**立即启动并保持运行**即可立即启动。
5. 点击**添加**。

含空格的参数请用引号括起。不允许使用 `` ; | & $ ` ( ) { } < > `` 等 shell 字符，因为参数直接传给程序，不经过 shell。

在该网站上拥有**管理**或**完全**角色的用户可以添加和修改其后台服务。参见[用户](/zh/users/)。
