---
title: Pag-install
description: "I-install ang Mini Panel sa isang Debian, Ubuntu, AlmaLinux o Rocky Linux VPS gamit ang isang command, at pagkatapos ay i-update ito nang in place."
---

:::note
Alpine 3.25: patakbuhin ang `apk add curl` kung wala ang curl. Public ang mga website sa IPv4 at IPv6 (80/443) bilang default; payagan ang mga port sa firewall ng provider. Fixed ang panel port 2610. Mag-backup bago mag-update; hindi buong data rollback ang binary rollback. Sinusuportahan ng Alpine ang pag-uninstall ng Mini Panel mula sa Update page o `mpn uninstall`, na may opsyong mag-backup muna ng mga website. I-export nang hiwalay ang email at DNS bago mag-uninstall.
:::

## Suporta at limitasyon ng 1.5.0

- Minimum 256 MiB RAM; 512 MiB ang inirerekomenda. Sa 256 MiB: static, reverse proxy, PHP at SQLite CLI; nakatago ang pamamahala ng database, mabibigat na serbisyo at background app. Hindi opisyal na suportado ang 128 MiB.
- Gumagamit ang Alpine Linux 3.25 (amd64/arm64) ng OpenRC at native musl packages. Nakapirmi ang HTTPS panel sa 2610; public ang website (80/443) bilang default at hiwalay ang SSH/SFTP. Walang MySQL sa Alpine; available ang MariaDB, PostgreSQL at Valkey (Redis protocol) sa full profile.
- Nginx 1.30.9 sa lahat ng pamilya. PageSpeed sa Debian/Ubuntu, EL at Alpine amd64/arm64 na may full memory profile (nominal na 512 MiB pataas); available ang ModSecurity na may OWASP CRS sa tatlong pamilya at awtomatikong ini-install kapag pinagana sa full profile ng Alpine. Panatilihing enforcing ang SELinux.

## Mga Kinakailangan

- Isang VPS na may Debian 12/13, Ubuntu 22.04/24.04/26.04, o AlmaLinux, Rocky Linux, CentOS Stream 9/10; x86_64 o arm64 (aarch64) na arkitektura. Alpine Linux 3.25 (OpenRC, amd64/arm64).
- Hindi bababa sa 256 MiB RAM.
- Root access (o `sudo`).
- Isang pampublikong IP address; opsyonal ang domain name at maaaring idagdag sa ibang pagkakataon.

## Pag-install

Mag-SSH sa VPS bilang root, pagkatapos ay patakbuhin ang:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

Gagawin ng installer ang mga sumusunod:

