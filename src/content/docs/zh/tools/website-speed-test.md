---
title: 网站速度测试
description: 网站速度测试 · Mini Panel v1.3.6
---

![网站速度测试](../../../../assets/screenshots/zh/website-speed-test.webp)

从主菜单打开 Website Speed Test，选择网站域名和移动端或桌面端，然后运行测试。服务器探测显示 HTTP 状态、DNS 耗时、TTFB（首字节时间）、总耗时和响应字节数，并非浏览器完整加载时间。启用 CheckHost 可查看其他地区的 HTTP 状态和耗时。

## PageSpeed Insights

管理员在 Google Cloud Console 启用 PageSpeed Insights API，在 Credentials 创建 API 密钥并限制为该 API，然后保存到面板的 PageSpeed API key。启用 PageSpeed Insights 查看 Lighthouse 性能、无障碍、最佳实践、SEO 分数及可用的 LCP、CLS、TBT、INP、FCP、Speed Index。缺失指标不等于零。测试后可导出 CSV 或 HTML。

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
