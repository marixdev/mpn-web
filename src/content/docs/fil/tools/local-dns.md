---
title: Lokal na DNS
description: Maghatid ng authoritative DNS gamit ang BIND9 at magpares ng pangalawang VPS.
---

## Suporta at limitasyon ng 1.5.0

- May consistent WAL-aware SQLite snapshot ang backup; hindi ino-overwrite ang umiiral na ID sa restore. Sa Alpine, hiwalay na OpenRC service ang DNS Agent; kailangan ng TCP at UDP 53 ang authoritative DNS.

Available ang lokal na DNS mula sa Mini Panel **1.4.0** at naka-disable bilang default. Bilang administrator, buksan ang **DNS → Local DNS** para maghatid ng authoritative DNS gamit ang BIND9 sa iyong VPS. Para sa mga zone na nananatiling naka-host sa Cloudflare, gamitin ang **DNS → Cloudflare**. [Cloudflare DNS](/fil/tools/cloudflare-dns/).

## I-set up ang pangunahing server

**Mga kinakailangan sa system (mula v1.4.1):** Suportado ng pangunahing DNS server ang Debian at Ubuntu (APT) pati ang AlmaLinux, Rocky Linux, CentOS Stream at RHEL (DNF). Ini-install ng Mini Panel ang mga native na BIND9 package at kino-configure ang service gamit ang mga SELinux label sa RPM system. Sa v1.4.0, pangalawang DNS Agent lamang ang suportado sa RPM; mag-update bago ito gawing pangunahing server.

![Lokal na DNS](../../../../assets/screenshots/fil/local-dns.webp)

1. Piliin ang **Simulan ang lokal na DNS**. Awtomatikong ini-install ng Mini Panel ang BIND9 sa mga suportadong APT at DNF system kung kailangan. Kung may ibang service na gumagamit ng port 53, ilipat muna ito bago i-enable ang lokal na DNS.
2. Piliin ang **Gumawa ng zone → Pangunahing zone**, ilagay ang domain at nameserver, at buksan ang **Pamahalaan** para magdagdag ng record. Gamitin ang `@` para sa mismong domain o pangalan gaya ng `www` para sa subdomain.
3. Payagan ang inbound UDP at TCP port 53 sa firewall ng server at ng VPS provider.

## I-install ang DNS Agent sa hiwalay na VPS

![Lokal na DNS — DNS Agent](../../../../assets/screenshots/fil/local-dns-agents.webp)

1. Sa pangunahing server, buksan ang **DNS → Local DNS → Mga pangalawang server**. Ilagay ang IP, root SSH account at password ng pangalawang VPS at piliin ang **Install and connect** (I-install at ikonekta).
2. Ihambing ang ipinakitang SSH fingerprint sa fingerprint na hiwalay mong kinuha mula sa console ng pangalawang VPS. Kumpirmahin lamang kapag tugma at panatilihing bukas ang pahina para masubaybayan ang progreso.
3. Dapat maabot ng pangunahing server ang TCP port 22 ng pangalawang VPS. Dapat payagan ng root SSH account ang password login. Kung hindi angkop ang outbound SSH IP ng pangunahing server para sa zone transfer, buksan ang **IP ng pangunahing server** at ilagay ang address na maaabot ng pangalawang server.
4. Kapag tumatakbo na ang agent, buksan ang pangunahing zone at **Mga nameserver at paglilipat ng zone**. Ilagay ang pangalawang nameserver, piliin ang naka-save na IP, i-save at piliin ang **Suriin ang pag-sync**. Ang magkatugmang SOA serial ay tanda ng parehong bersyon ng zone.

Standalone DNS Agent lang ang kailangan ng pangalawang VPS, hindi ang web interface ng Mini Panel. Sinusuportahan ang Debian, Ubuntu at Enterprise Linux na gumagamit ng DNF. Ang **Gumawa ng zone → Pangalawang zone** ay para sa kasalukuyang Mini Panel server na tatanggap ng zone; gamitin ang **Mga pangalawang server** para sa ibang VPS.

Kung SSH key ang gamit o hindi pinapayagan ang root password login, buksan ang **Manual setup** (Manu-manong setup). I-download ang agent mula sa [release 1.4.1](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1), i-verify ang checksum gamit ang signed manifest at sundin ang [gabay sa manu-manong pagpaparehistro](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## I-delegate ang domain

Direktang suriin ang dalawang nameserver gamit ang UDP at TCP bago baguhin ang delegation sa registrar. Kung nasa loob ng domain na ide-delegate ang mga nameserver, gumawa ng glue record sa registrar. Ang naka-save na record sa Mini Panel ay nag-a-update ng lokal na DNS; gumagamit pa rin ang public DNS ng mga nameserver na naka-delegate sa registrar.
