---
title: WordPress 与 PHP 应用
description: 安装 WordPress 或 PHP 框架，管理插件、主题和更新。
---

:::note
Alpine 完整内存配置（标称 512 MiB 或以上）支持在 Nginx 或 Apache 混合模式下使用原生或源码构建的 PHP 运行 WordPress 管理器及一键 PHP 应用，须满足各应用最低要求（WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2）。PHP 8.1/8.2 必要时安装经过验证的 intl 模块。Composer 应用建议 1 GiB。旧版 PHP 仅用于兼容，不跳过依赖安全检查。SSH/SFTP 按网站单独启用。
:::

## 安装应用

对于 PHP 网站，无论是在创建时（[添加网站](/zh/websites/add/)），还是之后在概览标签页中，您都可以选择一个应用，由面板下载并完成配置：

| 代码 | 根目录 | 说明 |
|---|---|---|
| **WordPress** | `htdocs` | 添加一个用于管理的 **WordPress** 标签页 |
| **Laravel** | `public` | 创建 `.env` 文件和数据库 |
| **CodeIgniter 4** | `public` | 创建 `.env` 文件和数据库 |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | 以生产模式运行 |
| **phpBB** | `htdocs` | 论坛。创建数据库；您在 phpBB 安装程序中完成安装（见下文） |

每个应用都有最低 PHP 版本要求。如果网站使用的 PHP 版本过低，面板会提示，您需要在概览标签页中更改版本。

- Web 目录必须**为空**。面板绝不会覆盖您的文件。
- 代码从官方来源下载，并通过校验和进行验证。
- 对于 WordPress，请填写网站标题、管理员用户名、管理员邮箱和语言。管理员密码会随机生成，并且只在结果页面上显示**一次**。安装需要一到几分钟。
- 如果安装失败，面板会清理已下载的内容，网站本身保留，您可以在概览标签页中重试。

如需自行通过 SFTP 或文件标签页上传代码，请选择"空白，我自行上传代码"。

## phpBB

面板从 phpbb.com 下载 phpBB 3.3.19，校验其 SHA-256，创建数据库，并写入专为 phpBB 准备的 nginx 配置：通过 `app.php` 实现友好网址、支持 PATH_INFO，并禁止访客访问 `config`、`cache`、`files`、`includes`、`store` 和 `vendor` 目录。

phpBB 使用自带的安装程序完成安装，因此面板比 WordPress 少做最后一步：

1. 结果页显示数据库名、用户名和密码，请保存。
2. 打开 `http://您的域名/install/`。在数据库步骤中选择 **MySQL with MySQLi**，服务器填 `localhost`，端口留空，再填入结果页中的数据库名、用户名和密码。
3. 完成安装程序并创建管理员。

创建管理员后一分钟内，面板会从 nginx 中移除 `/install/` 并删除 `install` 目录。在此之前，概览标签页会显示安装程序的链接。

## WordPress 标签页

仅适用于面板已安装 WordPress 的网站。面板以网站自身的账户运行 WP-CLI，因此文件的所有者始终正确。更新之前请先[备份](/zh/websites/backups/)。

- **版本**、访问地址，以及一个**打开 wp-admin**链接。当有更新版本时，会出现**更新到 x.y.z**按钮。
- **安装插件或主题**：在 wordpress.org 上搜索并点击**安装**，或输入包名（slug），例如 `contact-form-7`。仅支持从 wordpress.org 安装。
- 已安装的**插件**和**主题**：可查看版本和状态，并执行**启用 / 停用 / 更新 / 删除**操作。删除时也会一并删除该项目的文件。
