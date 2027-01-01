---
title: 백업
description: 야간 백업과 수동 백업, 보관할 사본 수, 복원 방법, 그리고 백업을 서버 밖의 Google Drive, S3, B2, SFTP 등 50여 개 스토리지 제공업체로 복사하는 방법을 설명합니다.
---

## 1.5.0 지원 및 제한

- 백업에 WAL 일관성 SQLite 스냅샷이 포함되며 기존 ID를 덮어쓰지 않고 복원합니다. Alpine DNS Agent는 별도 OpenRC 서비스로 실행; 권한 DNS는 TCP/UDP 53 필요.

**백업** 탭에서는 웹사이트의 파일과 데이터베이스 백업을 관리합니다.

## 자동 백업

매일 밤 약 03:30에 각 웹사이트가 백업됩니다. 백업은 이 서버(`/var/backups/mpn`)에 저장되므로 **서버를 잃어버리면 보호되지 않습니다**. 아래의 [오프사이트 백업](#off-site-backup)을 켜 두세요.

## 보관할 백업 수

**보관할 백업 수** 카드에서는 웹사이트의 최신 백업을 몇 개까지 보관할지 1에서 365 사이로 설정합니다. 변경하지 않으면 7입니다.

- 야간 백업, **백업**으로 만든 백업, 오프사이트 스토리지로의 복사 모두 이 개수만큼 보관합니다.
- 더 작은 숫자로 바꾸면 그 웹사이트의 오래된 백업이 즉시 삭제됩니다.
- 웹사이트마다 각자의 숫자를 가집니다.

SSH에서: `mpn backup keep -site NAME -n 3 -apply` (`-n`을 생략하면 현재 숫자를 보여 줍니다).

## 이 서버에 보관

웹사이트에 [오프사이트 백업](#off-site-backup)이 켜져 있으면, 카드에 **이 서버에 보관** 항목도 표시됩니다. 값은 0부터 위에서 정한 숫자까지입니다. 이 값을 넘는 백업은 서버에서 삭제되지만, 각 백업의 스토리지 사본을 전체 검증한 뒤에만 삭제됩니다. 검증할 수 없는 백업은 그대로 남습니다. 스토리지에는 여전히 전체 개수가 보관됩니다.

- 숫자를 저장하면 즉시 복사가 시작되므로, 오래된 백업은 다음 날 밤이 아니라 몇 분 안에 삭제됩니다. 페이지는 자동으로 새로 고쳐지지 않으니 직접 다시 불러오세요.
- 0이면 복사에 걸리는 시간보다 오래 서버에 보관하는 백업이 없습니다. 복사에 실패한 백업은 서버에 남습니다.
- 이미 복사가 진행 중이면 숫자는 저장되고, 오래된 백업은 다음 복사가 끝난 뒤에 삭제됩니다.

SSH에서: `mpn backup local -site NAME -n 2 -apply` (`-n`을 생략하면 현재 숫자를 보여 줍니다). 오프사이트 복사가 켜져 있는 웹사이트에서만 동작합니다.

## 백업 목록

각 행에는 **시간**, **상태**(완료 / 불완전 / 읽을 수 없음), **내용**(파일, DB), **크기**가 표시됩니다.

## 지금 백업

**지금 백업** 섹션에서 **백업**을 클릭하면 수동 사본을 만듭니다. 예를 들어 WordPress를 업데이트하기 전에 사용하세요.

## 복원

원하는 사본에서 **복원**을 클릭한 다음 파일, 데이터베이스 또는 둘 다를 선택합니다.

:::caution
복원하면 서버의 일치하는 파일과 데이터베이스 테이블이 백업된 버전으로 바뀝니다. 백업 이후에 만들어진 파일과 테이블은 그대로 남습니다. 현재 상태가 중요하다면 먼저 새 백업을 만드세요.
:::

## 오프사이트 백업

매일 밤 백업이 끝나면 새 사본이 선택한 스토리지로 전송되므로, 서버에 장애가 생겨도 백업이 보존됩니다. 연결은 모든 웹사이트가 공유하며, 복사는 웹사이트마다 따로 켜고 끕니다.

### 스토리지 제공업체

**스토리지 선택** 목록에는 검색창이 있습니다. 다음 항목을 제공합니다.

| 스토리지 | 필요한 정보 |
|---|---|
| **Google Drive** | Google Cloud Console에서 발급한 Client ID와 Client secret. [Google Drive](#google-drive)를 참고하세요. |
| **Google Drive (rclone token)** | 내 컴퓨터에서 `rclone authorize "drive"`로 만든 토큰. [토큰 받기](#getting-a-token-with-rclone-authorize)를 참고하세요. |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, 기타 S3) | 액세스 키 ID, 시크릿 액세스 키, 버킷. 엔드포인트와 리전은 제공업체에 따라 다릅니다. Cloudflare R2의 엔드포인트는 `https://<account id>.r2.cloudflarestorage.com`입니다. |
| **Backblaze B2** | 키 ID와 애플리케이션 키(가능하면 버킷 하나로 제한). 버킷이 미리 있어야 합니다. |
| **SFTP** | 호스트, 포트, 사용자, 비밀번호 또는 암호문이 없는 개인 키, 그리고 `ssh-ed25519 AAAA…` 형식의 **호스트 키**(신뢰할 수 있는 컴퓨터에서 `ssh-keyscan -t ed25519 <host>`로 얻습니다). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | WebDAV 주소와 계정. Nextcloud의 주소는 `https://<host>/remote.php/dav/files/<user>/`이며, 앱 비밀번호를 사용하세요. |
| **FTP** | 호스트, 포트, 사용자, 비밀번호. TLS(FTPS)는 기본으로 켜져 있습니다. FTP 서버가 TLS를 지원하지 않을 때만 끄세요. 끄면 비밀번호와 데이터가 암호화되지 않은 채 네트워크를 지나갑니다. |

목록에는 rclone이 지원하는 다른 스토리지도 있습니다. 해당 스토리지의 입력란은 rclone 자체 옵션이며 영어로 표시됩니다.

- **브라우저로 로그인** ([스토리지에 로그인](#signing-in-to-a-storage) 참고): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **키, 계정 또는 주소**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (및 Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (Windows 공유, NAS), Hadoop HDFS.

### 연결하기

1. **백업** 탭의 **오프사이트 백업** 카드에서 **스토리지 선택** 아래의 유형을 고르고 입력란을 채웁니다. **스토리지 내 폴더**는 선택 사항이며, 백업을 `server1`처럼 별도의 폴더에 넣습니다.
2. **연결 및 테스트**를 클릭합니다. 패널이 작은 파일을 쓰고, 다시 읽고, 삭제합니다. 세 단계가 모두 성공해야 연결이 저장됩니다. 하나라도 실패하면 어느 단계에서 실패했는지 알려 주고 아무것도 저장하지 않습니다.
3. 각 웹사이트에서 **복사 켜기**를 클릭합니다. **지금 복사**를 클릭하면 백그라운드에서 복사를 한 번 실행할 수도 있습니다.

백업은 `mpn-backups/<website>/<time>/` 아래에 저장됩니다. 스토리지에는 웹사이트의 [보관할 백업 수](#backups-to-keep)만큼 사본이 보관되고 그보다 오래된 것은 삭제됩니다. 중간에 끊긴 복사는 다음번에 빠진 부분부터 이어집니다.

### 스토리지에 로그인

브라우저로 로그인하는 스토리지(Google Drive, OneDrive, Dropbox, Box, pCloud 및 위 목록의 나머지)는 해당 항목을 선택하고 **… 에 로그인**을 클릭합니다. 내 컴퓨터에 설치할 것은 없습니다.

1. 패널이 보여 주는 링크를 클릭하고 접근을 허용합니다.
2. 이후 스토리지가 코드를 보여 주거나, 브라우저에 연결할 수 없다는 페이지(`localhost:53682`)가 나타납니다. 정상적인 동작입니다. 코드 또는 주소 표시줄의 전체 주소를 복사합니다.
3. 패널에 붙여넣고 **연결**을 클릭합니다. 패널이 작은 파일로 스토리지를 테스트합니다.

로그인은 패널에 표시된 시간까지 완료할 수 있으며 취소할 수 있습니다. **내 앱 사용**을 선택하면 직접 만든 클라이언트 ID와 시크릿을 입력합니다. 선택하지 않으면 모든 rclone 사용자가 함께 쓰는 rclone의 앱으로 로그인하며, 제공업체가 속도를 제한할 수 있습니다.

특정 스토리지에서 이 방법이 되지 않으면, 아래 설명대로 내 컴퓨터에서 토큰을 만들어 붙여넣으세요.

### rclone authorize로 토큰 받기

대부분은 위의 로그인으로 충분합니다. 토큰 방식을 선호하거나 로그인이 되지 않을 때 토큰을 사용하세요. 브라우저로 로그인하는 스토리지(토큰을 사용하는 Google Drive, OneDrive, Dropbox, Box, pCloud…)는 내 컴퓨터에서 [rclone](https://rclone.org/downloads/)으로 토큰을 만들어야 합니다. 서버에는 설치할 것이 없습니다.

아래 명령은 `drive`(Google Drive)를 사용합니다. 다른 스토리지는 해당 유형으로 바꿔 넣으세요.

| 스토리지 | 유형 |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. 내 컴퓨터용 rclone을 다운로드하고 압축을 풉니다.**

| 시스템 | 다운로드 |
|---|---|
| Windows (64비트) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64비트) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64비트) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. 압축을 푼 폴더에서 터미널을 열고 rclone authorize를 실행합니다.**

- **Windows**: `rclone.exe`가 있는 폴더를 열고 주소 표시줄을 클릭한 다음 `cmd`를 입력하고 Enter를 누릅니다. 그 폴더에서 명령 프롬프트가 열립니다. 다음을 실행합니다.

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: 터미널에서 폴더로 이동합니다(`cd `를 입력하고 폴더를 창으로 끌어다 놓은 뒤 Enter). 처음 한 번은 다운로드 격리 속성을 제거한 다음 rclone을 실행합니다.

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: 터미널에서 압축을 푼 폴더로 이동해 실행합니다.

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Homebrew(macOS)나 패키지 관리자로 rclone을 설치해도 됩니다(`brew install rclone` 또는 `sudo -v ; curl https://rclone.org/install.sh | sudo bash`). 설치 후에는 어디서든 `rclone authorize "drive"`를 실행할 수 있습니다.

**3. 브라우저에서 접근을 허용합니다.**

rclone이 브라우저를 엽니다. 백업을 보관할 계정으로 로그인하고 **허용**을 클릭합니다. 그러면 브라우저에 `http://127.0.0.1:53682/` 주소로 *Success!*가 표시됩니다. 브라우저가 열리지 않으면 터미널에 표시된 `http://127.0.0.1:53682/auth?state=…` 링크를 같은 컴퓨터의 브라우저에 복사해 여세요. 토큰이 출력될 때까지 터미널을 닫지 마세요.

**4. 토큰을 복사합니다.**

터미널에 다음이 출력됩니다.

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

`{`부터 `}`까지의 JSON을 복사합니다. 화살표 줄까지 함께 복사해도 됩니다. 패널이 제거합니다.

**5. 패널에 붙여넣습니다.**

**스토리지 선택**에서 **Google Drive (rclone token)**을 열고, **OAuth Access Token as a JSON blob**(`token` 필드)에 JSON을 붙여넣습니다. 다른 입력란은 비워 두고 **연결 및 테스트**를 클릭합니다.

:::note
- **Google Application Client Id**와 **Client Secret**을 비워 두면 rclone의 공유 키를 사용합니다. 동작은 하지만 Google이 모든 rclone 사용자의 속도를 합쳐서 제한하므로 큰 백업은 느릴 수 있습니다. 최대 속도를 원하면 [나만의 클라이언트 ID를 만들고](https://rclone.org/drive/#making-your-own-client-id) `rclone authorize "drive" "<client id>" "<client secret>"`를 실행한 뒤, 같은 ID와 시크릿을 패널에도 입력하세요.
- `rclone authorize "drive"`로 만든 토큰은 Drive 전체에 접근할 수 있습니다. 패널이 자신의 파일만 볼 수 있게 하려면 [나만의 OAuth 클라이언트](#google-drive)를 사용하세요.
- 토큰은 계정의 열쇠입니다. 다른 사람에게 보내지 마세요. 패널은 root만 읽을 수 있는 파일에 토큰을 보관합니다.
:::

### Google Drive

Google Drive를 연결하는 방법은 두 가지입니다.

- **토큰 사용** (위 참고): 가장 빠르며 Google에서 따로 설정할 것이 없습니다.
- **나만의 OAuth 클라이언트 사용**: 패널이 `drive.file` 범위만 요청하므로 패널이 만든 파일만 볼 수 있습니다.

나만의 OAuth 클라이언트를 사용하려면:

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트를 만들거나 기존 프로젝트를 고릅니다.
2. **APIs & Services → Library**: **Google Drive API**를 검색하고 **Enable**을 클릭합니다.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): **External**을 선택하고 앱 이름과 이메일을 입력합니다. **Audience**에서 내 Google 계정을 **Test user**로 추가합니다(또는 **Publish app**을 클릭).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**에서 유형을 **TVs and Limited Input devices**로 선택합니다. **Client ID**와 **Client secret**을 복사합니다.
5. 패널에서 **Google Drive**("rclone token"이 붙지 않은 항목)를 열고 두 값을 입력한 뒤 **Google Drive 연결**을 클릭합니다.
6. 표시된 주소를 열고 Google에 로그인해 코드를 입력한 다음, 패널로 돌아와 **접근을 허용했습니다**를 클릭합니다.

:::note
앱이 **Testing** 상태인 동안에는 Google이 7일 후에 로그인을 종료하고, 복사가 멈추면서 다시 연결하라는 메시지가 표시됩니다. 이를 피하려면 앱을 게시(3단계)하세요. 나만 사용하는 앱은 Google의 검증이 필요 없습니다.
:::

### 오프사이트 스토리지에서 복원

**스토리지의 백업 보기**를 클릭해 웹사이트의 사본 목록을 확인한 다음, 필요한 사본에서 **서버로 다운로드**를 클릭합니다. 다운로드는 백그라운드에서 실행됩니다. 패널은 모든 파일을 검사하고, 이 머신이 서명한 백업만 받아들입니다(아래 참고). 다운로드가 끝나면 탭 맨 위의 목록에서 다른 백업과 똑같이 복원하세요.

### 백업 서명

1.2.0부터 각 백업의 MANIFEST에는 모든 파일의 SHA-256과, 머신 고유 키 `/etc/mpn/backup.key`(root만 읽기 가능)로 만든 HMAC 서명이 기록됩니다. 스토리지를 변경할 수 있는 사람이라도 위조한 백업을 서버에 끼워 넣을 수 없습니다.

:::caution
1.1.x 이하에서 만든 백업은 서명되어 있지 않으므로 오프사이트 스토리지에서 다운로드할 수 없습니다. 서버에 있는 사본은 이전과 같이 복원됩니다. 새 서버로 옮길 때 이전 사본을 거기서 다운로드하려면 `/etc/mpn/backup.key`도 함께 복사하세요.
:::

:::note
백업에는 데이터베이스와 파일이 모두 들어 있으므로 신뢰할 수 있는 스토리지에만 복사하세요. 스토리지 자격 증명은 root만 읽을 수 있습니다.
:::

**연결 해제**를 클릭하면 서버에서 스토리지 자격 증명이 삭제됩니다(나만의 OAuth 클라이언트를 쓰는 Google Drive의 경우 Google에서 접근 권한도 취소됩니다). 이미 스토리지에 있는 사본은 그대로 남습니다. 이 설정은 모든 웹사이트에 적용됩니다.

## PostgreSQL 데이터베이스

1.2.7부터 웹사이트 백업은 PostgreSQL 데이터베이스도 `pg_dump`로 덤프하고 `psql`로 복원합니다. 데이터베이스에 기록된 엔진에 따라 사용하는 도구가 정해집니다. 해당 데이터베이스 엔진이 설치된 서버로 복원하세요. PostgreSQL 데이터를 MySQL로, 또는 그 반대로 변환하지는 않습니다.
