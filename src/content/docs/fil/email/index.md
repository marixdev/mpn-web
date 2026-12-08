---
title: Email
description: Sarili mong mail server gamit ang Postfix, Dovecot at OpenDKIM; mga domain, mailbox at alias.
---

![The panel's Email page](../../../../assets/screenshots/en/email.png)

Pinamamahalaan ng pahinang **Email** ang mail server ng buong server: tumatanggap at nagpapadala ito ng mail para sa mga domain ng iyong mga website, at binabasa ang mga mailbox sa pamamagitan ng IMAP. Mai-install lang ang mail server kapag ito ay iyong in-on.

## Pag-on ng mail server

Kapag naka-enable, ini-install ng panel ang Postfix (tumanggap at magpadala), Dovecot (mga mailbox, IMAP) at OpenDKIM (pagpirma). Ang tatlong serbisyong ito ay gumagamit ng humigit-kumulang 40 hanggang 80 MB ng RAM. Kapag ino-off ito, hihinto ang mga serbisyo at mananatili ang mga mailbox at DKIM key.

1. Ilagay ang **Mail server name**, halimbawa `mail.example.com`.
2. Ituro ang **A** record nito sa IP ng server, at itakda ang **PTR** (reverse DNS) ng IP sa parehong pangalan sa iyong hosting provider.
3. I-click ang **Enable mail server**.

Binubuksan ng panel ang mga mail port sa firewall kung naka-on ang firewall ng panel. Maraming VPS provider ang nagba-block ng outbound port 25. Hilingin sa kanila na buksan ito kung hindi lumalabas ang mail.

Kung hawak ng Exim, Sendmail o OpenSMTPD ang port 25 sa makina, alisin muna ito.

## TLS certificate

Self-signed ang unang certificate, kaya magbababala ang mga mail app. I-click ang **Get Let's Encrypt certificate** para sa pangalan ng mail server bago ang aktwal na paggamit. Kailangan nitong tama ang A record at tumatakbo ang Nginx sa port 80. Awtomatiko itong nire-renew ng panel.

## Mga mail domain

Magdagdag ng domain sa **Mail domains**. Gumagawa ang panel ng DKIM key at ipinapakita ang mga DNS record na idadagdag (MX, SPF, DKIM, DMARC). Nagsisimula ang DMARC sa monitoring mode (`p=none`).

Kung gumagamit ng Cloudflare ang domain, tingnan ang [Adding DNS through Cloudflare](/fil/email/cloudflare/).

## Mga mailbox at alias

Maaari mo ring pamahalaan ang mga mailbox at alias sa tab na **Email** ng bawat website.

- **Mga mailbox**: pangalan, password na 10 hanggang 128 character (hash lang ang iniimbak ng panel), at opsyonal na pinakamataas na laki.
- **Mga alias**: ang mail na ipinadala sa isang alias ay ipo-forward sa hanggang 20 target na address, kasama ang mga nasa ibang domain.
- Ang pagtanggal ng domain ay nag-aalis ng lahat ng mailbox at alias nito sa panel. Lagyan ng tsek ang karagdagang kahon para tanggalin din ang nakaimbak na mail sa disk.

### Gumawa ng mga mailbox mula sa file

Sa tab na **Email** ng website, nagsisimula ang form ng bagong mailbox sa isang random na password na maaaring i-edit. Para sa bulk na paggawa, mag-upload ng isang UTF-8 CSV, Excel `.xlsx`, o UTF-8 TXT file na may hanggang 50 mailbox at pinakamataas na laki na 256 KiB. Gamitin ang `address,password,quota_mb` sa CSV o sa unang Excel sheet, o isang address kada linya sa TXT. Gumamit ng mga local name o buong address sa mail domain ng website. Iwanang blangko ang mga password para i-generate ang mga ito, at kopyahin ang mga na-generate na password mula sa mga resulta bago umalis sa pahina.

## Mga setting ng mail client

- **Incoming (IMAP)**: ang pangalan ng iyong mail server, port 993 (SSL/TLS).
- **Outgoing (SMTP)**: port 465 (SSL/TLS) o 587 (STARTTLS).
- Ang username ay ang buong email address.

Susunod: [Webmail](/fil/email/webmail/).
