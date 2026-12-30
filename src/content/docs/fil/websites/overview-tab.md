---
title: Tab ng Overview
description: Status, mga setting ng PHP/Node.js/Python/Go at mga opsyon para sa isang website.
---

Magbukas ng website mula sa pahina ng [Websites](/websites/) para mapunta sa tab na **Overview**, ang default na tab ng pahina ng detalye ng website.

## Baguhin ang uri ng website

Sa Mini Panel 1.3.9 pataas, makakapili ang administrator ng PHP, Node.js, Python, Go, Static o Reverse proxy sa **Overview → Baguhin ang uri ng website**. Piliin ang uri, pindutin ang **I-configure**, ilagay ang mga setting at kumpirmahin.

I-install muna ang runtime at ihanda ang mga file ng app. I-save at i-reset muna ang custom na Nginx configuration. Mananatili ang domain, TLS, account, mga file, database at backup. Kung mabigo, susubukan ng panel na ibalik ang dating configuration. Hihinto muna ang awtomatikong pag-deploy kapag umalis sa Static.

## Impormasyon ng status

- **Status**: Running / Stopped (para sa Node.js, Python at Go. Ang PHP at mga static na site ay laging "running" dahil pinagsisilbihan sila ng shared na nginx/PHP-FPM).
- **Paggamit ng disk**: kabuuang laki ng home directory ng website. Para sa napakalalaking directory, ipinapakita ng panel ang "too large to measure quickly" para hindi mag-hang ang pahina.
- **SSL certificate**: natitirang araw, o "No certificate".
- **Pinakahuling backup**: oras ng pinakahuling matagumpay na backup.

## Mga setting ayon sa uri ng website

### PHP

- **Bersyon ng PHP**: mabilis na lumipat sa pagitan ng mga naka-install na bersyon.
- **Mga karaniwang setting**: `memory_limit`, `max_execution_time`, `upload_max_filesize` at mga katulad nito. Nililimitahan ng panel ang bawat website sa mga sinusuportahang setting ng PHP.
- **Iba pang mga setting**: mas bihirang opsyon ng php.ini, nakatago bilang default.

### Node.js

- **Bersyon ng Node.js**
- **Entry file**: path na kaugnay ng document root, hal. `server.js` o `dist/index.js`.
- **Port ng application**: iwanan itong walang laman at makikinig ang app sa Unix socket na `/run/mpn-app/<website>/app.sock`, na Nginx lang ang makaaabot (ang default para sa mga bagong website mula sa 1.2.0). Ang path ay nasa environment variable na `SOCKET`, at hawak din ng `PORT` ang parehong path, kaya patuloy na gumagana ang `server.listen(process.env.PORT)` ng Node.js. Maglagay ng numero ng port at makikinig ang app sa `127.0.0.1` sa `PORT`. Sa AlmaLinux, Rocky Linux at CentOS Stream, laging gumagamit ng port ang mga app.
- **Maximum RAM**: ang application na lumampas sa limitasyong ito ay ihihinto at awtomatikong ire-restart.

### Python

- **Bersyon ng Python**
- **Entry file**: isang path, o `-m module_name`. Tumatakbo ang app sa sariling virtualenv ng website (`~/venv`).
- **Port ng application**: gaya ng sa Node.js, ang walang laman ay nangangahulugang Unix socket. Binabasa ng Python app ang path mula sa `SOCKET`, halimbawa `gunicorn --bind unix:$SOCKET app:app`.

### Go / Linux binary

- Path ng executable na relative sa document root, halimbawa `app`. Dapat makinig ang app sa `127.0.0.1` sa port mula sa environment variable na `PORT`; nakatakda rin ang `HOST` sa `127.0.0.1`.
- Pinapatakbo ng panel ang executable sa systemd bilang website account, sa document root, nang walang command-line arguments. Ipinapasa ng Nginx ang HTTP sa awtomatikong itinalagang TCP port (hindi Unix socket).
- Makikita ang kasalukuyang port sa Overview. Maaaring baguhin ang executable path at maximum RAM; tiyaking maaaring patakbuhin ng site account ang bagong file.

