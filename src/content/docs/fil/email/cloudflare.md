---
title: Pagdaragdag ng DNS sa pamamagitan ng Cloudflare
description: Hayaan ang panel na idagdag para sa iyo ang mga DNS record ng isang mail domain sa Cloudflare.
---

Kung ang mail domain ay gumagamit ng mga name server ng Cloudflare, maaaring idagdag ng panel ang mga DNS record (MX, SPF, DKIM, DMARC) para sa iyo, kaya hindi mo na kailangang kopyahin ang mga ito nang mano-mano. Ang button na **Add DNS through Cloudflare** ay nasa tabi ng domain sa pahina ng [Email](/fil/email/) o sa tab na Email ng website.

## Gumawa ng API token

1. Buksan ang pahina ng API token ng Cloudflare.
2. Piliin ang **Create Token** at gamitin ang template na **Edit zone DNS**.
3. Sa ilalim ng **Zone Resources**, piliin ang zone ng domain. Mga kinakailangang pahintulot: **Zone · DNS · Edit** at **Zone · Zone · Read**.
4. Gawin ang token, kopyahin ito, i-paste sa field na **API token** ng panel at i-click ang **Add records**.

Ginagamit ang token para sa isang takbo lamang na ito at **hindi iniimbak** sa server. Pagkatapos, burahin ang token sa Cloudflare.

## Resulta para sa bawat record

- **Added**
- **Already exists**: iniwan kung ano ito.
- **Differs from the existing record**: may ibang record sa lugar na ito, at hindi ito ino-overwrite o binubura ng panel. Suriin at i-edit ito sa Cloudflare kung nais mong baguhin.
- **Error**

Kung walang A record ang pangalan ng mail server at may pampublikong IP ang makina, nagdaragdag din ang panel ng A record na **walang proxy ng Cloudflare**, dahil hindi dumadaan sa proxy ang mail.

## Mga karaniwang error

| Mensahe | Ano ang gagawin |
|---|---|
| Cloudflare rejected the token | Tiyaking nakopya ang buong token |
| Token lacks permission | Kailangan ang Zone · DNS · Edit at Zone · Zone · Read |
| No zone found for this domain | Piliin ang tamang zone kapag ginagawa ang token |
| Cloudflare is rate limiting | Subukan muli pagkatapos ng isang minuto |
