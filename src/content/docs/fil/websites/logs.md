---
title: Mga Log
description: Tingnan at hanapin ang access, error at application log ng isang website.
---

:::note
Ang systemd background services, raw vHost at mga gabay sa systemd logs ay para sa Debian/Ubuntu at EL, hindi Alpine. Gamitin ang available website logs sa Alpine. Global administrator lang ang maaaring mag-edit ng raw vHost.
:::

Ipinapakita ng tab na **Mga Log** ang mga huling linya ng mga log ng website, kung saan nasa ibaba ang pinakabago. Read-only ito: walang maaaring i-edit o burahin dito.

## Mga uri ng log

Pumili ng isa sa kanang itaas:

- **Access**: bawat request na ipinadala sa website.
- **Error**: mga error ng Nginx.
- **Application**: para lamang sa mga website na gumagamit ng Node.js at Python, binabasa mula sa systemd service ng website.

## Paghahanap at bilang ng linya

- Sinasala ng **Search** ang mga linyang naglalaman ng tekstong inilagay mo (hanggang 100 character).
- Itinatakda ng **Lines** kung ilan sa mga huling linya ang ipapakita.
- I-click ang **Show** para ilapat.

Sa itaas ng log box makikita mo ang path ng file, ang laki nito, ang bilang ng mga linyang tumutugma, at isang badge na **Truncated** kapag masyadong mahaba ang resulta. Kung wala pa ang file, ipinapakita ng panel ang path na hinanap nito.

## Pag-ikot ng log

Ang mga lumang log ay iniikot araw-araw at 14 na kopya ang itinatago.

:::tip
Kapag nagbalik ang isang website ng 500 o 502 na error, buksan muna ang **Error** log, pagkatapos ang **Application** (para sa Node.js at Python) upang matukoy ang sanhi.
:::
