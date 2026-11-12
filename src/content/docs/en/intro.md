---
title: Introduction
description: What Mini Panel is and who it's for.
---

Mini Panel (`mpn`) is a web server admin panel written in Go, shipped as a single binary. It's built for low-spec VPS machines (starting at 1 GB RAM), with no containers and no runtime dependency other than itself.

## What Mini Panel manages

- **Websites**: PHP, Node.js, Python, static, reverse proxy — each type has its own settings tab.
- **Databases**: MariaDB or MySQL, each database with its own dedicated user.
- **Email**: Postfix + Dovecot + OpenDKIM, with per-domain webmail.
- **SSL**: Let's Encrypt with automatic renewal, or your own certificate.
- **Backups**: nightly automatic backups, latest 7 kept, with Google Drive sync.
- **Firewall**: nftables-based, designed to never lock you out of SSH or the panel.
- **Security**: ModSecurity + OWASP CRS, fail2ban against password guessing.
- **Monitoring**: CPU, memory, disk and network in real time.

## What Mini Panel is for

Mini Panel is for people who run one or a few small VPS machines themselves and want to host websites, databases and email on them without typing commands for every task. The panel handles the everyday work: creating websites, issuing SSL certificates, backups, opening firewall ports and reading logs.

The panel keeps its own footprint as small as possible, so memory and CPU go to the websites. It needs no MySQL or PHP to run itself. The whole panel is one Go binary using under 50 MB of RAM, so it runs comfortably on a 1 GB VPS.

## Architecture overview

The panel is split into two separate parts:

1. **`mpn-web`** — runs without root privileges, serves the HTTP(S) interface only.
2. **`mpn-root`** (helper) — runs as root, executes the real system commands (creating websites, installing services...).

The web interface never touches the machine directly: every change goes through a `ctl.Request` sent to the root helper, which reduces the attack surface if the web interface itself is ever compromised.

## Next steps

- [Install](/en/install/) on your VPS.
- [First-run setup](/en/setup/) to create the administrator account.
