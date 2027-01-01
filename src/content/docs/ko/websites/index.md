---
title: 웹사이트 개요
description: 웹사이트를 확인하고 Mini Panel이 지원하는 사이트 유형을 알아보세요.
---

## 1.5.0 지원 및 제한

- 최소 RAM 256 MiB, 512 MiB 권장. 256 MiB에서는 정적 사이트, 리버스 프록시, PHP, SQLite CLI를 제공하며 DB 관리, 무거운 서비스와 백그라운드 앱은 숨깁니다. 128 MiB는 공식 지원하지 않습니다.
- Alpine Linux 3.25(amd64/arm64)는 OpenRC 및 musl 네이티브 패키지를 사용합니다. 패널 HTTPS 2610 고정, 웹 공개(80/443)는 기본 활성화, SSH/SFTP는 별도입니다. Alpine에는 MySQL과 PageSpeed가 없으며 전체 프로필에서 MariaDB, PostgreSQL, Valkey(Redis 프로토콜)를 제공합니다.
- PHP 5.6, 7.0–7.4, 8.0–8.5 및 Node.js 18/20/22/24/26. 구버전은 호환성 전용. 사이트 개요 → PHP 확장에서 사이트별 전환. 호환되는 ionCube는 준비되며 활성화 전까지 꺼져 있습니다. 내장 또는 미지원 모듈은 전환할 수 없습니다.

**웹사이트** 페이지는 패널의 메인 페이지이며, 서버에서 현재 실행 중인 모든 웹사이트를 보여줍니다.

![PHP 웹사이트 demo-com 하나가 실행 중인 웹사이트 목록 페이지](../../../../assets/screenshots/ko/websites.png)

## 각 웹사이트에 표시되는 정보

- **이름**: 웹사이트의 시스템 이름입니다(SSH/SFTP 계정 이름과 홈 디렉터리 이름으로 사용됩니다).
- **유형**: PHP, Node.js, Python, Go / Linux 바이너리, 정적 사이트 또는 리버스 프록시.
- **도메인**: 기본 도메인입니다. 추가 도메인은 "+N개의 다른 도메인"으로 접혀서 표시됩니다.
- **세부 정보**: 런타임 버전(PHP 8.4, Node 22 등) 또는 업스트림 주소(리버스 프록시의 경우).
- **SSL**: TLS 인증서가 설치되어 있는지 여부입니다.

## 웹사이트 유형

| 유형 | 용도 | 기본 문서 루트 |
|---|---|---|
| **PHP** | WordPress, Laravel, 직접 작성한 PHP 코드 | `htdocs` (PHP 프레임워크를 사용하는 경우 `public`) |
| **Node.js** | 상시 실행되는 Node 앱(Express, Next.js 등) | 생성 시 선택한 디렉터리 |
| **Python** | 자체 virtualenv에서 실행되는 Flask, Django, FastAPI | 생성 시 선택한 디렉터리 |
| **Go / Linux 바이너리** | Go 등으로 컴파일한 Linux HTTP 앱을 웹사이트 서비스로 실행합니다. | 생성 시 선택한 디렉터리 |
| **정적 사이트** | 서버 측 처리가 없는 일반 HTML/CSS/JS | `htdocs` |
| **리버스 프록시** | 요청을 다른 주소(다른 호스트/포트에서 실행 중인 앱)로 전달 | 해당 없음 |

웹사이트의 상세 페이지를 열면 유형마다 설정 탭이 다릅니다. [웹사이트 추가](/websites/add/)와 [개요 탭](/websites/overview-tab/)을 참고하세요.

## 여기에서 할 수 있는 작업

- [새 웹사이트 추가](/websites/add/)
- 웹사이트 이름을 클릭하면 개요, 데이터베이스, 백업 등의 탭이 있는 상세 페이지가 열립니다. SSH/SFTP 설정은 개요에 있습니다.
- **적용**: 웹사이트의 Nginx 구성을 다시 불러옵니다(수동으로 편집한 후, 또는 실행 중인 구성이 저장된 설정과 맞지 않는 것 같을 때 유용합니다).
- **제거**: 서버에서 웹사이트를 삭제합니다(삭제 전에 확인 단계가 있습니다).

## PM2로 기존 Node.js 프로세스 관리

Node.js 웹사이트에서 **PM2**를 엽니다. PM2 실행 파일의 절대 경로를 입력하고, 사용자 지정 디렉터리를 사용한다면 웹사이트의 Linux 사용자에 해당하는 `PM2_HOME`도 입력합니다. **프로세스 목록**을 클릭합니다. 패널은 작업 디렉터리가 사이트 내부에 있는 프로세스를 표시하며, 각 프로세스를 시작, 중지 또는 재시작할 수 있습니다.

앱을 가져올 때는 기존 Nginx 업스트림을 그대로 유지하세요. systemd가 이미 앱을 시작하고 있다면, 하나의 프로세스 관리자만 앱을 시작하도록 전환 계획을 세우세요.

## CI에서 정적 웹사이트 배포

Debian 또는 Ubuntu에서, 공개 HTTPS를 사용하고 패널이 생성한 Nginx 구성을 가진 정적 사이트의 **배포**를 엽니다. 배포를 활성화한 다음, 표시되는 URL과 일회용 토큰을 CI 구성에 `DEPLOY_URL`과 `DEPLOY_TOKEN`으로 복사합니다. 토큰은 시크릿으로 저장하세요.

빌드한 후 출력 디렉터리의 내용을 ZIP으로 압축하되 `index.html`이 루트에 오도록 합니다. 제한은 압축 상태 64 MiB, 압축 해제 후 256 MiB입니다.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

같은 탭에서 이전 빌드로 롤백하거나 토큰을 교체할 수 있습니다.

## 웹사이트 도구

- Cloudflare DNS에서 관리할 영역의 Zone Read 및 DNS Edit 권한이 있는 API 토큰을 연결합니다.
- Website Speed Test는 패널 서버에서 HTTP 응답을 측정합니다. 도메인과 기기를 선택합니다. CheckHost는 측정 위치를 추가하며, Google API 키를 연결한 PageSpeed Insights에서 Lighthouse 결과를 볼 수 있습니다. 보고서를 CSV 또는 HTML로 내보낼 수 있습니다.
