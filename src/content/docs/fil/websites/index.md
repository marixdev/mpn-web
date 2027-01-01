---
title: Pangkalahatang-ideya ng mga website
description: Tingnan ang iyong mga website at alamin kung anong mga uri ng site ang sinusuportahan ng Mini Panel.
---

## Suporta at limitasyon ng 1.5.0

- Minimum 256 MiB RAM; 512 MiB ang inirerekomenda. Sa 256 MiB: static, reverse proxy, PHP at SQLite CLI; nakatago ang pamamahala ng database, mabibigat na serbisyo at background app. Hindi opisyal na suportado ang 128 MiB.
- Gumagamit ang Alpine Linux 3.25 (amd64/arm64) ng OpenRC at native musl packages. Nakapirmi ang HTTPS panel sa 2610; public ang website (80/443) bilang default at hiwalay ang SSH/SFTP. Walang MySQL o PageSpeed sa Alpine; available ang MariaDB, PostgreSQL at Valkey (Redis protocol) sa full profile.
- PHP 5.6, 7.0–7.4, 8.0–8.5 at Node.js 18/20/22/24/26; mga lumang bersyon para lamang sa compatibility. Website Overview → PHP Extensions: switch kada site; inihahanda ang ionCube kapag compatible at off hanggang i-enable. Hindi maaaring i-toggle ang built-in o unavailable modules.

Ang pahinang **Websites** ang pangunahing pahina ng panel — inililista nito ang bawat website na kasalukuyang tumatakbo sa server.

![Pahina ng listahan ng mga website na may isang tumatakbong PHP website, demo-com](../../../../assets/screenshots/fil/websites.png)

## Impormasyong ipinapakita para sa bawat website

- **Name**: ang system name ng website (ginagamit bilang pangalan ng SSH/SFTP account at pangalan ng home directory).
- **Type**: PHP, Node.js, Python, Go / Linux binary, Static o Reverse proxy.
- **Domain**: ang pangunahing domain; ang mga karagdagang domain ay pinagsasama sa "+N other domains".
- **Details**: ang bersyon ng runtime (PHP 8.4, Node 22...) o ang upstream address (para sa reverse proxy).
- **SSL**: kung may naka-install na TLS certificate.

## Mga uri ng website

| Uri | Gamit | Default na document root |
|---|---|---|
| **PHP** | WordPress, Laravel, custom na PHP code | `htdocs` (o `public` kapag gumagamit ng PHP framework) |
| **Node.js** | Mga Node app na patuloy na tumatakbo (Express, Next.js...) | ang direktoryong pinili noong ginawa |
| **Python** | Flask, Django, FastAPI, na tumatakbo sa sarili nilang virtualenv | ang direktoryong pinili noong ginawa |
| **Go / Linux binary** | Magpatakbo ng na-compile na Go o ibang Linux HTTP app bilang serbisyo ng website. | ang direktoryong pinili noong ginawa |
| **Static** | Payak na HTML/CSS/JS, walang server-side processing | `htdocs` |
| **Reverse proxy** | Nagpapasa ng mga request sa ibang address (isang app na tumatakbo sa ibang host/port) | hindi naaangkop |

May kanya-kanyang settings tab ang bawat uri kapag binuksan mo ang detail page ng isang website — tingnan ang [Adding a website](/websites/add/) at [Overview tab](/websites/overview-tab/).

## Ano ang magagawa mo mula rito

- [Magdagdag ng bagong website](/websites/add/)
- I-click ang pangalan ng isang website para buksan ang detail page nito, na may mga tab: Overview, Databases, Backups, at iba pa. Ang mga setting ng SSH/SFTP ay nasa Overview.
- **Apply**: i-reload ang Nginx configuration ng website (kapaki-pakinabang pagkatapos ng manu-manong pag-edit, o kung mukhang hindi tugma ang tumatakbong configuration sa mga naka-save na setting).
- **Remove**: burahin ang website mula sa server (may hakbang ng kumpirmasyon bago ito mangyari).

## Pamahalaan ang mga umiiral na Node.js process gamit ang PM2

Sa isang Node.js website, buksan ang **PM2**. Ilagay ang absolute path papunta sa PM2 executable at, kung gumagamit ka ng custom na direktoryo, ang `PM2_HOME` ng Linux user ng website. I-click ang **List processes**. Ipinapakita ng panel ang mga process na ang working directory ay nasa loob ng site at hinahayaan kang i-start, i-stop, o i-restart ang bawat isa.

Panatilihin ang umiiral na Nginx upstream kapag ina-adopt ang isang app. Kung nagsisimula na ng app ang systemd, planuhin ang paglilipat upang isang process manager lang ang magsisimula nito.

## Mag-deploy ng static website mula sa CI

Sa Debian o Ubuntu, buksan ang **Deployment** sa isang static site na may pampublikong HTTPS at Nginx configuration na nilikha ng panel. I-enable ang mga deployment, pagkatapos ay kopyahin ang ipinapakitang URL at one-time token sa iyong CI configuration bilang `DEPLOY_URL` at `DEPLOY_TOKEN`. Itago ang token bilang secret.

Pagkatapos mag-build, i-ZIP ang mga laman ng output directory na nasa root ang `index.html`. Ang mga limitasyon ay 64 MiB na compressed at 256 MiB na extracted.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Gamitin ang parehong tab para bumalik sa nakaraang build o para i-rotate ang token.

## Mga tool para sa website

- Sa Cloudflare DNS, ikonekta ang API token na may Zone Read at DNS Edit sa mga zone na pamamahalaan.
- Sinusukat ng Website Speed Test ang tugon ng HTTP mula sa panel server. Piliin ang domain at device. I-enable ang CheckHost para sa ibang lokasyon at ang PageSpeed Insights para sa Lighthouse gamit ang Google API key. I-export bilang CSV o HTML.
