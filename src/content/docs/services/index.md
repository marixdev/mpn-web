---
title: Services
description: Start, stop, reload and install the components Mini Panel manages.
---

## 1.5.0 support and limits

- Minimum 256 MiB RAM; 512 MiB recommended. At 256 MiB, static/reverse proxy/PHP and the SQLite CLI are available; database management, heavy services and background applications are hidden. 128 MiB is best effort, unsupported.
- Alpine Linux 3.25 (amd64/arm64) uses OpenRC and native musl packages. HTTPS Panel port 2610 is fixed; websites are public by default (80/443), and SSH/SFTP is separate. MySQL is not available on Alpine; MariaDB, PostgreSQL and Valkey (Redis protocol) are available on the full profile.
- Nginx 1.30.9 on all families. PageSpeed is available on Debian/Ubuntu and EL, and on Alpine amd64/arm64 with the full memory profile (nominal 512 MiB or more); ModSecurity is optional. Keep SELinux enforcing.
- PHP 5.6, 7.0–7.4, 8.0–8.5 and Node.js 18/20/22/24/26; old versions are for compatibility only. Website Overview → PHP Extensions offers site-specific switches; ionCube is staged where compatible and is off until enabled. Unavailable and compiled-in modules cannot be toggled.
- SQLite is optional and has no daemon. Install SQLite in Services; on the full profile, Websites → Databases can create, delete and manage site-owned files outside the public web root. The native manager edits rows and tables, imports/exports JSON, CSV and literal INSERT SQL (100 rows / 64 KiB per import; paginated export). SQL cannot run arbitrary commands or restore a complete dump. Use signed backups for full database recovery.

![The Services page](../../../assets/screenshots/en/services.png)

The **Services** page lists what Mini Panel manages on the server. Installed components can be started, stopped or reloaded right here. Components that are not installed can be installed with one button.

## Service groups

- **Background services**: the web server, security and mail server programs. The mail suite and fail2ban are installed from their own pages.
- **Database servers**: MariaDB or MySQL (one of these), with optional PostgreSQL alongside them. Choose the version before installing.
- **PHP versions**: install more when a website needs them. A version runs only when a website uses it, so a freshly installed version shows as stopped.
- **Node.js versions**: installed into `/opt/node`. A Node website picks its version at creation or in its settings.
- **Tools**: phpMyAdmin, opened from the button in each website's [Databases](/websites/databases/) tab. From 1.2.0, installing MariaDB or MySQL also installs phpMyAdmin.

## States and actions

States: **Not installed**, **Installed**, **Running**, **Stopped**, **Failed**.

- **Reload**: re-reads configuration without dropping existing connections.
- **Restart**: stops then starts again.
- **Stop**: websites using the service will not work properly until it is started again. The panel asks for confirmation.
- **Install**: can take a few minutes, so do not close the page.
- **Remove**: see below.

The panel, SSH and the firewall are not in this list, because stopping them would cut your access.

## PostgreSQL and caching (1.2.7)

Install PostgreSQL 17 or 18 from the PGDG repositories alongside MariaDB or MySQL. Adminer is installed with PostgreSQL; phpMyAdmin is installed with MariaDB/MySQL. Open either from the website's [Databases](/websites/databases/) tab.

Install Redis or Memcached here, then enable a separate instance for each website on its [Overview](/websites/overview-tab/) tab. The packages alone do not enable caching for every website.

### Older PHP with MySQL 8

Installing PHP 7.3 or older enables MySQL's legacy password plugin in `99-mpn_legacy.cnf` and restarts MySQL. If startup fails, the panel removes that file and starts MySQL again. Existing database users keep their stronger authentication until their password is reset from the Databases tab or `mpn db passwd`; that reset moves them to the legacy plugin. Use this compatibility path only for applications that need it.

## Removing services

PHP and Node.js versions, fail2ban, Redis, Memcached and PostgreSQL can be removed from this page when not in use. Type the name to confirm. Move websites off an in-use runtime, disable their cache instances, or remove their PostgreSQL databases before removing the corresponding component.

phpMyAdmin and Adminer have no separate Remove button; they belong to their database server. MariaDB, MySQL and mail services cannot be removed here. Removing the entire panel is a separate operation: see [Uninstalling](/install/#uninstalling). Removals are recorded in the [activity log](/activity/).
