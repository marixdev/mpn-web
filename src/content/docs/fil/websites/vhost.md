---
title: Custom vHost
description: Tingnan at i-edit nang mano-mano ang Nginx configuration ng isang website.
---

:::note
Ang systemd background services, raw vHost at mga gabay sa systemd logs ay para sa Debian/Ubuntu at EL, hindi Alpine. Gamitin ang available website logs sa Alpine. Global administrator lang ang maaaring mag-edit ng raw vHost.
:::

Ipinapakita ng tab na **vHost** ang buong Nginx configuration ng website at hinahayaan kang isulat itong muli kapag kailangan mo ng mga rewrite rule, header o espesyal na location.

## Default at custom

Ipinapakita ng badge sa itaas ng tab ang estado:

- **Default**: configuration na binuo ng panel. Awtomatiko itong ina-update ng mga pagbabago sa mga tab na [Overview](/websites/overview-tab/) at [SSL](/websites/ssl/).
- **Custom**: pagkatapos mong mag-save ng nilalamang iba sa binubuo ng panel.

## Pag-edit ng configuration

1. I-edit ang teksto sa field na **Configuration**.
2. I-click ang save.

Bina-validate ng panel gamit ang `nginx -t` bago ito i-apply. Kung may iulat na error ang Nginx, **pinananatili ang kasalukuyang tumatakbong configuration** at lalabas sa pahina ang detalyadong error. Ipinapakita sa ilalim ng field ang pinakamataas na laki.

:::caution
Kung may SSL ang website, panatilihin ang block na `location /.well-known/acme-challenge/` upang ma-renew ang Let's Encrypt certificate.
:::

## Mga limitasyon ng mano-manong isinulat na configuration

Binubuksan ng Nginx ang mga log file bilang root bago ito lumipat sa worker account, kaya mas masusing sinusuri ng panel ang mano-manong isinulat na configuration (mula sa 1.2.0):

- Ang `access_log` at `error_log` ay maaari lamang magsulat sa isang file sa `/var/log/mpn/sites/<website>/` (o `off`, `stderr`, `syslog:`).
- Tinatanggihan ang mga directive na nagbabasa ng ibang file o nakakaapekto sa buong makina: `include` (maliban sa mga parameter file ng Nginx at ng panel), `load_module`, `ssl_certificate` sa labas ng mga certificate folder ng website, `*_temp_path`, `*_cache_path`, `user`, `pid` at mga katulad.

Pinangangalanan ng panel ang linyang tinatanggihan nito. Ang website na ang kasalukuyang mano-manong isinulat na configuration ay lumalabag sa mga limitasyong ito ay mag-uulat ng error sa susunod nitong apply hanggang maayos mo ang linyang iyon.

## Habang aktibo ang custom na configuration

Ang mga pagbabagong ito ay **hindi awtomatikong inilalapat** sa mano-manong isinulat na configuration, at tinatanggihan ng panel ang mga ito hanggang bumalik ka sa default:

- pagpapalit ng domain,
- pag-enable o pag-alis ng SSL,
- pagpapalit ng HTTPS redirect.

Patuloy na gumagana ang pag-renew ng Let's Encrypt.

## Pag-reset sa default

Habang custom ang vHost, may lalabas na seksyong **Reset to default configuration** sa ibaba ng tab. Itinatapon ng button nito ang mano-manong isinulat na configuration at hinahayaan ang panel na buuin itong muli. Mawawala ang iyong custom na teksto, kaya kopyahin muna ito sa ibang lugar kung kailangan mo pa ito.
