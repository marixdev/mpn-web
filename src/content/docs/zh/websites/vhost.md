---
title: 自定义 vHost
description: "手动查看和编辑网站的 Nginx 配置，了解手写配置的限制以及如何恢复默认配置。"
---

:::note
systemd 后台服务、原始 vHost 配置和 systemd 日志说明适用于 Debian/Ubuntu 和 EL，不适用于 Alpine。在 Alpine 上使用可用的网站日志。仅全局管理员可编辑原始 vHost。
:::

**vHost** 标签页显示网站完整的 Nginx 配置。当您需要重写规则、响应头或特殊 location 时，可以在此重写配置。

## 面板生成与自定义配置

标签页顶部的标记显示当前状态：

- **面板生成**：面板生成的配置。在[概览](/zh/websites/overview-tab/)和 [SSL](/zh/websites/ssl/) 标签页中的更改会自动更新该配置。
- **自定义配置**：当您保存的内容与面板生成的内容不同后，状态变为此项。

## 编辑配置

1. 编辑**配置**字段中的文本。
2. 点击**保存并应用**。

面板会先用 `nginx -t` 进行验证，然后再应用。如果 Nginx 报错，**将保留正在运行的配置**，并在页面上显示详细错误。字段下方显示最大允许大小。

:::caution
如果网站已启用 SSL，请保留 `location /.well-known/acme-challenge/` 代码块，以确保 Let's Encrypt 证书可以续期。
:::

## 手写配置的限制

Nginx 在切换到 worker 账户之前以 root 身份打开日志文件，因此面板会对手写配置做额外检查（1.2.0 起）：

- `access_log` 和 `error_log` 只能写入 `/var/log/mpn/sites/<网站>/` 中的文件（或 `off`、`stderr`、`syslog:`）。
- 读取其他文件或影响整台机器的指令会被拒绝：`include`（Nginx 和面板的参数文件除外）、`load_module`、网站证书目录之外的 `ssl_certificate`、`*_temp_path`、`*_cache_path`、`user`、`pid` 等。

面板会指出被拒绝的行。已有手写配置违反这些限制的网站，在下次应用时会报错，修改该行后即可恢复。

## 自定义配置生效期间

以下更改**不会自动应用**于手写的配置，在您恢复默认配置之前，面板会拒绝这些更改：

- 修改域名，
- 启用或移除 SSL，
- 修改 HTTPS 重定向。

Let's Encrypt 续期仍会正常工作。

## 恢复默认配置

vHost 为自定义状态时，标签页底部会出现**恢复默认配置**区域。其按钮会放弃手写的配置，并让面板重新生成配置。您的自定义文本将会丢失，因此如果仍需要，请先将其复制到其他地方。
