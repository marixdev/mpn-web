---
title: Webmail
description: Magbasa at magpadala ng mail sa browser, mula sa pahina ng Email o sa sariling /webmail/ ng isang website.
---

Hinahayaan ka ng Webmail na magbasa at magpadala ng mail sa browser. Mag-sign in gamit ang buong email address at ang password ng mailbox.

## Server webmail

Sa pahina ng [Email](/fil/email/), ang seksyong **Web mail** ang nagpapaandar o nagpapatay ng webmail para sa buong makina. Isa itong maliit at hiwalay na programang Go na nakikinig sa isang port sa tabi ng port ng panel at gumagamit ng parehong certificate ng panel.

- Ang programa ay nagsasara pagkatapos ng 15 minutong walang gumagamit at muling magsisimula kapag may nagbukas nito, kaya hindi ito gumagamit ng RAM habang idle.
- Sa unang beses, dina-download ng panel ang programa at bineberipika ang checksum nito bago i-install.
- Nagdaragdag ang panel ng firewall rule para sa port ng webmail kapag naka-on ang firewall ng panel.
- Dapat naka-install ang panel sa makinang ito, dahil ginagamit ng webmail ang port at certificate nito.

## Webmail sa domain ng isang website

Ang card na **Webmail on this domain** sa tab na Overview ng website ay nagpapaandar ng webmail sa sariling `/webmail/` ng website, nang walang karagdagang domain o certificate. Gumagana rin ito sa mga karagdagang domain.

Mga kinakailangan:

- Naka-on ang mail server at webmail sa pahina ng Email.
- May [SSL](/fil/websites/ssl/) ang website, dahil hindi dapat i-type ang mga password sa karaniwang koneksyon.
- Kung gumagamit ang website ng [custom vHost](/fil/websites/vhost/), hindi ito maidaragdag ng panel para sa iyo. Idagdag nang mano-mano ang `/webmail/` block sa vHost.

:::caution
Ibinabahagi ng webmail ang origin nito sa website. Kung may kahinaan sa pag-execute ng code ang website, maaaring mabasa ang mail ng sinumang may bukas na webmail doon. I-on lamang ito para sa mga website na pinagkakatiwalaan mo.
:::

## Wika

Ang webmail ay hiwalay na programa, kaya hindi pa nito sinusunod ang pagpapalit ng wika ng panel.
