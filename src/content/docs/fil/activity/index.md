---
title: Talaan ng aktibidad
description: Tingnan kung sino ang gumawa ng ano sa panel, mula sa anong IP address, at ano ang naging resulta.
---

![The Activity page](../../../../assets/screenshots/en/activity.png)

Itinatala ng pahinang **Activity** ang mga ginawa sa pamamagitan ng panel: mga sign-in, mga website na ginawa o inalis, mga file na binago, mga database, SSL, mga backup, firewall at mga pagbabago sa seguridad. Ipinapakita ng bawat entry ang oras, ang IP address, ang website at kung nagtagumpay ito. Nauuna ang pinakabagong mga entry.

Ang bawat website ay mayroon ding tab na **Activity** na naglalaman lamang ng mga entry para sa website na iyon.

## Mga filter

- Ang **Website**, **Kind** at **IP address** ay nagpapaikli sa listahan.
- Ang **From** at **To** ay pumipili ng saklaw ng petsa.
- Ang **Export CSV** ay nagda-download ng hanggang 1000 pinakabagong entry na tumutugma sa filter.

Ang mga entry na may markang **Important** ay mga pagbabagong mahirap ibalik, tulad ng pagtanggal ng website o database, pagpapalit ng password, pag-off ng firewall, o pag-alis ng isang serbisyo. Kapag naka-on ang [mga alerto sa Telegram](/fil/notify/), ipinapadala rin ang mga ito sa Telegram.

## Ano ang itinatala

- Ang mga entry ay itinatago sa loob ng **90 araw**.
- Ang mga password, key, certificate, nilalaman ng file at ang tina-type sa terminal ay **hindi kailanman** isinusulat. Itinatala lamang ng terminal na may binuksang session.
- Ang root process lamang ng panel ang sumusulat sa log, kaya walang makakapagbago o makakapagtanggal ng mga entry sa pamamagitan ng panel.
- Ang gawaing ginagawa ng panel nang mag-isa, tulad ng pang-gabing backup, ay nagpapakita ng **system** bilang IP address.
