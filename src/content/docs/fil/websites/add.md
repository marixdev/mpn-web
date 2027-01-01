---
title: Pagdaragdag ng website
description: Gumawa ng bagong website, piliin ang uri nito at ang mga pangunahing setting.
---

## Suporta at limitasyon ng 1.5.0

- Minimum 256 MiB RAM; 512 MiB ang inirerekomenda. Sa 256 MiB: static, reverse proxy, PHP at SQLite CLI; nakatago ang pamamahala ng database, mabibigat na serbisyo at background app. Hindi opisyal na suportado ang 128 MiB.
- Gumagamit ang Alpine Linux 3.25 (amd64/arm64) ng OpenRC at native musl packages. Nakapirmi ang HTTPS panel sa 2610; public ang website (80/443) bilang default at hiwalay ang SSH/SFTP. Walang MySQL o PageSpeed sa Alpine; available ang MariaDB, PostgreSQL at Valkey (Redis protocol) sa full profile.
- PHP 5.6, 7.0–7.4, 8.0–8.5 at Node.js 18/20/22/24/26; mga lumang bersyon para lamang sa compatibility. Website Overview → PHP Extensions: switch kada site; inihahanda ang ionCube kapag compatible at off hanggang i-enable. Hindi maaaring i-toggle ang built-in o unavailable modules.

Mula sa pahina ng [Websites](/websites/), mag-scroll sa form na **Add website** sa ibaba, o direktang pumunta sa `/sites/new`.

![Pagdaragdag ng website — PHP, Node.js, Python, Go, Static, Reverse proxy](../../../../assets/screenshots/fil/sites-new.png)

## Mga field na pupunan

- **Pangalan**: maliliit na titik, numero at gitling, hanggang 31 character. Ito rin ang magiging pangalan ng system account (SSH/SFTP) at pangalan ng home directory.
- **Uri**: PHP, Node.js, Python, Go / Linux binary, Static o Reverse proxy — tingnan ang mga detalye ng bawat uri sa [Websites overview](/websites/).
- **Domain**: isang domain, hal. `example.com`. I-configure ang `www` at mga karagdagang domain pagkatapos sa tab na Overview.
- Mga field na partikular sa uri:
  - **PHP**: bersyon ng PHP (ang mga bersyon lamang na naka-install na sa pamamagitan ng [Services](/services/) ang nakalista).
  - **Node.js**: bersyon ng Node.js, entry file (hal. `server.js`).
  - **Python**: bersyon ng Python, entry file o module (`-m myapp`).
  - **Go / Linux binary**: Path ng executable na relative sa document root, halimbawa `app`. Dapat makinig ang app sa `127.0.0.1` sa port mula sa environment variable na `PORT`; nakatakda rin ang `HOST` sa `127.0.0.1`.
  - **Reverse proxy**: upstream address (HTTP o HTTPS) kung saan ipapasa ang mga request.

## SSH/SFTP account

Bawat website ay may sariling system account. Iwanang blangko ang password para ang panel ang gumawa ng random na password, o ilagay ang sarili mo (12–64 na character, walang whitespace, panipi o backtick).

:::caution
Lalabas ang password **nang isang beses lamang**, sa pahina ng resulta pagkatapos ng paggawa. Hindi ito iniimbak ng panel kahit saan — kopyahin at i-save ito agad.
:::

## Pagkatapos gumawa

I-click ang **Create and apply**. Gagawin ng panel ang sumusunod:

1. Gagawa ng system account (kung wala pa).
2. Gagawa ng home directory at web directory (`htdocs`, o ang direktoryong tinukoy mo).
3. Bubuo ng configuration ng Nginx at agad itong ilalapat (tumatakbo ang `nginx -t` bago mag-reload).
4. Para sa PHP: maghahanda ng dedikadong PHP-FPM pool para sa website.
5. Para sa Node.js/Python/Go: gagawa ng dedikadong systemd service na awtomatikong magsisimula kasabay ng server.

Kung may mali (hal. gamit na ang pangalan, o hindi naka-install ang bersyon ng PHP), iuulat ng panel ang error mismo sa form at walang gagawin.

## Mag-deploy ng Go o Linux executable

Mula sa Mini Panel 1.3.8, piliin ang uring ito para sa na-compile na HTTP app; hindi kino-compile ng panel ang source code.

1. I-build ang executable para sa Linux architecture ng server (amd64 para sa x86-64, arm64 para sa ARM64). I-upload ito sa document root gamit ang File Manager at bigyan ng execute permission ang website account, halimbawa `0700`.
2. Buksan ang Overview at i-click ang Apply para simulan ang service. Kung hindi ito gumana, tingnan ang Logs → App. Ituro ang domain sa server at mag-issue ng certificate sa SSL tab.

Pinapatakbo ng panel ang executable sa systemd bilang website account, sa document root, nang walang command-line arguments. Ipinapasa ng Nginx ang HTTP sa awtomatikong itinalagang TCP port (hindi Unix socket).

## Mga susunod na hakbang

- Buksan ang bagong website para makita ang [Overview tab](/websites/overview-tab/) nito.
- Para sa mga PHP website, maaari kang mag-install ng WordPress o PHP framework mula mismo sa tab na Overview — tingnan ang [WordPress](/websites/wordpress/).
- Magdagdag ng [SSL](/websites/ssl/) kapag nakaturo na sa server na ito ang DNS ng domain.
