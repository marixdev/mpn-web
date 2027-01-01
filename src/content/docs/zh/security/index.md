---
title: 安全
description: 面板自身的 SSL 证书、带 OWASP 规则的 ModSecurity Web 应用防火墙，以及 fail2ban。
---

![安全页面](../../../../assets/screenshots/zh/security.png)

**安全**页面包括：面板自身的 SSL 证书、拦截网站攻击（ModSecurity 配合 OWASP 规则），自动封禁猜测密码的 IP 地址（fail2ban），以及可选的 YARA 恶意代码扫描。

## 面板 SSL 证书

第一张卡片显示面板正在使用的证书。新安装的面板使用**自签名**证书，因此通过 IP 地址打开面板时，浏览器会提示连接不安全。为域名签发证书可消除该警告。

面板（端口 2610）和 phpMyAdmin（端口 2611）共用一张证书，因此签发一次即可同时消除两个端口的警告。

| 来源 | 含义 |
|---|---|
| **自签名** | 默认值。浏览器会发出警告；仅在拥有域名之前使用 |
| **Let's Encrypt** | 免费，在到期前 30 天自动续期（与网站证书使用相同的定时器） |
| **自定义证书** | 您购买或从其他途径获得的证书。不会自动续期 |

证书安装后，卡片会显示域名、来源和可访问地址。如果证书**不涵盖**正在使用的域名，将显示警告。

### Cloudflare Tunnel 或反向代理

在 **安全** 页面的 **代理后的面板主机名** 中填写外部域名。面板无需先签发证书即可接受该域名。请让代理保留公开的 Host 请求头，并通过 HTTPS 连接到面板源站。

签发 Let's Encrypt 证书时，可以填写具有对应 DNS 区域 **Zone:Read** 和 **DNS:Edit** 权限的 Cloudflare API 令牌。面板将通过 DNS-01 签发和续期，无需开放公共的 80 端口。使用 Cloudflare Origin CA 时，请在自定义证书表单中勾选允许安装浏览器不信任的证书链。

仅在可信的本地代理会替换 `CF-Connecting-IP` 请求头时启用访客 IP 恢复。Nginx 检查请求来源后，面板才会将此 IP 用于登录限速。

### 使用 Let's Encrypt 签发

1. 为面板选择一个独立的域名，例如 `panel.example.com`。不要使用网站的域名，面板会拒绝。
2. 将该域名的 **A** 记录指向服务器的 IP 地址。卡片会显示需要使用的 IP。
3. 对互联网开放 80 端口，包括 VPS 服务商的防火墙。
4. 输入域名，然后点击**签发证书**。

面板会先检查 DNS。如果域名尚未指向服务器，面板会报告问题，而不是发送一个必定被拒绝的请求。为完成验证，面板会在 80 端口上为面板域名单独开启一个 Nginx 服务器块。它负责应答 Let's Encrypt 的验证请求，并将其他请求转发到面板端口。此功能仅支持为域名签发证书。

### 粘贴自定义证书

输入域名，然后填写**证书**、**私钥**以及可选的**中间证书链（CA bundle，如有）**，与[网站 SSL 标签页](/zh/websites/ssl/)中的字段相同。证书必须涵盖上述域名。若使用 Cloudflare 源证书或私有 CA，请勾选选项，即使浏览器不信任该证书链，也要安装。

:::caution
自定义证书不会自动续期。请在证书过期前粘贴新证书。
:::

### 访问地址

证书与域名匹配后，卡片会列出可用的地址：

- 面板：`https://domain:2610`，phpMyAdmin：`https://domain:2611`。
- 若使用与该名称匹配的 Let's Encrypt 或自定义证书，Nginx 还会在 443 端口上提供该域名服务：面板位于 `https://domain`，phpMyAdmin 位于 `https://domain/pma/`。通过 IP 打开面板时，仍使用上述两个端口。

:::note
登录会话与创建时所用的地址绑定。更改证书后，请使用新域名打开面板并重新登录。
:::

### 恢复为自签名证书

打开**恢复为自签名证书**，然后点击**使用自签名证书**。面板将停止在该域名上响应，只能通过 IP 地址和自签名证书访问。

## Web 应用防火墙

它会检查发送到网站的每个请求，拦截 SQL 注入、XSS、未授权的文件读取、远程命令执行和扫描器。它适用于所有网站。面板和 phpMyAdmin 不受影响。

| 模式 | 含义 |
|---|---|
| **关闭** | 不检查，不安装任何软件包 |
| **仅记录** | 记录规则会拦截的请求，但仍放行 |
| **拦截** | 拦截违规请求，并返回 403 |

:::tip
切换为**拦截**之前，先以**仅记录**运行几天，以确认是否有插件或自定义代码被误拦截。
:::

首次使用时，面板会安装 `libnginx-mod-http-modsecurity` 和 `modsecurity-crs`。规则集约占用 30 至 60 MB 内存。被捕获的请求会记录到 `/var/log/mpn/modsec_audit.log`（保留 7 天）。实际被拦截的请求还会写入 `/var/log/mpn/sites/<website>/error.log`。

Alpine 3.25（AMD64/ARM64）完整内存配置（标称 512 MiB 及以上）支持 ModSecurity 和 OWASP CRS。在安全页面选择检测或拦截即可自动安装已验证的 Nginx 1.30.9 原生模块。关闭时卸载模块，256 MiB 配置隐藏功能。Alpine 审计日志：`/var/log/mpn-modsec/audit.log`。

## Cloudflare 后的访客地址

网站经 Cloudflare 代理时，Nginx 只能看到 Cloudflare 的地址。开启 **Cloudflare 后的访客地址**卡片后，日志、fail2ban 和防火墙会看到访客的真实地址。在终端中：`mpn security cloudflare -on -apply`。

Nginx 只在来自 Cloudflare 公布网段的连接上采用 `CF-Connecting-IP` 头中的地址，其他人发送的该头会被忽略。默认关闭。

## fail2ban

在多次 SSH 或面板登录失败后，以及在多次被 OWASP 规则拦截的请求之后，它会封禁该 IP 地址。封禁时长为 1 小时。

- **永不封禁的地址**：每行一个 IP 或网段。开启时，您当前的 IP 始终会被添加到此列表。
- **Jail 列表**：SSH、面板登录、被 OWASP 规则拦截。表格显示失败次数、当前被封禁的地址以及累计封禁数。
- **解封**：立即解除对某个地址的封禁。

## 使用 YARA 扫描恶意代码

从 1.2.7 起，**安全 → 恶意代码扫描**可检查网站 PHP 和 JavaScript 中的 webshell、后门和 Node.js 挖矿代码特征。启用后安装 YARA 并安排每晚扫描；点击**立即扫描**可马上检查。结果按网站显示，核查后可以忽略某项发现。

每晚的任务以较低的 CPU 和磁盘优先级运行，CPU 配额为单核的 25%。通常只读取新增或变更的文件，跳过 `node_modules`、`vendor` 和大于 2 MB 的文件，因此并非检查所有文件。发现可疑代码后仍需人工核实；没有发现也不能证明网站没有恶意代码。扫描仅报告，不会隔离、删除或修改网站文件。

SSH 命令（以 root 运行）：

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

忽略已核查的发现：`mpn scan ignore -site example-com -file path/to/file.php -apply`。路径相对于网站的文档根目录。
