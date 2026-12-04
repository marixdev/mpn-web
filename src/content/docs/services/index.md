---
title: Services
description: Start, stop, reload and install the components Mini Panel manages.
---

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
