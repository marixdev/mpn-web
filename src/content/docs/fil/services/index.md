---
title: Mga Serbisyo
description: Simulan, ihinto, i-reload at i-install ang mga component na pinamamahalaan ng Mini Panel.
---

![The Services page](../../../../assets/screenshots/en/services.png)

Inililista ng pahinang **Mga Serbisyo** ang mga pinamamahalaan ng Mini Panel sa server. Ang mga naka-install na component ay maaaring simulan, ihinto o i-reload mismo dito. Ang mga component na hindi pa naka-install ay maaaring i-install gamit ang isang button.

## Mga grupo ng serbisyo

- **Mga background service**: ang web server, security at mail server na mga programa. Ang mail suite at fail2ban ay ini-install mula sa kani-kanilang pahina.
- **Mga database server**: MariaDB o MySQL (isa lamang sa dalawa), at opsyonal na PostgreSQL kasama nila. Piliin ang bersyon bago mag-install.
- **Mga bersyon ng PHP**: mag-install ng iba pa kung kailangan ng isang website. Tumatakbo lamang ang isang bersyon kapag ginagamit ito ng isang website, kaya ang bagong install na bersyon ay lalabas na nakahinto.
- **Mga bersyon ng Node.js**: ini-install sa `/opt/node`. Pumipili ang isang Node website ng bersyon nito sa paggawa o sa mga setting nito.
- **Mga tool**: phpMyAdmin, na binubuksan mula sa button sa tab na [Databases](/fil/websites/databases/) ng bawat website. Mula sa 1.2.0, ang pag-install ng MariaDB o MySQL ay nag-i-install din ng phpMyAdmin.

## Mga estado at aksyon

Mga estado: **Hindi naka-install**, **Naka-install**, **Tumatakbo**, **Nakahinto**, **Nabigo**.

- **Reload**: binabasa muli ang configuration nang hindi pinuputol ang mga umiiral na koneksyon.
- **Restart**: humihinto at pagkatapos ay magsisimulang muli.
- **Stop**: hindi gagana nang maayos ang mga website na gumagamit ng serbisyo hangga't hindi ito muling sinisimulan. Hihingi ng kumpirmasyon ang panel.
- **Install**: maaaring abutin ng ilang minuto, kaya huwag isara ang pahina.
- **Remove**: tingnan sa ibaba.

Wala sa listahang ito ang panel, SSH at firewall, dahil mawawalan ka ng access kapag ininto ang mga ito.

## PostgreSQL at caching (1.2.7)

Mag-install ng PostgreSQL 17 o 18 mula sa mga PGDG repository kasama ng MariaDB o MySQL. Ang Adminer ay ini-install kasama ng PostgreSQL; ang phpMyAdmin ay ini-install kasama ng MariaDB/MySQL. Buksan ang alinman mula sa tab na [Databases](/fil/websites/databases/) ng website.

Mag-install ng Redis o Memcached dito, pagkatapos ay mag-enable ng hiwalay na instance para sa bawat website sa tab nitong [Overview](/fil/websites/overview-tab/). Hindi sapat ang mga package lamang para ma-enable ang caching sa bawat website.

### Mas lumang PHP na may MySQL 8

Ang pag-install ng PHP 7.3 o mas luma ay nag-e-enable ng legacy password plugin ng MySQL sa `99-mpn_legacy.cnf` at nire-restart ang MySQL. Kung mabigo ang pagsisimula, aalisin ng panel ang file na iyon at sisimulan muli ang MySQL. Pinananatili ng mga umiiral na database user ang kanilang mas matibay na authentication hanggang ma-reset ang kanilang password mula sa tab na Databases o gamit ang `mpn db passwd`; inililipat sila ng reset na iyon sa legacy plugin. Gamitin lamang ang compatibility path na ito para sa mga application na nangangailangan nito.

## Pag-alis ng mga serbisyo

Ang mga bersyon ng PHP at Node.js, fail2ban, Redis, Memcached at PostgreSQL ay maaaring alisin mula sa pahinang ito kapag hindi ginagamit. I-type ang pangalan para kumpirmahin. Ilipat ang mga website mula sa runtime na ginagamit, i-disable ang kanilang mga cache instance, o alisin ang kanilang mga PostgreSQL database bago alisin ang katumbas na component.

Walang hiwalay na Remove button ang phpMyAdmin at Adminer; bahagi sila ng kani-kanilang database server. Ang MariaDB, MySQL at mga mail service ay hindi maaaring alisin dito. Ang pag-alis ng buong panel ay hiwalay na operasyon: tingnan ang [Uninstalling](/install/#uninstalling). Itinatala ang mga pag-alis sa [activity log](/fil/activity/).
