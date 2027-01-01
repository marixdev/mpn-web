---
title: Seguridad
description: Ang sariling SSL certificate ng panel, ang ModSecurity web application firewall na may mga panuntunan ng OWASP, fail2ban, at mga address ng bisita sa likod ng Cloudflare.
---

![Ang pahina ng Security](../../../../assets/screenshots/fil/security.png)

Saklaw ng pahinang **Security** ang: ang SSL certificate ng mismong panel, ang pagharang sa mga atake sa mga website (ModSecurity na may mga panuntunan ng OWASP), ang awtomatikong pag-ban sa mga address na naghuhula ng password (fail2ban), at ang opsyonal na YARA malware scanning.

## SSL certificate ng panel

Ipinapakita ng unang card kung aling certificate ang ginagamit ng panel. Ang bagong install ay gumagamit ng **self-signed** na certificate, kaya nagbababala ang mga browser na hindi secure ang koneksyon kapag binuksan mo ang panel gamit ang IP address. Mag-isyu ng certificate para sa isang domain upang mawala ang babala.

Iisang certificate ang gamit ng panel (port 2610) at phpMyAdmin (port 2611), kaya sa isang beses na pag-isyu nito ay mawawala ang babala sa dalawang port.

| Pinagmulan | Kahulugan |
|---|---|
| **Self-signed** | Ang default. May babala ang mga browser; gamitin lang ito hangga't wala ka pang domain |
| **Let's Encrypt** | Libre, awtomatikong nire-renew 30 araw bago mag-expire (gamit ang parehong timer ng mga certificate ng website) |
| **Custom certificate** | Certificate na binili mo o nakuha mo sa ibang lugar. Hindi ito awtomatikong nire-renew |

Kapag may naka-install nang certificate, ipinapakita ng card ang domain, ang pinagmulan at ang mga address ng access. Lalabas ang babala kung **hindi sakop ng certificate** ang domain na ginagamit.

### Mag-isyu gamit ang Let's Encrypt

1. Pumili ng hiwalay na domain para sa panel, halimbawa `panel.example.com`. Huwag gamitin ang pangalan ng isang website, tinatanggihan ito ng panel.
2. Ituro ang **A** record ng domain sa IP address ng server. Ipinapakita ng card ang IP na dapat gamitin.
3. Buksan ang port 80 sa Internet, kasama sa firewall ng provider ng iyong VPS.
4. Ilagay ang domain at i-click ang **Issue certificate**.

Sinusuri muna ng panel ang DNS. Kung hindi pa nakaturo sa server ang domain, iuulat nito ang problema sa halip na magpadala ng request na tatanggihan. Para sa beripikasyon, nagbubukas ang panel ng Nginx server block sa port 80 para lang sa domain ng panel. Sinasagot nito ang hamon ng Let's Encrypt at ipinapadala ang iba pang request sa port ng panel. Ang workflow na ito ng panel ay nag-iisyu lamang ng mga certificate para sa mga domain name.

### Mag-paste ng custom certificate

Ilagay ang domain, pagkatapos ay ang mga field na **Certificate**, **Private key** at opsyonal na **Intermediate chain**, kapareho ng sa [SSL tab ng isang website](/websites/ssl/). Dapat sakop ng certificate ang domain sa itaas. Para sa Cloudflare origin certificate o private CA, lagyan ng tsek ang opsyon para i-install kahit hindi pinagkakatiwalaan ng mga browser ang chain.

:::caution
Hindi awtomatikong nire-renew ang custom certificate. Mag-paste ng bago bago ito mag-expire.
:::

### Mga address ng access

Kapag tumugma na ang certificate sa domain, inililista ng card ang mga address na gumagana:

- Panel: `https://domain:2610`, phpMyAdmin: `https://domain:2611`.
- Kapag ang Let's Encrypt o custom certificate ay tumutugma sa pangalan, ihahain din ng Nginx ang domain sa port 443: ang panel sa `https://domain` at ang phpMyAdmin sa `https://domain/pma/`. Ang pagbukas ng panel gamit ang IP ay gumagamit pa rin ng dalawang port sa itaas.

:::note
Nakatali ang isang sign-in session sa address kung saan ito ginawa. Pagkatapos baguhin ang certificate, buksan ang panel gamit ang bagong domain at mag-sign in muli.
:::

### Bumalik sa self-signed

Buksan ang **Return to self-signed certificate** at i-click ang **Use self-signed certificate**. Titigil ang pagtugon ng panel sa domain na iyon at maaabot na lamang ito gamit ang IP address na may self-signed certificate.

