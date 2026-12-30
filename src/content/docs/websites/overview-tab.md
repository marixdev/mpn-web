---
title: Overview tab
description: Status, PHP/Node.js/Python/Go settings and options for a website.
---

Open a website from the [Websites](/websites/) page to land on the **Overview** tab, the default tab of the website detail page.

## Change the website type

Starting with Mini Panel 1.3.9, administrators can switch an existing website between **PHP**, **Node.js**, **Python**, **Go / Linux binary**, **Static**, and **Reverse proxy**.

1. Open **Websites → your website → Overview** and find **Change website type**.
2. Choose the new type and select **Configure**. Enter the settings for that type, such as a runtime version and entry file or an HTTP(S) upstream.
3. Select **Change website type** to apply the settings.

Install the required runtime and prepare the application files first. If the site uses a custom Nginx configuration, save a copy and reset to the generated configuration before changing the type.

The website keeps its domains, TLS settings, system account, files, databases, and backups. Mini Panel checks that a new Node.js, Python, or Go app answers HTTP before switching Nginx. If conversion fails, the panel attempts to restore the previous configuration. Switching away from Static pauses automatic deployment. You can enable it again from the **Deploy** tab after returning to Static.

## Status information

- **Status**: Running / Stopped (for Node.js, Python and Go. PHP and static sites are always "running" because they are served by the shared nginx/PHP-FPM).
- **Disk usage**: total size of the website's home directory. For very large directories the panel shows "too large to measure quickly" so the page does not hang.
- **SSL certificate**: days remaining, or "No certificate".
- **Latest backup**: time of the most recent successful backup.

## Settings by website type

### PHP

- **PHP version**: switch quickly between installed versions.
- **Common settings**: `memory_limit`, `max_execution_time`, `upload_max_filesize` and similar. The panel limits each website to the supported PHP settings.
- **Other settings**: less common php.ini options, hidden by default.

### Node.js

- **Node.js version**
- **Entry file**: path relative to the document root, e.g. `server.js` or `dist/index.js`.
- **Application port**: leave it empty and the app listens on the Unix socket `/run/mpn-app/<website>/app.sock`, which only Nginx can reach (the default for new websites from 1.2.0). The path is in the `SOCKET` environment variable, and `PORT` holds the same path, so Node.js's `server.listen(process.env.PORT)` keeps working. Enter a port number and the app listens on `127.0.0.1` at `PORT`. On AlmaLinux, Rocky Linux and CentOS Stream apps always use a port.
- **Maximum RAM**: an application that exceeds this limit is stopped and restarted automatically.

### Python

- **Python version**
- **Entry file**: a path, or `-m module_name`. The app runs in the website's own virtualenv (`~/venv`).
- **Application port**: as for Node.js, empty means a Unix socket. A Python app reads the path from `SOCKET`, for example `gunicorn --bind unix:$SOCKET app:app`.

### Go / Linux binary

- Executable path relative to the document root, for example `app`. The application must listen on `127.0.0.1` at the port in the `PORT` environment variable; `HOST` is also set to `127.0.0.1`.
- The panel runs the executable under systemd as the website account, in the document root, without command-line arguments. Nginx proxies HTTP to an automatically allocated TCP port (not a Unix socket).
- The current port is shown in Overview. You can change the executable path and maximum RAM; ensure the new file is executable by the site account.

### Reverse proxy

- **Upstream address**: the HTTP/HTTPS address Nginx forwards requests to.

## Document root

Defaults to `htdocs`. You can switch to a subdirectory, for example `public` for Laravel. The panel creates the directory if it does not exist.

## Applying changes

Click **Save settings**. The panel rebuilds the configuration and validates it before loading. If validation fails (for example `nginx -t` reports an error), the panel **keeps the running configuration** and shows the detailed error, so the website is not interrupted.

## Deleting a website

The **Delete website** section is at the bottom of the tab and requires typing the website name to confirm. By default it only removes the configuration and unregisters the site from the panel. Tick "Also delete the system account, home directory and all files" to remove everything.

## Redis and Memcached per website

From 1.2.7, first install **Redis** or **Memcached** on the **Services** page. Then open a website's **Overview** tab and enable the cache it needs. Choose a memory value between **16 and 2048 MB**; the form defaults to **64 MB**. The panel displays the socket path for the application to use. Your application or plugin must be configured to connect to that socket; enabling a cache does not configure the application's caching automatically.

Each website runs its own instance under its own system account, on a private Unix socket. These are separate instances, not a shared cache exposed on a public TCP port.

Cache processes belong to the same `mpn-bg.slice` as website background workers. Their memory therefore counts toward the combined background-service budget (40% of server RAM by default), rather than providing an additional allowance. MariaDB/MySQL, PostgreSQL and PHP-FPM remain outside that pool. See [Background services](/websites/background/) before sizing caches on a small VPS.

Turn a cache off from the same Overview tab when the site no longer needs it.

## WHOIS and domain expiry

Select **WHOIS** next to **Open website** for registration information published by the registry. When an expiry date is available, the panel shows the remaining days next to the domain and pins a warning at 30 days or fewer. In [Telegram alerts](/notify/), enable **Website** to get reminders at 30, 7, and 1 days and at expiry.

## ionCube compatibility (1.5.0)

Mini Panel 1.5.0 shows ionCube availability when selecting PHP and in Website Overview → PHP Extensions. A loader is staged where available and can be enabled only after compatibility checks; this is not a guarantee for all systems or patched PHP builds. The table is the release-candidate verification matrix, not an upstream vendor support promise. Keep SELinux enforcing. Alpine support remains experimental.

PHP can still be used without ionCube. Select a compatible version if your application requires it. The compatible loader is missing or failed the runtime check.

| Operating system | Architecture | Verified (PHP) | Conditional / pending verification (PHP) | Unavailable (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- No compatible PHP 8.0 loader is bundled.
- No compatible Alpine ARM64 (musl) loader is bundled.
- No compatible Alpine loader for PHP 5.6 or 7.0 is bundled.
- The legacy ARM64 loader is incompatible with enforcing SELinux on EL9/10.

