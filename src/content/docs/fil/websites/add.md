---
title: Pagdaragdag ng website
description: Gumawa ng bagong website, piliin ang uri nito at ang mga pangunahing setting.
---

Mula sa pahina ng [Websites](/fil/websites/), mag-scroll sa form na **Add website** sa ibaba, o direktang pumunta sa `/sites/new`.

![Form ng pagdaragdag ng website na may mga field para sa pangalan, uri at domain](../../../../assets/screenshots/en/sites-new.png)

## Mga field na pupunan

- **Pangalan**: maliliit na titik, numero at gitling, hanggang 31 character. Ito rin ang magiging pangalan ng system account (SSH/SFTP) at pangalan ng home directory.
- **Uri**: PHP, Node.js, Python, Static o Reverse proxy — tingnan ang mga detalye ng bawat uri sa [Websites overview](/fil/websites/).
- **Domain**: isang domain, hal. `example.com`. I-configure ang `www` at mga karagdagang domain pagkatapos sa tab na Overview.
- Mga field na partikular sa uri:
  - **PHP**: bersyon ng PHP (ang mga bersyon lamang na naka-install na sa pamamagitan ng [Services](/fil/services/) ang nakalista).
  - **Node.js**: bersyon ng Node.js, entry file (hal. `server.js`).
  - **Python**: bersyon ng Python, entry file o module (`-m myapp`).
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
5. Para sa Node.js/Python: gagawa ng dedikadong systemd service na awtomatikong magsisimula kasabay ng server.

Kung may mali (hal. gamit na ang pangalan, o hindi naka-install ang bersyon ng PHP), iuulat ng panel ang error mismo sa form at walang gagawin.

## Mga susunod na hakbang

- Buksan ang bagong website para makita ang [Overview tab](/fil/websites/overview-tab/) nito.
- Para sa mga PHP website, maaari kang mag-install ng WordPress o PHP framework mula mismo sa tab na Overview — tingnan ang [WordPress](/fil/websites/wordpress/).
- Magdagdag ng [SSL](/fil/websites/ssl/) kapag nakaturo na sa server na ito ang DNS ng domain.
