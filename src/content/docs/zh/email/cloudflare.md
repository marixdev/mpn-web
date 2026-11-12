---
title: 通过 Cloudflare 添加 DNS
description: 让面板为您将邮件域名的 DNS 记录添加到 Cloudflare。
---

如果邮件域名使用的是 Cloudflare 的域名服务器，面板可以为您添加 DNS 记录（MX、SPF、DKIM、DMARC），无需手动复制。**通过 Cloudflare 添加 DNS** 按钮位于[邮箱](/zh/email/)页面或网站的邮箱标签页中该域名的旁边。

## 创建 API 令牌

1. 打开 Cloudflare 的 API 令牌页面。
2. 选择 **Create Token**，并使用 **Edit zone DNS** 模板。
3. 在 **Zone Resources** 下，选择该域名所在的 zone。所需权限：**Zone · DNS · Edit** 和 **Zone · Zone · Read**。
4. 创建令牌，复制后粘贴到面板的 **API 令牌**字段中，然后点击**添加记录**。

该令牌仅用于本次操作，**不会**保存在服务器上。操作完成后，请在 Cloudflare 中删除该令牌。

## 每条记录的结果

- **已添加**
- **已存在**：保持不变。
- **与现有记录冲突**：该位置已有其他记录，面板既不会覆盖也不会删除它。如需修改，请在 Cloudflare 中检查并编辑。
- **失败**

如果邮件服务器名称没有 A 记录，且机器拥有公网 IP，面板还会添加一条**不经过 Cloudflare 代理**的 A 记录，因为邮件不经过代理。

## 常见错误

| 提示信息 | 处理方法 |
|---|---|
| Cloudflare 不接受此 API 令牌，请检查令牌。 | 检查令牌是否完整复制 |
| 令牌权限不足。请为正确的 zone 授予 Zone · DNS · Edit 和 Zone · Zone · Read。 | 需要 Zone · DNS · Edit 和 Zone · Zone · Read 权限 |
| 该令牌无法访问此域名的任何 zone。创建令牌时请选择正确的 zone。 | 创建令牌时选择正确的 zone |
| 已达到 Cloudflare 的请求频率限制，请一分钟后重试。 | 等待一分钟后重试 |
