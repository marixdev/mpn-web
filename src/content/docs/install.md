---
title: Installation
description: "Install Mini Panel on a Debian, Ubuntu, AlmaLinux or Rocky Linux VPS with one command, then update it in place."
---

:::note
Alpine 3.25: install `curl` with `apk add curl` if needed. Websites are public by default on IPv4 and IPv6 (80/443); allow those ports in the provider firewall. The panel port is fixed at 2610. Back up before upgrading; binary rollback is not a full data rollback. Alpine supports uninstalling Mini Panel from the Update page or with `mpn uninstall`, with a website-backup option. Export mail and DNS separately before uninstalling.
:::

## 1.5.0 support and limits

- Minimum 256 MiB RAM; 512 MiB recommended. At 256 MiB, static/reverse proxy/PHP and the SQLite CLI are available; database management, heavy services and background applications are hidden. 128 MiB is best effort, unsupported.
- Alpine Linux 3.25 (amd64/arm64) uses OpenRC and native musl packages. HTTPS Panel port 2610 is fixed; websites are public by default (80/443), and SSH/SFTP is separate. MySQL is not available on Alpine; MariaDB, PostgreSQL and Valkey (Redis protocol) are available on the full profile.
- Fixed RAM detection on systemd: per-process memory limits no longer hide features on otherwise sufficiently sized VPSs.
- Nginx 1.30.9 on all families. PageSpeed is available on Debian/Ubuntu and EL, and on Alpine amd64/arm64 with the full memory profile (nominal 512 MiB or more); ModSecurity with OWASP CRS is available on all three OS families. On Alpine's full memory profile it installs the verified native module automatically when Detection or Blocking is selected, and stays unloaded when off. Keep SELinux enforcing.

## Requirements

- A VPS running Debian 12/13, Ubuntu 22.04/24.04/26.04, or AlmaLinux, Rocky Linux, CentOS Stream 9/10; x86_64 or arm64 (aarch64) architecture. Alpine Linux 3.25 (OpenRC, amd64/arm64).
- At least 256 MiB RAM.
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
3. Nginx 1.30.9 on all families. PageSpeed is available on Debian/Ubuntu and EL, and on Alpine amd64/arm64 with the full memory profile (nominal 512 MiB or more); ModSecurity with OWASP CRS is available on all three OS families. On Alpine's full memory profile it installs the verified native module automatically when Detection or Blocking is selected, and stays unloaded when off. Keep SELinux enforcing.
4. Install the panel as two services, `mpn-web` (unprivileged, listening on a Unix socket only Nginx can open) and `mpn-root` (the privileged helper), with a self-signed TLS certificate so the panel serves HTTPS from the start.
5. Print instructions and the **setup link**, in the form `https://<your-ip>:2610/setup?t=…`. The link carries a one-time key for creating the administrator account.

Installation takes a few minutes depending on network speed.

The installer verifies the minisign signature of SHA256SUMS and the program checksum. PHP, Node.js and databases are optional. PHP 5.6, 7.0–7.4, 8.0–8.5 and Node.js 18/20/22/24/26; old versions are for compatibility only. Website Overview → PHP Extensions offers site-specific switches; ionCube is staged where compatible and is off until enabled. Unavailable and compiled-in modules cannot be toggled.

<span id="installation-statistics"></span>

## Installation statistics

After a **fresh installation succeeds**, `install.sh` sends one HTTPS report to `https://mpanel.biz/api/installations` so the landing page can show how many times Mini Panel has been installed. The installer prints a notice before sending it. Updates, reruns and failed installations are not counted.

- **Sent:** a one-way identifier, its source (`hardware`, `machine` or `random`), the panel version and the detected VPS platform (or `unknown`).
- **Not sent:** the setup link, credentials, hostname, domains, website files, database contents, the raw hardware UUID or `/etc/machine-id`.
- **Counted once:** the identifier is saved in `/var/lib/mpn/install-statistics/` (root only), so a server is counted once even if its IP changes.
- **Privacy:** raw IPs are not stored or logged. A keyed hash is kept for rate limiting and deleted after 48 hours.
- **No impact on installation:** the request waits at most three seconds. If it fails, installation still completes. There is no recurring telemetry or background service.

The total is an estimate of recorded installations, not of unique users or servers: reinstalling or cloning an OS can change or duplicate the identifier.

### Options

| Variable | Meaning |
|---|---|
| `MPN_VERSION` | Install a fixed release, such as `1.0.0`. The default is the latest release. |
| `MPN_PANEL_PORT` | HTTPS port of the panel. The default is `2610`. Alpine: 2610. |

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

- Nginx 1.30.9 comes from the nginx.org repository and is locked with `dnf versionlock`, so `dnf upgrade` leaves it alone.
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

## Uninstalling

From 1.2.7, open the **Update** page and choose **Uninstall**. Select a mode and type the server's hostname to confirm:

- **Backup first:** backs up every website into `/root/mpn-backups-<time>`, together with the backup signing key, before removing the panel and its managed components. A failed backup stops the uninstall before deletion.
- **Delete everything:** removes the panel and its managed components without creating these backups.

This is a server-wide removal, not the removal of a single website or service. Copy important backups off the VPS beforehand. The panel becomes unavailable during removal.

To inspect the plan over SSH without changing anything:

```sh
sudo mpn uninstall -mode backup
```

Only after reviewing the plan, execute it by adding `-confirm YOUR_HOSTNAME -apply`, replacing `YOUR_HOSTNAME` with the server's actual hostname. The `all` mode skips the backup step.
