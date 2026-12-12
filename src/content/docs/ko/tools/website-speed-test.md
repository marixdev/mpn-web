---
title: 웹사이트 속도 테스트
description: 웹사이트 속도 테스트 · Mini Panel v1.3.6
---

![웹사이트 속도 테스트](../../../../assets/screenshots/ko/website-speed-test.webp)

메인 메뉴에서 Website Speed Test를 열고 도메인과 모바일 또는 데스크톱을 선택한 뒤 실행합니다. HTTP 상태, DNS 시간, TTFB(첫 바이트까지의 시간), 총 시간, 응답 바이트를 표시합니다. 전체 브라우저 로딩 시간은 아닙니다. CheckHost로 다른 지역의 결과를 확인할 수 있습니다.

## PageSpeed Insights

관리자는 Google Cloud Console에서 PageSpeed Insights API를 활성화하고 Credentials에서 API 키를 만들어 해당 API로 제한한 후 패널에 저장합니다. PageSpeed Insights를 켜면 Lighthouse 성능, 접근성, 권장사항, SEO 점수와 제공되는 LCP, CLS, TBT, INP, FCP, Speed Index를 볼 수 있습니다. 누락된 값은 0이 아닙니다. CSV 또는 HTML로 내보낼 수 있습니다.

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
