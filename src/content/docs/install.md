---
title: Installation
description: "Install Mini Panel on a Debian, Ubuntu, AlmaLinux or Rocky Linux VPS with one command, then update it in place."
---

## Requirements

- A VPS running Debian 12/13, Ubuntu 22.04/24.04/26.04, or AlmaLinux, Rocky Linux, CentOS Stream 9/10; x86_64 or arm64 (aarch64) architecture.
- At least 1 GB RAM.
- Root access (or `sudo`).
- A public IP address; a domain name is optional and can be added later.

## Installing

SSH into the VPS as root, then run:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

The installer will:

1. Check the operating system and architecture, and stop if they aren't supported.
2. Download the `mpn` program from the [latest GitHub release](https://github.com/marixdev/mini-panel/releases/latest) and check it. `SHA256SUMS` is trusted only after its minisign signature is verified with the release key (using `openssl`, nothing extra is downloaded), then the program must match its SHA-256. A missing or wrong signature, or a mismatch, stops the installer and installs nothing.
3. Install Nginx 1.30.7 (a pinned version from nginx.org) with the pagespeed module. The ModSecurity module, built for this exact Nginx, is installed only when you turn on the web application firewall on the [Security](/security/) tab, because it uses more RAM.
4. Install the panel as two services, `mpn-web` (unprivileged, listening on a Unix socket only Nginx can open) and `mpn-root` (the privileged helper), with a self-signed TLS certificate so the panel serves HTTPS from the start.
5. Print instructions and the **setup link**, in the form `https://<your-ip>:2610/setup?t=…`. The link carries a one-time key for creating the administrator account.

Installation takes a few minutes depending on network speed.

The installer does **not** install PHP, Node.js or a database. Pick what your websites need on the [Services](/services/) page after signing in: PHP 7.0 to 8.5, Node.js 18 to 24, MariaDB or MySQL, phpMyAdmin.

<span id="installation-statistics"></span>

## Installation statistics

When a **fresh installation finishes and the setup link is printed**, `install.sh` automatically sends one small HTTPS report to `https://mpanel.biz/api/installations`. There is no on/off setting. Downloading the installer, an installation that fails before this step, an update, or rerunning it on an existing installation does not add a new report. The installer prints a notice before sending it.

The report contains only an application-specific, one-way identifier, its source category (`hardware`, `machine` or `random`), the installed Mini Panel version, and a provider label detected from local hints (or `unknown`). It does not include the setup link/key, administrator credentials, hostname, hosted domains, website files or database contents. It does not send the raw hardware UUID or `/etc/machine-id`. The receiver also records the receipt time.

For deduplication, the installer prefers a valid virtual-machine UUID, otherwise derives an application-specific identifier from `/etc/machine-id`, otherwise creates a random identifier. It saves the chosen identifier locally in `/var/lib/mpn/install-statistics/`, with access restricted to root. The same identifier is counted once, even if the IP changes. Different identifiers may be counted from the same IP, allowing for reassigned and shared addresses.

**This is an estimate of recorded installations, not a count of unique people or guaranteed unique servers.** A hardware UUID may survive an OS reinstall, but this depends on the provider. Reinstalling or cloning an OS can change or duplicate identifiers; a VPS changing owners cannot be reliably detected. A report is not proof of a genuine installation, so deliberate manipulation remains possible. Counting starts when this feature is deployed; earlier installations are not backfilled.

The endpoint sees the connection's IP address. To reduce abuse, it temporarily stores a server-keyed HMAC of the address (IPv6 is grouped by /64), not the raw IP; this pseudonymous value is still a derived identifier. Rate-limit buckets expire after 48 hours and are cleaned by the service. The statistics endpoint does not write request/access logs; infrastructure providers such as Cloudflare may process connection information separately. The server currently accepts up to 60 new IDs per source network per hour and 3,000 per UTC day globally. Excess or failed reports are not included.

The request waits at most three seconds. If the endpoint is unavailable or rejects the report, installation still succeeds and the setup link remains usable. There is no recurring telemetry, background service or automatic reporting retry. No database is installed on the user's VPS for this counter. On the project server, the statistics API stores the records in its own MySQL database. The landing page displays the recorded total, which may be cached for up to five minutes, and hides it if unavailable.


### VPS provider statistics

The same report also includes a normalized VPS platform/provider label, such as `hetzner` or `digitalocean`. Detection reads only existing local cloud-init and DMI hints; it does not contact metadata endpoints, perform an IP lookup, install cloud-init or send the raw hints. Generic names such as QEMU, KVM, Hyper-V, OpenStack or NoCloud are not treated as providers. If there is no supported, specific hint, the value is `unknown`.

This is best-effort platform detection, not verified billing-provider identification: a reseller may use another company's infrastructure. Older reports with no provider are stored as `unknown`; provider names are never invented for them. Provider rankings use recorded reports only, including an unknown category. Historical traffic and test fixtures are not inserted as real installations or provider records.

### Options

| Variable | Meaning |
|---|---|
| `MPN_VERSION` | Install a fixed release, such as `1.0.0`. The default is the latest release. |
| `MPN_PANEL_PORT` | HTTPS port of the panel. The default is `2610`. |

Example:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

To read the installer before running it:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

The installer does not install a program it cannot verify. To check the signature yourself, download `SHA256SUMS` and `SHA256SUMS.minisig` from the release and run [minisign](https://jedisct1.github.io/minisign/) with the release key:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

The trusted comment of a good signature reads `mpn <version>`. This key is the same one `mpn update` uses.

## AlmaLinux, Rocky Linux and CentOS Stream

On these systems Mini Panel does a few things differently from Debian and Ubuntu:

- Nginx 1.30.7 comes from the nginx.org repository and is locked with `dnf versionlock`, so `dnf upgrade` leaves it alone.
- PHP 7.4 and newer come from the Remi repository (it needs EPEL, which the installer turns on). PHP 7.0 to 7.3 and the ModSecurity module are built by the project and checked by SHA-256.
- MariaDB comes from rpm.mariadb.org and MySQL from repo.mysql.com. Version 10 has MySQL 8.4 only, because repo.mysql.com does not publish MySQL 8.0 for it.
- **SELinux stays on.** The panel labels the website folders, the logs, the PHP-FPM sockets and its own ports, so there is no need to turn SELinux off.
- **firewalld is turned off.** The panel manages the firewall with nftables on the [Firewall](/firewall/) page.
- PHP 7.0 to 7.3 on version 10 have no `intl` extension.

## After installing

1. Open the setup link the installer printed and create the administrator account. See [First-run setup](/setup/).
2. Go to the [Services](/services/) page to install PHP, Node.js and a database as you need.
3. [Add a website](/websites/add/), point its domain at the server's IP, then turn on [SSL](/websites/ssl/).

If your VPS provider has its own firewall, open TCP ports 80 and 443 and the panel port (2610 by default).

:::caution
The installer does **not** create an administrator account. The setup page opens only with the link that carries the key, so someone who knows the panel address still cannot create the account. Keep the link to yourself and create the account right away. If you lose it, sign in over SSH and run `mpn web setup-link`.
:::

## Updating

From 1.2.0 you update inside the panel: click **Update** in the main menu, then click **Check for updates** and then **Update**. From a terminal, run:

```bash
mpn update -apply
```

The panel installs a release only when its signature matches the key built into the program, so a file altered on the way is refused. The running program is kept as `/usr/local/bin/mpn.prev` and put back if the panel does not answer after the update. The panel restarts during the update; reload the page after about a minute.

A server on 1.1.x or older does not have this command yet: run the install command once more. The installer downloads the latest release, replaces the `mpn` and `mpn-cloud` programs and runs `mpn panel migrate` to bring the configuration up to date. Websites, databases and the administrator account are kept.