### Reverse proxy

- **Upstream address**: ang HTTP/HTTPS address kung saan ipinapasa ng Nginx ang mga request.

## Document root

Ang default ay `htdocs`. Maaari kang lumipat sa isang subdirectory, halimbawa `public` para sa Laravel. Gagawin ng panel ang directory kung wala pa ito.

## Pag-apply ng mga pagbabago

I-click ang **Save settings**. Muling binubuo ng panel ang configuration at vine-validate ito bago i-load. Kung pumalya ang validation (halimbawa, may error na iniulat ang `nginx -t`), **pinananatili ng panel ang tumatakbong configuration** at ipinapakita ang detalyadong error, kaya hindi naaabala ang website.

## Pagtanggal ng website

Ang seksyong **Delete website** ay nasa ibaba ng tab at kinakailangang i-type ang pangalan ng website para kumpirmahin. Bilang default, inaalis lang nito ang configuration at inaalis sa rehistro ng panel ang site. I-tick ang "Also delete the system account, home directory and all files" para alisin ang lahat.

## Redis at Memcached bawat website

Mula sa 1.2.7, i-install muna ang **Redis** o **Memcached** sa pahina ng **Services**. Pagkatapos ay buksan ang tab na **Overview** ng isang website at i-enable ang cache na kailangan nito. Pumili ng halaga ng memory sa pagitan ng **16 at 2048 MB**; ang default ng form ay **64 MB**. Ipinapakita ng panel ang path ng socket na gagamitin ng application. Dapat i-configure ang iyong application o plugin para kumonekta sa socket na iyon; hindi awtomatikong kino-configure ng pag-enable ng cache ang caching ng application.

Bawat website ay may sariling instance na tumatakbo sa ilalim ng sarili nitong system account, sa isang pribadong Unix socket. Magkakahiwalay ang mga instance na ito, hindi isang shared na cache na nakalantad sa pampublikong TCP port.

Ang mga proseso ng cache ay kabilang sa parehong `mpn-bg.slice` ng mga background worker ng website. Kaya ang memory ng mga ito ay kasama sa pinagsamang budget ng background-service (40% ng RAM ng server bilang default), sa halip na magbigay ng karagdagang alokasyon. Ang MariaDB/MySQL, PostgreSQL at PHP-FPM ay nananatili sa labas ng pool na iyon. Tingnan ang [Background services](/websites/background/) bago i-size ang mga cache sa maliit na VPS.

I-off ang cache mula sa parehong tab na Overview kapag hindi na ito kailangan ng site.

## WHOIS at pag-expire ng domain

Buksan ang WHOIS sa tabi ng link ng website. Kung may petsa mula sa registry, makikita ang nalalabing araw at may nakapirming babala kapag 30 araw o mas kaunti. I-enable ang mga alerto ng Website sa Telegram para sa mga paalala sa 30, 7 at 1 araw at sa pag-expire.

## Compatibility ng ionCube (1.5.0)

Ipinapakita ng Mini Panel 1.5.0 ang availability sa pagpili ng PHP at sa PHP Extensions ng Website Overview. Maaari lamang i-enable pagkatapos ng compatibility check. Ang talahanayan ay resulta ng verification ng release candidate, hindi garantiya ng vendor. Panatilihin ang SELinux enforcing; experimental pa rin ang Alpine.

Magagamit pa rin ang PHP nang walang ionCube. Pumili ng compatible na bersyon kung kailangan ito ng application. Wala ang compatible na loader o nabigo ito sa runtime check.

| Operating system | Arkitektura | Na-verify (PHP) | May kondisyon / hinihintay ang beripikasyon (PHP) | Hindi available (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- Walang kasamang compatible na PHP 8.0 loader.
- Walang kasamang compatible na Alpine ARM64 (musl) loader.
- Walang kasamang compatible na Alpine loader para sa PHP 5.6 o 7.0.
- Hindi compatible ang lumang ARM64 loader sa SELinux enforcing sa EL9/10.

