---
title: 설치
description: "하나의 명령으로 Debian, Ubuntu, AlmaLinux 또는 Rocky Linux VPS에 Mini Panel을 설치한 다음 제자리에서 업데이트합니다."
---

:::note
Alpine 3.25: curl이 없으면 `apk add curl`을 실행하세요. 웹사이트는 기본적으로 IPv4 및 IPv6(80/443)에 공개됩니다. 공급자 방화벽에서 해당 포트를 허용하세요. 패널 포트는 2610으로 고정됩니다. 업데이트 전 백업하세요. 바이너리 롤백은 전체 데이터 복원이 아닙니다. Alpine에서도 업데이트 페이지 또는 `mpn uninstall`로 Mini Panel을 제거할 수 있으며, 웹사이트를 먼저 백업할 수 있습니다. 제거 전에 이메일과 DNS는 별도로 내보내세요.
:::

## 1.5.0 지원 및 제한

- 최소 RAM 256 MiB, 512 MiB 권장. 256 MiB에서는 정적 사이트, 리버스 프록시, PHP, SQLite CLI를 제공하며 DB 관리, 무거운 서비스와 백그라운드 앱은 숨깁니다. 128 MiB는 공식 지원하지 않습니다.
- Alpine Linux 3.25(amd64/arm64)는 OpenRC 및 musl 네이티브 패키지를 사용합니다. 패널 HTTPS 2610 고정, 웹 공개(80/443)는 기본 활성화, SSH/SFTP는 별도입니다. Alpine에는 MySQL이 없으며 전체 프로필에서 MariaDB, PostgreSQL, Valkey(Redis 프로토콜)를 제공합니다.
- systemd RAM 감지 오류를 수정하여 개별 프로세스 제한 때문에 기능이 숨겨지지 않도록 했습니다.
- 모든 계열에서 Nginx 1.30.9. PageSpeed는 Debian/Ubuntu, EL 및 전체 메모리 프로필(명목 512 MiB 이상)의 Alpine amd64/arm64에서 제공, 세 OS 계열에서 ModSecurity 및 OWASP CRS를 지원하며 Alpine 전체 메모리 프로필에서 활성화 시 자동 설치. SELinux enforcing 유지.

## 요구 사항

- Debian 12/13, Ubuntu 22.04/24.04/26.04 또는 AlmaLinux, Rocky Linux, CentOS Stream 9/10을 실행하는 VPS. x86_64 또는 arm64(aarch64) 아키텍처. Alpine Linux 3.25 (OpenRC, amd64/arm64).
- 최소 256 MiB RAM.
- 루트 권한(또는 `sudo`).
- 공인 IP 주소. 도메인 이름은 선택 사항이며 나중에 추가할 수 있습니다.

## 설치

루트로 VPS에 SSH 접속한 다음 실행합니다:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

설치 프로그램은 다음 작업을 수행합니다:

