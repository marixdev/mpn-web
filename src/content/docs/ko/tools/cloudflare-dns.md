---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/ko/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [로컬 DNS](/ko/tools/local-dns/)

## API token

관리자로 **DNS → Cloudflare**를 열고 Cloudflare에서 Zone Read 및 DNS Edit 권한을 가진 사용자 API 토큰을 만듭니다. 필요한 영역으로 제한하고 패널에 붙여 넣어 연결합니다. 토큰은 비밀로 유지합니다.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

영역을 선택해 열고 A, AAAA, CNAME, MX, TXT, NS 레코드의 이름, 값, TTL(1은 자동)을 설정합니다. MX는 우선순위도 필요합니다. 프록시는 A, AAAA, CNAME만 지원하며 메일 호스트는 DNS only를 사용합니다. 저장 또는 삭제 확인 전에 검토합니다. 새로 고침으로 다시 불러오고 연결 해제로 패널 연결을 제거합니다.
