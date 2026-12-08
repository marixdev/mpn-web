---
title: Firewall
description: Kontrolin ang papasok na trapiko at i-block ang mga indibidwal na IP address o network.
---

![The Firewall page](../../../../assets/screenshots/fil/firewall.png)

Hinaharang ng pahina ng **Firewall** ang bawat koneksyon papunta sa server maliban sa mga pinapayagan mo. Gumagamit ang panel ng nftables.

## Laging bukas

Ang **SSH** port at ang **panel** port (kasama ang phpMyAdmin) ay laging bukas at hindi maaaring burahin, kaya hindi mo mai-lock out ang sarili mo. Binabasa ang mga ito mula sa sshd at nginx tuwing nilo-load ang mga rule, kaya bukas mula sa simula ang SSH port na iba sa 22 na itinakda ng provider mo.

## Mga service port

Inililipat ng card na **Service ports** ang SSH, ang panel, phpMyAdmin o webmail sa ibang port. Ilagay ang bagong port sa tabi ng service at i-click ang **Change**. Sumusunod sa pagbabago ang mga firewall rule at ang mga fail2ban jail.

Dalawang hakbang ang pagpapalit ng SSH at panel, kaya hindi ka ma-lo-lock out ng maling port:

1. Bubukas ang bagong port sa tabi ng luma. Parehong gumagana.
2. Suriin ang bagong port. Para sa SSH, magbukas ng bagong SSH session dito; mananatiling bukas ang mga session na bukas na. Para sa panel, i-click ang **Open the panel on port …**.
3. Isara ang lumang port: **It works, close …** para sa SSH, **Close port …** sa pahina ng panel na binuksan sa bagong port. Ibinabalik ka ng **Cancel, keep the old port**.

Kung walang gagawin sa loob ng 10 minuto, ang lumang port lang ang ibabalik.

Isang hakbang lang ang pagpapalit ng phpMyAdmin at webmail. Pinapanatili ng paglipat ng panel ang kanilang mga port. Ginagamit ang webmail port na itinakda habang naka-off ang webmail kapag ito ay in-on. Sa pamamagitan ng domain ng panel (`/pma/`, `/webmail/`), hindi mahalaga ang port.

| Service | Mga pinapayagang port |
|---|---|
| SSH | 1 hanggang 65535 |
| Panel, phpMyAdmin, webmail | 1024 hanggang 65535 |

Tinatanggihan ang mga port na ginagamit ng mga website (80, 443), mail, MySQL, PHP-FPM, ibang service, isang Node.js o Python site, o anumang ibang programa.

:::caution
Kung may sariling firewall ang provider mo (security group, cloud firewall), buksan muna roon ang bagong port bago mo ito palitan. Hindi mababago ng panel ang firewall na iyon.
:::

Gumagana rin ito mula sa SSH, na kapaki-pakinabang kung hindi maabot ang panel:

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # or: mpn port cancel -service ssh -apply
```

Binabago ang SSH port sa `/etc/ssh/sshd_config.d/00-mpn-port.conf`. Ang mga linyang `Port` sa ibang file ay ginagawang comment, at pinapanatili ang mga orihinal na file sa `/var/backups/mpn-ssh-port`. Kung tinanggihan ng `sshd -t` ang resulta, ibabalik ang bawat file. Hindi binabago ang configuration na ang `ListenAddress` ay nagpapangalan sa sarili nitong port; ang isang iyon ay palitan mo nang mano-mano.

## Pag-on nito

I-click ang **Enable firewall**. Sa unang pagkakataon, ini-install ng panel ang nftables kung wala pa at binubuksan ang mga port 80 at 443 (mga website) pati ang mga SSH at panel port. Normal pa ring maaabot ng server ang Internet.

Pinapanatili ng **Disable firewall** ang mga rule at humihinto lang sa pag-apply ng mga ito. Kung may ufw ang makina, i-off muna ito: ang dalawang firewall nang magkasama ay nagiging hindi mahulaan ang mga rule. Sa AlmaLinux, Rocky Linux at CentOS Stream, na-off na ng installer ang firewalld.

## Pagdagdag ng rule

| Field | Kahulugan |
|---|---|
| **Action** | Allow o Block |
| **Protocol** | TCP, UDP o pareho |
| **Port** | Isang port (`443`), isang range (`8000-8100`), o blangko para sa lahat ng port |
| **From address** | Isang IP (`203.0.113.7`) o isang network (`203.0.113.0/24`); blangko para sa lahat ng address |
| **Note** | Opsyonal |

May pinakamataas na bilang ng mga rule, na ipinapakita sa tabi ng add button.

## Mag-block ng address

Ang seksyong **Block an address** ay nagba-block ng IP o network mula sa buong server, halimbawa ng address na naghuhula ng mga password.

:::note
Ipinapakita ng pahina ang kasalukuyan mong IP address. Tinatanggihan ang rule na magba-block sa address na ito mula sa SSH o sa panel.
:::
