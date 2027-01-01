---
title: 소개
description: "Mini Panel이란: 웹사이트, 데이터베이스, 이메일, SSL, 백업을 위한 단일 Go 바이너리 기반의 경량 VPS 제어판."
---

## 1.5.0 지원 및 제한

- 최소 RAM 256 MiB, 512 MiB 권장. 256 MiB에서는 정적 사이트, 리버스 프록시, PHP, SQLite CLI를 제공하며 DB 관리, 무거운 서비스와 백그라운드 앱은 숨깁니다. 128 MiB는 공식 지원하지 않습니다.
- Alpine Linux 3.25(amd64/arm64)는 OpenRC 및 musl 네이티브 패키지를 사용합니다. 패널 HTTPS 2610 고정, 웹 공개(80/443)는 기본 활성화, SSH/SFTP는 별도입니다. Alpine에는 MySQL과 PageSpeed가 없으며 전체 프로필에서 MariaDB, PostgreSQL, Valkey(Redis 프로토콜)를 제공합니다.

Mini Panel(`mpn`)은 Go로 작성되어 단일 바이너리로 배포되는 웹 서버 관리자 패널입니다. 컨테이너나 별도의 Go 런타임 없이도 사양이 낮은 VPS(RAM 256 MiB부터)에서 사용할 수 있도록 만들어졌습니다.

## Mini Panel이 관리하는 항목

- **웹사이트**: PHP, Node.js, Python, Go / Linux 바이너리, 정적 사이트, 리버스 프록시 — 각 유형마다 고유한 설정 탭이 있습니다.
- **데이터베이스**: MariaDB, MySQL 또는 PostgreSQL을 지원하며, 데이터베이스마다 전용 계정을 두고 phpMyAdmin 또는 Adminer를 통해 브라우저에서 접근할 수 있습니다.
- **Redis / Memcached**: 비공개 소켓, 분리된 사이트 사용자, 설정 가능한 메모리 제한을 갖춘 Redis와 Memcached.
- **이메일**: Postfix + Dovecot + OpenDKIM, 도메인별 웹메일 제공.
- **SSL**: 자동 갱신되는 Let's Encrypt 또는 직접 보유한 인증서.
- **백업**: 매일 밤 자동 백업, 최근 7개 보관, Google Drive, S3, Backblaze B2, SFTP, WebDAV 또는 FTP로 오프사이트 복사.
- **방화벽**: nftables를 사용하며, 기본 규칙에서 SSH 포트와 패널 포트를 열어 둡니다.
- **보안**: ModSecurity와 fail2ban, 그리고 파일을 삭제하지 않고 의심스러운 PHP 및 JavaScript를 보고하는 선택적 YARA 스캔.
- **모니터링**: CPU, 메모리, 디스크, 네트워크를 실시간으로 확인합니다.

## Mini Panel의 용도

Mini Panel은 소규모 VPS를 한 대 또는 몇 대 직접 운영하면서, 작업마다 명령어를 입력하지 않고도 웹사이트, 데이터베이스, 이메일을 호스팅하려는 사람들을 위한 것입니다. 패널이 웹사이트 생성, SSL 인증서 발급, 백업, 방화벽 포트 개방, 로그 확인 같은 일상적인 작업을 처리합니다.

Mini Panel은 메모리를 적게 사용하도록 설계되었습니다. 패널 자체에는 MySQL도 PHP도 필요하지 않습니다. 설치하려면 RAM이 최소 256 MiB인 VPS가 필요합니다. 실제로 필요한 메모리는 운영하는 웹사이트와 서비스에 따라 달라집니다.

## 아키텍처 개요

패널은 두 개의 개별 부분으로 나뉩니다.

1. **`mpn-web`** — root 권한 없이 실행되며 HTTP(S) 인터페이스만 제공합니다.
2. **`mpn-root`**(헬퍼) — root로 실행되며 실제 시스템 명령(웹사이트 생성, 서비스 설치 등)을 수행합니다.

권한이 필요한 시스템 작업의 경우, 웹 인터페이스가 root 헬퍼에 `ctl.Request`를 보냅니다. 권한을 분리하면 웹 프로세스의 공격 표면이 줄어듭니다.

## 다음 단계

- VPS에 [설치](/install/)하기.
- 관리자 계정을 만들기 위한 [최초 실행 설정](/setup/).
