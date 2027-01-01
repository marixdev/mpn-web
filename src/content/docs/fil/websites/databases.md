---
title: Mga Database
description: Gumawa at magtanggal ng mga database, baguhin ang mga password ng database, at buksan ang phpMyAdmin o Adminer.
---

## Suporta at limitasyon ng 1.5.0

- Opsyonal ang SQLite, walang daemon. I-install sa Services; sa full profile, Website → Databases ay lumilikha, nagtatanggal at namamahala ng private files sa labas ng web root. Edit rows/tables, import/export JSON, CSV at literal SQL INSERT (100 row / 64 KiB bawat import, paginated export). Walang arbitrary SQL o full dump; signed backup para sa buong recovery.
- May consistent WAL-aware SQLite snapshot ang backup; hindi ino-overwrite ang umiiral na ID sa restore. Sa Alpine, hiwalay na OpenRC service ang DNS Agent; kailangan ng TCP at UDP 53 ang authoritative DNS.

Pinamamahalaan ng tab na **Databases** ang mga database ng isang website. Bawat database ay may sariling user, na maaari lamang mag-access sa database na iyon.

## Listahan

Inililista ng talahanayan ang bawat **Database and user** (iisa ang pangalan nila) kasama ang mga aksyong **phpMyAdmin / Adminer**, **Change password** at **Delete**.

## Pagdaragdag ng database

Ang field na **Name (optional)**:

- Blangko: ginagamit ang pangalan ng website, na ang `-` ay pinapalitan ng `_`.
- Isang suffix tulad ng `shop`: nagiging `<website-name>_shop`.
- Maliliit na letrang a-z, mga digit at underscore lamang. Ang pangalan ay hanggang 32 character lamang, kasama ang prefix ng website.

I-click ang **Add database**. Ipinapakita ang password nang **isang beses lamang**, pagkatapos agad ng paggawa. Hindi ito iniimbak ng system, kaya i-save ito.

## Pagbabago ng password

Hihinto agad sa paggana ang kasalukuyang password. Dapat i-update ang config file ng website (`wp-config.php`, `.env`...) gamit ang bago. Ang bagong password ay ipinapakita rin nang isang beses lamang.

## Pagtanggal

Binubura nito ang database kasama ang lahat ng data nito at ang user nito, at **hindi na mababawi**. [I-back up](/websites/backups/) muna kung mahalaga ang data.

## phpMyAdmin

I-click ang **phpMyAdmin** para magbukas ng admin session sa bagong tab. Gumagamit ang sign-in ng pansamantalang account na may karapatan sa database na iyon lamang, na mag-e-expire pagkalipas ng 30 minuto o kapag nag-log out ka sa phpMyAdmin. Hindi nagagalaw ang tunay na password ng database at hindi ito iniimbak kahit saan.

## PostgreSQL at pamamahala sa browser

Mula sa 1.2.7, i-install ang **PostgreSQL 17 o 18** mula sa **Services**. Nagmumula ito sa mga repository ng PGDG at maaaring magsabay sa MariaDB o MySQL. Nakikinig lamang ang PostgreSQL sa mga loopback address at gumagamit ng SCRAM password authentication.

Kapag nagdaragdag ng database, piliin ang server nito. Iniimbak ang pagpili kasama ng database na iyon at hindi na mababago pagkatapos; ang paglipat sa pagitan ng mga engine ay nangangailangan ng hiwalay na data migration. Ipinapakita ng tab na Databases ang server ng bawat database.

- **MariaDB / MySQL:** buksan ang **phpMyAdmin**.
- **PostgreSQL:** buksan ang **Adminer**, na naka-install kasama ng PostgreSQL. Naka-disable ang standalone login form ng Adminer.

Parehong nagbubukas ang dalawang button ng bagong tab gamit ang pansamantalang account na limitado sa napiling database. Mag-e-expire ito pagkalipas ng 30 minuto o sa pag-sign out. Gamitin ang karaniwang database credentials ng website sa iyong application, hindi ang pansamantalang browser account na ito.

Ang bagong **Harbor** theme ng phpMyAdmin at ang katugmang panel styling ng Adminer ay nagbibigay ng light/dark mode. Sa isang kasalukuyang server, patakbuhin ang `sudo mpn panel migrate -apply` para i-install o i-refresh ang theme ng phpMyAdmin.

Gumagamit ang mga PostgreSQL backup ng `pg_dump`; gumagamit ang mga restore ng `psql`. Tingnan ang [Backups](/websites/backups/).
