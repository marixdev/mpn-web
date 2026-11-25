---
title: 登录
description: "登录 Mini Panel 面板，包括使用双因素认证（2FA）登录以及忘记密码时的处理方法。"
---

创建[账户](/zh/setup/)后，打开 `https://<vps-ip>:2610/login`。

![包含用户名和密码输入框的登录页面](../../../assets/screenshots/zh/login.png)

## 常规登录

输入用户名和密码，然后点击**登录**。

连续多次登录失败后，面板会暂时锁定您的 IP 地址，时长为几十秒。这是内置的密码猜测防护，登录页面本身无需单独的 fail2ban 规则。（SSH 仍由[安全](/zh/security/)页面中的 fail2ban 防护。）

## 使用双因素认证（2FA）登录

如果您在[账户设置](/zh/account-settings/)中启用了 2FA，输入正确的密码后，面板会显示额外一步，要求输入身份验证器应用（Google Authenticator、Authy 等）中的 6 位验证码。

此步骤有时间限制：等待过久，或多次输入错误验证码，登录会话就会过期，您需要从头重新输入密码。

## 忘记密码

Mini Panel 没有「忘记密码」的邮件找回功能，因为面板不依赖邮件服务器。如果您无法登录面板，请以 root 身份 SSH 登录 VPS，然后运行：

```bash
mpn web passwd
```

该命令会直接在终端中提示输入用户名和新密码，并覆盖现有账户。
