---
title: WordPress 및 PHP 애플리케이션
description: WordPress 또는 PHP 프레임워크를 설치하고 플러그인, 테마, 업데이트를 관리합니다.
---

:::note
Alpine의 전체 메모리 프로필(정격 512 MiB 이상)은 네이티브 PHP 8.3–8.5 및 Nginx에서 WordPress 관리자와 원클릭 PHP 앱(WordPress, Laravel, CodeIgniter, CakePHP, Yii, phpBB)을 지원합니다. Composer 기반 앱에는 1 GiB를 권장합니다. 이러한 설치기는 소스에서 빌드한 구형 PHP 및 Apache 하이브리드를 지원하지 않습니다. SSH/SFTP는 사이트별로 별도 활성화합니다.
:::

## 애플리케이션 설치

PHP 웹사이트의 경우, 웹사이트를 만들 때([웹사이트 추가](/websites/add/)) 또는 나중에 개요 탭에서 패널이 다운로드하고 구성할 애플리케이션을 선택할 수 있습니다.

| 코드 | 문서 루트 | 비고 |
|---|---|---|
| **WordPress** | `htdocs` | 관리를 위한 **WordPress** 탭을 추가합니다 |
| **Laravel** | `public` | `.env`와 데이터베이스를 생성합니다 |
| **CodeIgniter 4** | `public` | `.env`와 데이터베이스를 생성합니다 |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | 프로덕션 모드로 실행됩니다 |
| **phpBB** | `htdocs` | 포럼. 데이터베이스를 생성하며, phpBB 설치 프로그램에서 마무리합니다(아래 참조) |

각 애플리케이션에는 최소 PHP 버전이 필요합니다. 웹사이트가 이전 버전의 PHP를 사용하는 경우 패널이 이를 알려 주며, 개요 탭에서 버전을 변경할 수 있습니다.

- 웹 디렉터리는 **비어 있어야** 합니다. 패널은 사용자의 파일을 덮어쓰지 않습니다.
- 코드는 공식 소스에서 다운로드되며 체크섬으로 검증됩니다.
- WordPress의 경우 제목, 관리자 이름, 이메일, 언어를 입력합니다. 관리자 비밀번호는 무작위로 생성되며 결과 페이지에 **한 번만** 표시됩니다. 설치에는 1분에서 몇 분 정도 걸립니다.
- 설치에 실패하면 패널이 다운로드한 항목을 정리하고, 웹사이트는 그대로 유지되며, 개요 탭에서 다시 시도할 수 있습니다.

직접 코드를 업로드하려면 "비어 있음, 내 코드를 직접 업로드하겠습니다"를 선택한 다음 SFTP 또는 파일 탭을 통해 업로드하세요.

## phpBB

패널은 phpbb.com에서 phpBB 3.3.19를 다운로드하고 SHA-256을 확인한 다음, 데이터베이스를 생성하고 phpBB에 맞춘 nginx 구성을 작성합니다. 이 구성에는 `app.php`를 통한 깔끔한 URL, PATH_INFO가 포함되며, `config`, `cache`, `files`, `includes`, `store`, `vendor` 폴더는 방문자의 접근이 차단됩니다.

phpBB는 자체 설치 프로그램에서 설정되므로, 패널은 WordPress보다 한 단계 앞에서 멈춥니다.

1. 결과 페이지에 데이터베이스 이름, 사용자, 비밀번호가 표시됩니다. 이를 저장해 두세요.
2. `http://your-domain/install/`을 엽니다. 데이터베이스 단계에서 **MySQL with MySQLi**를 선택하고, 서버는 `localhost`, 포트는 비워 두며, 이름, 사용자, 비밀번호는 결과 페이지의 값을 입력합니다.
3. 설치 프로그램을 끝내고 관리자를 만듭니다.

관리자가 생성된 후 1분 이내에 패널이 nginx에서 `/install/` location을 제거하고 `install` 폴더를 삭제합니다. 그때까지 개요 탭에는 설치 프로그램으로 가는 링크가 표시됩니다.

## WordPress 탭

패널이 WordPress를 설치한 웹사이트에서만 사용할 수 있습니다. 패널은 웹사이트 자체 계정으로 WP-CLI를 실행하므로 파일은 항상 올바른 소유자를 유지합니다. 업데이트하기 전에 [백업](/websites/backups/)하세요.

- **버전**, 주소, **Open wp-admin** 링크. 더 새로운 릴리스가 있으면 **Update to x.y.z** 버튼이 나타납니다.
- **플러그인 또는 테마 설치**: wordpress.org에서 검색한 후 **Install**을 클릭하거나, `contact-form-7`처럼 패키지 이름(슬러그)을 입력합니다. wordpress.org에서만 설치합니다.
- 설치된 **Plugins** 및 **Themes**: 버전과 상태를 확인하고 **Activate / Deactivate / Update / Delete**를 사용할 수 있습니다. 삭제하면 해당 항목의 파일도 함께 제거됩니다.
