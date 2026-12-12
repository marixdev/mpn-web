---
title: ウェブサイト速度テスト
description: ウェブサイト速度テスト · Mini Panel v1.3.6
---

![ウェブサイト速度テスト](../../../../assets/screenshots/ja/website-speed-test.webp)

メインメニューの Website Speed Test でドメインとモバイルまたはデスクトップを選択し、テストを実行します。HTTP 状態、DNS 時間、TTFB（最初のバイトまでの時間）、合計時間、応答バイト数が表示されます。ブラウザー全体の読み込み時間ではありません。CheckHost を有効にすると他地域の結果を確認できます。

## PageSpeed Insights

管理者は Google Cloud Console で PageSpeed Insights API を有効にし、Credentials で API キーを作成して当該 API に制限し、パネルに保存します。PageSpeed Insights を有効にすると Lighthouse の性能、アクセシビリティ、ベストプラクティス、SEO と利用可能な LCP、CLS、TBT、INP、FCP、Speed Index が表示されます。欠損値はゼロではありません。CSV または HTML に出力できます。

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
