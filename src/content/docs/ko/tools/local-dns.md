---
title: 로컬 DNS
description: BIND9 권한 DNS 영역을 관리하고 보조 VPS를 연결합니다.
---

## 1.5.0 지원 및 제한

- 백업에 WAL 일관성 SQLite 스냅샷이 포함되며 기존 ID를 덮어쓰지 않고 복원합니다. Alpine DNS Agent는 별도 OpenRC 서비스로 실행; 권한 DNS는 TCP/UDP 53 필요.

로컬 DNS는 Mini Panel **1.4.0**부터 사용할 수 있으며 기본적으로 비활성화되어 있습니다. 관리자로 **DNS → Local DNS**를 열면 VPS에서 BIND9를 사용하여 권한 DNS를 제공할 수 있습니다. Cloudflare에서 계속 호스팅하는 영역은 **DNS → Cloudflare**를 사용하세요. [Cloudflare DNS](/ko/tools/cloudflare-dns/).

## 기본 서버 구성

**시스템 요구 사항(v1.4.1 이상):** 기본 DNS 서버는 Debian과 Ubuntu(APT)뿐 아니라 AlmaLinux, Rocky Linux, CentOS Stream, RHEL(DNF)을 지원합니다. Mini Panel은 기본 BIND9 패키지를 설치하고 RPM 기반 시스템에서 SELinux 레이블을 설정합니다. v1.4.0에서는 RPM 시스템이 보조 DNS Agent로만 지원되므로 기본 서버로 사용하기 전에 업데이트하세요.

![로컬 DNS](../../../../assets/screenshots/ko/local-dns.webp)

1. **로컬 DNS 시작**을 선택합니다. 필요한 경우 Mini Panel이 지원되는 APT 및 DNF 시스템에 BIND9를 설치합니다. 다른 서비스가 53번 포트를 사용 중이면 로컬 DNS를 활성화하기 전에 해당 서비스를 옮기세요.
2. **영역 생성 → 기본 영역**을 선택하고 도메인과 네임서버를 입력한 후 **관리**를 열어 레코드를 추가합니다. 도메인 자체는 `@`, 하위 도메인은 `www` 등의 이름을 사용합니다.
3. 서버 및 VPS 제공업체 방화벽에서 수신 UDP와 TCP 53번 포트를 모두 허용합니다.

## 별도 VPS에 DNS Agent 설치

![로컬 DNS — DNS Agent](../../../../assets/screenshots/ko/local-dns-agents.webp)

1. 기본 서버에서 **DNS → Local DNS → 보조 서버**를 엽니다. 보조 VPS의 IP, root SSH 계정과 비밀번호를 입력한 후 **Install and connect** (설치 및 연결)을 선택합니다.
2. 표시된 SSH 지문을 보조 VPS 콘솔에서 독립적으로 얻은 지문과 대조합니다. 일치할 때만 확인하고 진행 상황을 확인할 수 있도록 페이지를 열어 둡니다.
3. 기본 서버는 보조 VPS의 TCP 22번 포트에 접속할 수 있어야 합니다. root SSH 계정은 비밀번호 로그인을 허용해야 합니다. 기본 서버의 SSH 발신 IP가 영역 전송에 적합하지 않으면 **기본 서버 IP**를 열고 보조 서버가 접속할 수 있는 주소를 입력합니다.
4. Agent가 실행되면 기본 영역에서 **네임서버 및 영역 전송**을 엽니다. 보조 네임서버와 저장된 IP를 선택하고 저장한 후 **동기화 확인**을 선택합니다. SOA 일련번호가 같으면 동일한 영역 버전을 제공하는 것입니다.

보조 VPS는 독립형 DNS Agent만 필요하며 Mini Panel 웹 인터페이스는 필요하지 않습니다. Debian, Ubuntu 및 DNF를 사용하는 Enterprise Linux를 지원합니다. **영역 생성 → 보조 영역**는 현재 Mini Panel 서버가 영역을 수신하도록 설정합니다. 별도 VPS에는 **보조 서버**를 사용하세요.

SSH 키를 사용하거나 root 비밀번호 로그인이 비활성화되어 있으면 **Manual setup** (수동 설정)을 엽니다. [1.4.1 릴리스](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1)에서 Agent를 내려받고 서명된 매니페스트의 체크섬을 확인한 후 [수동 등록 안내](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent)를 따르세요.

## 도메인 위임

등록기관에서 위임을 변경하기 전에 두 네임서버를 UDP 및 TCP로 직접 확인하세요. 네임서버가 위임 대상 도메인 내부에 있으면 등록기관에서 글루 레코드를 생성합니다. Mini Panel에 저장한 레코드는 로컬 DNS를 갱신하며 공개 DNS는 기존에 위임된 네임서버를 사용합니다.