## Web application firewall

Sinusuri nito ang bawat request na ipinadala sa isang website upang harangin ang SQL injection, XSS, hindi awtorisadong pagbasa ng file, remote command execution at mga scanner. Nalalapat ito sa bawat website. Hindi sakop ang panel at phpMyAdmin.

| Mode | Kahulugan |
|---|---|
| **Off** | Walang inspeksyon, walang naka-install na package |
| **Detect only** | Nilo-log ang mga request na haharangin ng mga panuntunan, ngunit pinapayagan silang makalusot |
| **Block** | Hinaharang ang mga lumalabag na request at nagbabalik ng 403 |

:::tip
Patakbuhin ang **Detect only** sa loob ng ilang araw bago lumipat sa **Block**, upang makita kung may plugin o custom code na nahaharang nang hindi sinasadya.
:::

Sa unang beses, ini-install ng panel ang `libnginx-mod-http-modsecurity` at `modsecurity-crs`. Gumagamit ang rule set ng humigit-kumulang 30 hanggang 60 MB ng RAM. Ang mga nahuling request ay mapupunta sa `/var/log/mpn/modsec_audit.log` (itinatago nang 7 araw). Ang mga request na talagang hinarang ay isinusulat din sa `/var/log/mpn/sites/<website>/error.log`.

Sa Alpine 3.25 (AMD64/ARM64), available ang ModSecurity na may OWASP CRS sa full memory profile (512 MiB nominal pataas). Piliin ang Detection o Blocking sa Security para awtomatikong i-install ang beripikadong native Nginx 1.30.9 module. Inaalis sa Nginx ng Off ang module; nakatago ito sa 256 MiB. Alpine audit log: `/var/log/mpn-modsec/audit.log`.

## Mga address ng bisita sa likod ng Cloudflare

Kapag ang mga website ay naka-proxy sa Cloudflare, mga address lang ng Cloudflare ang nakikita ng Nginx. I-on ang card na **Visitor addresses behind Cloudflare** para makita ng mga log, fail2ban at firewall ang tunay na address ng bisita. Mula sa terminal: `mpn security cloudflare -on -apply`.

Kinukuha ng Nginx ang address mula sa header na `CF-Connecting-IP` lamang sa mga koneksyong nagmumula sa mga nailathalang network ng Cloudflare; binabalewala ang header na ipinadala ng iba. Naka-off bilang default.

## fail2ban

Bina-ban nito ang isang IP address pagkatapos ng paulit-ulit na maling SSH o panel login, at pagkatapos ng maraming request na hinarang ng mga panuntunan ng OWASP. Tumatagal ang ban nang 1 oras.

- **Mga address na hindi kailanman haharangin**: isang IP o network bawat linya. Palaging idinaragdag ang kasalukuyan mong IP kapag in-on mo ito.
- **Jails**: SSH, Panel login, Blocked by OWASP rules. Ipinapakita ng talahanayan ang mga pagkabigo, mga kasalukuyang naka-ban na address at kabuuang naka-ban.
- **Unban**: agad na inaalis ang ban sa isang address.

## Malware scanning gamit ang YARA

Mula 1.2.7, maaaring i-scan ng **Security → Malware scan** ang PHP at JavaScript ng website para sa mga pattern na iniuugnay sa mga webshell, backdoor at Node.js miner. I-on ito para i-install ang YARA at paganahin ang mga nightly scan; agad na nagsasagawa ng pagsusuri ang **Scan now**. Ipinapakita ng pahina ang mga natuklasan bawat website, at maaaring balewalain ang isang natuklasan pagkatapos suriin.

Tumatakbo ang nightly job sa mababang priyoridad ng CPU at disk, na limitado sa 25% ng isang CPU core. Karaniwan nitong binabasa lamang ang mga bago o binagong file, nilalaktawan ang `node_modules` at `vendor`, at nilalaktawan ang mga file na mas malaki sa 2 MB. Dahil sa mga eksklusyong ito, hindi nito sinusuri ang bawat file. Kailangang imbestigahan ang isang natuklasan; hindi nagpapatunay ang malinis na resulta na walang malware ang isang website. Nag-uulat lamang ang scanner: hindi nito inilalagay sa quarantine, binubura o binabago ang mga file ng website.

Mga SSH command (patakbuhin bilang root):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

Para balewalain ang isang natuklasang nasuri na, gamitin ang `mpn scan ignore -site example-com -file path/to/file.php -apply`. Ang path ay relatibo sa document root ng website na iyon.