1. Susuriin ang operating system at arkitektura, at titigil kung hindi ito suportado.
2. I-download ang programang `mpn` mula sa [pinakabagong GitHub release](https://github.com/marixdev/mini-panel/releases/latest) at susuriin ito. Pinagkakatiwalaan lamang ang `SHA256SUMS` kapag na-verify na ang minisign signature nito gamit ang release key (gamit ang `openssl`, walang karagdagang dina-download), pagkatapos ay dapat tumugma ang programa sa SHA-256 nito. Ang nawawala o maling signature, o hindi pagtutugma, ay magpapahinto sa installer at walang mai-install.
3. Nginx 1.30.9 sa lahat ng pamilya. PageSpeed sa Debian/Ubuntu, EL at Alpine amd64/arm64 na may full memory profile (nominal na 512 MiB pataas); available ang ModSecurity na may OWASP CRS sa tatlong pamilya at awtomatikong ini-install kapag pinagana sa full profile ng Alpine. Panatilihing enforcing ang SELinux.
4. I-install ang panel bilang dalawang serbisyo, ang `mpn-web` (walang pribilehiyo, nakikinig sa isang Unix socket na si Nginx lamang ang makakabukas) at ang `mpn-root` (ang pribilehiyadong helper), na may self-signed na TLS certificate upang maghatid ng HTTPS ang panel mula sa simula.
5. Ipi-print ang mga tagubilin at ang **setup link**, sa anyong `https://<your-ip>:2610/setup?t=…`. Ang link ay may dalang one-time key para sa paggawa ng administrator account.

Ilang minuto ang pag-install depende sa bilis ng network.

Bine-verify ng installer ang minisign signature ng SHA256SUMS at checksum ng binary. Opsyonal ang PHP, Node.js at database. PHP 5.6, 7.0–7.4, 8.0–8.5 at Node.js 18/20/22/24/26; mga lumang bersyon para lamang sa compatibility. Website Overview → PHP Extensions: switch kada site; inihahanda ang ionCube kapag compatible at off hanggang i-enable. Hindi maaaring i-toggle ang built-in o unavailable modules.

<span id="installation-statistics"></span>

## Mga istatistika ng pag-install

Pagkatapos ng **matagumpay na bagong pag-install**, nagpapadala ang `install.sh` ng isang HTTPS report sa `https://mpanel.biz/api/installations` upang maipakita ng landing page kung ilang beses na na-install ang Mini Panel. Nagpi-print ang installer ng abiso bago ito ipadala. Hindi binibilang ang mga update, muling pagpapatakbo at nabigong pag-install.

- **Ipinapadala:** isang one-way na identifier, ang pinagmulan nito (`hardware`, `machine` o `random`), ang bersyon ng panel at ang natukoy na platform ng VPS (o `unknown`).
- **Hindi ipinapadala:** ang setup link, mga kredensyal, hostname, mga domain, mga file ng website, nilalaman ng database, ang raw na hardware UUID o `/etc/machine-id`.
- **Binibilang nang isang beses:** ang identifier ay sine-save sa `/var/lib/mpn/install-statistics/` (root lang), kaya binibilang nang isang beses ang isang server kahit magbago ang IP nito.
- **Privacy:** hindi iniimbak o nila-log ang mga raw IP. Isang keyed hash ang itinatago para sa rate limiting at binubura pagkatapos ng 48 oras.
- **Walang epekto sa pag-install:** naghihintay ang request nang hindi hihigit sa tatlong segundo. Kung mabigo ito, nakukumpleto pa rin ang pag-install. Walang paulit-ulit na telemetry o background service.

Ang kabuuan ay pagtatantya ng mga naitalang pag-install, hindi ng mga natatanging user o server: ang muling pag-install o pag-clone ng OS ay maaaring magpabago o magpadoble ng identifier.

### Mga Opsyon

| Variable | Kahulugan |
|---|---|
| `MPN_VERSION` | Mag-install ng nakapirming release, tulad ng `1.0.0`. Ang default ay ang pinakabagong release. |
| `MPN_PANEL_PORT` | HTTPS port ng panel. Ang default ay `2610`. Alpine: 2610. |

Halimbawa:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

Upang basahin ang installer bago ito patakbuhin:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

Hindi nag-i-install ang installer ng programang hindi nito ma-verify. Upang suriin mo mismo ang signature, i-download ang `SHA256SUMS` at `SHA256SUMS.minisig` mula sa release at patakbuhin ang [minisign](https://jedisct1.github.io/minisign/) gamit ang release key:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

Ang trusted comment ng isang mahusay na signature ay nagsasabing `mpn <version>`. Ang key na ito ay ang parehong ginagamit ng `mpn update`.

## AlmaLinux, Rocky Linux at CentOS Stream

Sa mga sistemang ito, may ilang bagay na iba ang ginagawa ng Mini Panel kumpara sa Debian at Ubuntu:

- Ang Nginx 1.30.9 ay galing sa nginx.org repository at naka-lock gamit ang `dnf versionlock`, kaya hindi ito ginagalaw ng `dnf upgrade`.
- Ang PHP 7.4 at mas bago ay galing sa Remi repository (kailangan nito ang EPEL, na binubuksan ng installer). Ang PHP 7.0 hanggang 7.3 at ang ModSecurity module ay binuo ng proyekto at sinuri gamit ang SHA-256.
- Ang MariaDB ay galing sa rpm.mariadb.org at ang MySQL sa repo.mysql.com. Ang bersyon 10 ay may MySQL 8.4 lamang, dahil hindi naglalathala ang repo.mysql.com ng MySQL 8.0 para dito.
- **Nananatiling naka-on ang SELinux.** Nilalagyan ng panel ng label ang mga folder ng website, ang mga log, ang mga socket ng PHP-FPM at ang sarili nitong mga port, kaya hindi na kailangang patayin ang SELinux.
- **Naka-off ang firewalld.** Ang panel ang namamahala sa firewall gamit ang nftables sa pahinang [Firewall](/firewall/).
- Ang PHP 7.0 hanggang 7.3 sa bersyon 10 ay walang `intl` extension.

## Pagkatapos mag-install

1. Buksan ang setup link na ipinrint ng installer at gawin ang administrator account. Tingnan ang [First-run setup](/setup/).
2. Pumunta sa pahinang [Services](/services/) upang mag-install ng PHP, Node.js at database ayon sa kailangan mo.
3. [Magdagdag ng website](/websites/add/), ituro ang domain nito sa IP ng server, pagkatapos ay i-on ang [SSL](/websites/ssl/).

Kung may sariling firewall ang provider ng iyong VPS, buksan ang TCP ports 80 at 443 at ang port ng panel (2610 bilang default).

:::caution
**Hindi** gumagawa ang installer ng administrator account. Bumubukas lamang ang setup page gamit ang link na may dalang key, kaya ang taong nakakaalam ng address ng panel ay hindi pa rin makakagawa ng account. Itago ang link sa iyong sarili at gawin agad ang account. Kung nawala mo ito, mag-sign in sa SSH at patakbuhin ang `mpn web setup-link`.
:::

## Pag-update

Mula sa 1.2.0, nag-a-update ka sa loob ng panel: i-click ang **Update** sa pangunahing menu, pagkatapos ay i-click ang **Check for updates** at pagkatapos ay **Update**. Mula sa terminal, patakbuhin ang:

```bash
mpn update -apply
```

Nag-i-install lamang ang panel ng release kapag tumutugma ang signature nito sa key na nakapaloob sa programa, kaya tinatanggihan ang file na binago sa daan. Ang tumatakbong programa ay itinatago bilang `/usr/local/bin/mpn.prev` at ibinabalik kung hindi sumasagot ang panel pagkatapos ng update. Nagre-restart ang panel habang nag-a-update; i-reload ang pahina pagkalipas ng halos isang minuto.

Ang server na nasa 1.1.x o mas luma ay wala pang command na ito: patakbuhin muli ang install command nang isang beses. Dina-download ng installer ang pinakabagong release, pinapalitan ang mga programang `mpn` at `mpn-cloud` at pinapatakbo ang `mpn panel migrate` upang i-update ang configuration. Pinananatili ang mga website, database at ang administrator account.

## Pag-uninstall

Mula sa 1.2.7, buksan ang pahinang **Update** at piliin ang **Uninstall**. Pumili ng mode at i-type ang hostname ng server upang kumpirmahin:

- **Backup muna:** bina-back up ang bawat website sa `/root/mpn-backups-<time>`, kasama ang backup signing key, bago alisin ang panel at ang mga pinamamahalaan nitong component. Ang nabigong backup ay nagpapahinto sa pag-uninstall bago ang pagbubura.
- **Burahin ang lahat:** inaalis ang panel at ang mga pinamamahalaan nitong component nang hindi gumagawa ng mga backup na ito.

Ito ay pag-alis sa buong server, hindi pag-alis ng isang website o serbisyo lamang. Kopyahin muna sa labas ng VPS ang mahahalagang backup. Hindi magagamit ang panel habang inaalis.

Upang suriin ang plano sa pamamagitan ng SSH nang walang binabago:

```sh
sudo mpn uninstall -mode backup
```

Pagkatapos lamang suriin ang plano, isagawa ito sa pamamagitan ng pagdaragdag ng `-confirm YOUR_HOSTNAME -apply`, at palitan ang `YOUR_HOSTNAME` ng aktwal na hostname ng server. Nilalaktawan ng mode na `all` ang hakbang ng backup.
