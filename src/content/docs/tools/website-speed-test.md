---
title: Website Speed Test
description: Website Speed Test · Mini Panel v1.3.6
---

![Website Speed Test](../../../assets/screenshots/en/website-speed-test.webp)

Open Website Speed Test in the main menu, select a website domain and Mobile or Desktop, then run the test. The server probe reports HTTP status, DNS lookup time, TTFB (time to first byte), total time and response bytes. This is not a full browser page load. Enable CheckHost for HTTP status and timing from other regions.

## PageSpeed Insights

An administrator can enable the PageSpeed Insights API in Google Cloud Console, create an API key under Credentials, restrict it to that API and save it in the panel’s PageSpeed API key section. Enable PageSpeed Insights to see Lighthouse scores (performance, accessibility, best practices, SEO) and available metrics: LCP, CLS, TBT, INP, FCP and Speed Index. Missing metrics are not zero. Export CSV or HTML after a test.

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
