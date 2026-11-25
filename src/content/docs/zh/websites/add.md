---
title: 添加网站
description: "在 Mini Panel 中创建新网站：选择 PHP、Node.js、Python、静态或反向代理类型并填写基本设置。"
---

在[网站](/zh/websites/)页面底部找到**添加网站**表单并向下滚动，或直接访问 `/sites/new`。

![添加网站表单，包含名称、类型和域名字段](../../../../assets/screenshots/zh/sites-new.png)

## 需要填写的字段

- **名称**：小写字母、数字和连字符，最多 31 个字符。该名称也会成为系统账户名（SSH/SFTP）和主目录名。
- **类型**：PHP、Node.js、Python、静态或反向代理。各类型的详细说明请参阅[网站概览](/zh/websites/)。
- **域名**：一个域名，例如 `example.com`。`www` 和其他域名可在创建后于概览标签页中配置。
- 类型相关字段：
  - **PHP**：PHP 版本（仅列出已通过[服务](/zh/services/)安装的版本）。
  - **Node.js**：Node.js 版本，入口文件（例如 `server.js`）。
  - **Python**：Python 版本，入口文件或模块（`-m myapp`）。
  - **反向代理**：上游地址（HTTP 或 HTTPS），用于转发请求。

## SSH/SFTP 账户

每个网站都有独立的系统账户。密码留空则由面板随机生成，也可以自行输入（12 至 64 个字符，不能包含空白字符、引号或反引号）。

:::caution
密码**只显示一次**，即在创建后的结果页面上。面板不会在任何地方保存密码，请立即复制并保存。
:::

## 创建之后

点击**创建网站**。面板将会：

1. 创建系统账户（如果尚不存在）。
2. 创建主目录和网站目录（`htdocs`，或您指定的目录）。
3. 生成 Nginx 配置并立即应用（重新加载前会先运行 `nginx -t`）。
4. 对于 PHP：为该网站配置独立的 PHP-FPM 池。
5. 对于 Node.js/Python：创建独立的 systemd 服务，随服务器自动启动。

如果出现错误（例如名称已被占用，或所选 PHP 版本未安装），面板会在表单上直接报错，且不会创建任何内容。

## 后续步骤

- 打开新网站，查看其[概览标签页](/zh/websites/overview-tab/)。
- 对于 PHP 网站，可以直接在概览标签页中安装 WordPress 或 PHP 框架，请参阅 [WordPress](/zh/websites/wordpress/)。
- 当域名的 DNS 指向本服务器后，添加 [SSL](/zh/websites/ssl/)。
