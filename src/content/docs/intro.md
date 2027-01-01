---
title: Introduction
description: "What Mini Panel is: a lightweight VPS control panel in one Go binary for websites, databases, email, SSL and backups."
---

## 1.5.0 support and limits

- Minimum 256 MiB RAM; 512 MiB recommended. At 256 MiB, static/reverse proxy/PHP and the SQLite CLI are available; database management, heavy services and background applications are hidden. 128 MiB is best effort, unsupported.
- Alpine Linux 3.25 (amd64/arm64) uses OpenRC and native musl packages. HTTPS Panel port 2610 is fixed; public website access (80/443) is opt-in, and SSH/SFTP is separate. MySQL and PageSpeed are not available on Alpine; MariaDB, PostgreSQL and Valkey (Redis protocol) are available on the full profile.

Mini Panel (`mpn`) is a web server admin panel written in Go, shipped as a single binary. It's built for low-spec VPS machines (starting at 256 MiB RAM), without requiring containers or a separate Go runtime.

## What Mini Panel manages

- **Websites**: PHP, Node.js, Python, Go / Linux binary, static, reverse proxy — each type has its own settings tab.
- **Databases**: MariaDB, MySQL or PostgreSQL, with a dedicated account for each database and browser access through phpMyAdmin or Adminer.
- **Redis / Memcached**: Redis and Memcached with private sockets, separate site users and configurable memory limits.
- **Email**: Postfix + Dovecot + OpenDKIM, with per-domain webmail.
- **SSL**: Let's Encrypt with automatic renewal, or your own certificate.
- **Backups**: nightly automatic backups, latest 7 kept, copied off-site to Google Drive, S3, Backblaze B2, SFTP, WebDAV or FTP.
- **Firewall**: uses nftables and keeps the SSH and panel ports open in its default rules.
- **Security**: ModSecurity and fail2ban, plus optional YARA scans that report suspicious PHP and JavaScript without deleting files.
- **Monitoring**: CPU, memory, disk and network in real time.

## What Mini Panel is for

Mini Panel is for people who run one or a few small VPS machines themselves and want to host websites, databases and email on them without typing commands for every task. The panel handles the everyday work: creating websites, issuing SSL certificates, backups, opening firewall ports and reading logs.

Mini Panel is designed to use little memory. The panel itself needs neither MySQL nor PHP. Installation requires a VPS with at least 256 MiB of RAM. Actual memory needs depend on the websites and services you run.

## Architecture overview

The panel is split into two separate parts:

1. **`mpn-web`** — runs without root privileges, serves the HTTP(S) interface only.
2. **`mpn-root`** (helper) — runs as root, executes the real system commands (creating websites, installing services...).

For privileged system operations, the web interface sends a `ctl.Request` to the root helper. Separating privileges reduces the web process’s attack surface.

## Next steps

- [Install](/install/) on your VPS.
- [First-run setup](/setup/) to create the administrator account.