1. 운영 체제와 아키텍처를 확인하고, 지원되지 않으면 중단합니다.
2. [최신 GitHub 릴리스](https://github.com/marixdev/mini-panel/releases/latest)에서 `mpn` 프로그램을 다운로드하고 검증합니다. `SHA256SUMS`는 릴리스 키로 minisign 서명이 검증된 후에만 신뢰됩니다(`openssl`을 사용하며 추가로 다운로드하는 것은 없습니다). 이후 프로그램이 SHA-256과 일치해야 합니다. 서명이 없거나 잘못된 경우, 또는 불일치하는 경우 설치 프로그램은 중단되고 아무것도 설치하지 않습니다.
3. 모든 계열에서 Nginx 1.30.9. PageSpeed는 Debian/Ubuntu, EL 및 전체 메모리 프로필(명목 512 MiB 이상)의 Alpine amd64/arm64에서 제공, 세 OS 계열에서 ModSecurity 및 OWASP CRS를 지원하며 Alpine 전체 메모리 프로필에서 활성화 시 자동 설치. SELinux enforcing 유지.
4. 패널을 두 개의 서비스, 즉 `mpn-web`(권한 없음, Nginx만 열 수 있는 Unix 소켓에서만 수신 대기)과 `mpn-root`(권한 있는 도우미)로 설치하며, 자체 서명 TLS 인증서를 사용하여 패널이 처음부터 HTTPS로 제공됩니다.
5. 안내와 **설정 링크**를 `https://<your-ip>:2610/setup?t=…` 형식으로 출력합니다. 이 링크에는 관리자 계정을 만들기 위한 일회용 키가 들어 있습니다.

설치에는 네트워크 속도에 따라 몇 분이 걸립니다.

설치 프로그램은 SHA256SUMS의 minisign 서명 및 체크섬을 확인합니다. PHP, Node.js 및 DB는 선택 사항입니다. PHP 5.6, 7.0–7.4, 8.0–8.5 및 Node.js 18/20/22/24/26. 구버전은 호환성 전용. 사이트 개요 → PHP 확장에서 사이트별 전환. 호환되는 ionCube는 준비되며 활성화 전까지 꺼져 있습니다. 내장 또는 미지원 모듈은 전환할 수 없습니다.

<span id="installation-statistics"></span>

## 설치 통계

**새로 설치가 성공한 후** `install.sh`는 랜딩 페이지에서 Mini Panel이 몇 번 설치되었는지 보여줄 수 있도록 `https://mpanel.biz/api/installations`로 HTTPS 보고서를 한 번 보냅니다. 설치 프로그램은 전송 전에 안내문을 출력합니다. 업데이트, 재실행, 실패한 설치는 집계되지 않습니다.

- **전송됨:** 단방향 식별자, 그 출처(`hardware`, `machine` 또는 `random`), 패널 버전, 감지된 VPS 플랫폼(또는 `unknown`).
- **전송되지 않음:** 설정 링크, 자격 증명, 호스트 이름, 도메인, 웹사이트 파일, 데이터베이스 내용, 원시 하드웨어 UUID 또는 `/etc/machine-id`.
- **한 번만 집계:** 식별자는 `/var/lib/mpn/install-statistics/`(루트 전용)에 저장되므로, IP가 바뀌어도 서버는 한 번만 집계됩니다.
- **개인정보 보호:** 원시 IP는 저장되거나 기록되지 않습니다. 키가 적용된 해시는 속도 제한을 위해 보관되며 48시간 후 삭제됩니다.
- **설치에 영향 없음:** 요청은 최대 3초까지만 기다립니다. 실패해도 설치는 완료됩니다. 반복적인 원격 측정이나 백그라운드 서비스는 없습니다.

합계는 기록된 설치 수의 추정치이며, 고유 사용자나 서버 수가 아닙니다. OS를 재설치하거나 복제하면 식별자가 바뀌거나 중복될 수 있습니다.

### 옵션

| 변수 | 의미 |
|---|---|
| `MPN_VERSION` | `1.0.0`과 같은 고정 릴리스를 설치합니다. 기본값은 최신 릴리스입니다. |
| `MPN_PANEL_PORT` | 패널의 HTTPS 포트입니다. 기본값은 `2610`입니다. Alpine: 2610. |

예시:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

실행하기 전에 설치 프로그램을 읽어보려면:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

설치 프로그램은 검증할 수 없는 프로그램을 설치하지 않습니다. 직접 서명을 확인하려면 릴리스에서 `SHA256SUMS`와 `SHA256SUMS.minisig`를 다운로드하고 릴리스 키로 [minisign](https://jedisct1.github.io/minisign/)을 실행하세요:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

올바른 서명의 신뢰할 수 있는 주석은 `mpn <version>`으로 표시됩니다. 이 키는 `mpn update`가 사용하는 키와 같습니다.

## AlmaLinux, Rocky Linux 및 CentOS Stream

이 시스템에서 Mini Panel은 Debian 및 Ubuntu와 몇 가지가 다르게 동작합니다:

- Nginx 1.30.9은 nginx.org 저장소에서 가져오며 `dnf versionlock`으로 고정되므로 `dnf upgrade`가 건드리지 않습니다.
- PHP 7.4 이상은 Remi 저장소에서 가져옵니다(EPEL이 필요하며 설치 프로그램이 이를 켭니다). PHP 7.0~7.3과 ModSecurity 모듈은 프로젝트에서 빌드하며 SHA-256으로 검증됩니다.
- MariaDB는 rpm.mariadb.org에서, MySQL은 repo.mysql.com에서 가져옵니다. 버전 10은 repo.mysql.com이 MySQL 8.0을 게시하지 않기 때문에 MySQL 8.4만 제공합니다.
- **SELinux는 켜진 상태로 유지됩니다.** 패널이 웹사이트 폴더, 로그, PHP-FPM 소켓, 자체 포트에 레이블을 지정하므로 SELinux를 끌 필요가 없습니다.
- **firewalld는 꺼집니다.** 패널은 [방화벽](/firewall/) 페이지에서 nftables로 방화벽을 관리합니다.
- 버전 10의 PHP 7.0~7.3에는 `intl` 확장이 없습니다.

## 설치 후

1. 설치 프로그램이 출력한 설정 링크를 열고 관리자 계정을 만듭니다. [최초 실행 설정](/setup/)을 참조하세요.
2. [서비스](/services/) 페이지로 이동하여 필요에 따라 PHP, Node.js 및 데이터베이스를 설치합니다.
3. [웹사이트를 추가](/websites/add/)하고, 도메인을 서버의 IP로 지정한 다음 [SSL](/websites/ssl/)을 켭니다.

VPS 제공업체에 자체 방화벽이 있는 경우 TCP 포트 80, 443 및 패널 포트(기본값 2610)를 여세요.

:::caution
설치 프로그램은 관리자 계정을 만들지 **않습니다**. 설정 페이지는 키가 들어 있는 링크로만 열리므로, 패널 주소를 아는 사람도 계정을 만들 수 없습니다. 링크를 혼자만 보관하고 즉시 계정을 만드세요. 링크를 잃어버렸다면 SSH로 로그인하여 `mpn web setup-link`를 실행하세요.
:::

## 업데이트

1.2.0부터는 패널 안에서 업데이트합니다. 메인 메뉴에서 **Update**를 클릭한 다음 **Check for updates**를 클릭하고 **Update**를 클릭하세요. 터미널에서는 다음을 실행합니다:

```bash
mpn update -apply
```

패널은 서명이 프로그램에 내장된 키와 일치하는 릴리스만 설치하므로, 전송 중에 변경된 파일은 거부됩니다. 실행 중이던 프로그램은 `/usr/local/bin/mpn.prev`로 보관되며, 업데이트 후 패널이 응답하지 않으면 원래대로 복원됩니다. 업데이트 중에는 패널이 다시 시작되므로 약 1분 후에 페이지를 새로 고치세요.

1.1.x 이하 버전의 서버에는 아직 이 명령이 없습니다. 설치 명령을 한 번 더 실행하세요. 설치 프로그램은 최신 릴리스를 다운로드하고 `mpn` 및 `mpn-cloud` 프로그램을 교체하며 `mpn panel migrate`를 실행하여 구성을 최신 상태로 만듭니다. 웹사이트, 데이터베이스, 관리자 계정은 유지됩니다.

## 제거

1.2.7부터는 **Update** 페이지를 열고 **Uninstall**을 선택합니다. 모드를 선택하고 확인을 위해 서버의 호스트 이름을 입력합니다:

- **Backup first:** 패널과 관리되는 구성 요소를 제거하기 전에 모든 웹사이트를 백업 서명 키와 함께 `/root/mpn-backups-<time>`에 백업합니다. 백업에 실패하면 삭제 전에 제거가 중단됩니다.
- **Delete everything:** 이러한 백업을 만들지 않고 패널과 관리되는 구성 요소를 제거합니다.

이는 서버 전체 제거이며, 단일 웹사이트나 서비스의 제거가 아닙니다. 사전에 중요한 백업을 VPS 밖으로 복사하세요. 제거 중에는 패널을 사용할 수 없습니다.

아무것도 변경하지 않고 SSH로 계획을 확인하려면:

```sh
sudo mpn uninstall -mode backup
```

계획을 검토한 후에만 `-confirm YOUR_HOSTNAME -apply`를 추가하여 실행하세요. `YOUR_HOSTNAME`은 서버의 실제 호스트 이름으로 바꿉니다. `all` 모드는 백업 단계를 건너뜁니다.
