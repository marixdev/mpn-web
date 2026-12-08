---
title: Unang setup
description: Gumawa ng unang administrator account para sa panel.
---

Pagkatapos ng [pag-install](/fil/install/), buksan ang **setup link** na ipinakita ng installer, sa anyong `https://<vps-ip>:2610/setup?t=…`. May dalang isang beses na susi ang link. Kapag binuksan nang walang susi, sasabihin ng `/setup` na naka-lock ito, kaya hindi makakagawa ng account ang sinumang nakakaalam lang ng address ng panel.

Kung nawala mo ang link, mag-sign in sa server sa pamamagitan ng SSH at patakbuhin ang command sa ibaba para ipakita itong muli. Ipinapakita rin ito ng SSH login message hangga't wala pang account.

```bash
mpn web setup-link
```

![Pahina ng unang setup na may form para gumawa ng username at password ng administrator](../../../assets/screenshots/en/setup.png)

## Paggawa ng account

Punan ang form:

- **Username**: maliliit na titik, numero at hyphen/underscore lamang, na nagsisimula sa titik.
- **Password**: hindi bababa sa 12 character. Maganda ang passphrase, hal. `purple-horse-jumps-the-fence`.
- **Kumpirmahin ang password**: dapat tumugma sa password sa itaas.

I-click ang **Create account and sign in**. Sine-save ng panel ang account sa `/var/lib/mpn-web/account.json` (direktang pinamamahalaan ng panel nang walang root helper) at dadalhin ka nito diretso sa pangunahing pahina.

:::caution[Isang account lang]
Sinusuportahan ng Mini Panel ang isang administrator account at walang mga role kada user. Protektahan ang account gamit ang [two-factor authentication](/fil/account-settings/).
:::

## Pagkatapos gumawa ng account

- Made-delete ang setup key at hindi na bubukas ang `/setup`; mula ngayon, mag-sign in sa pamamagitan ng karaniwang [pahina ng login](/fil/login/).
- Dapat mong i-enable agad ang [two-factor authentication (2FA)](/fil/account-settings/), lalo na kung nakalantad ang panel sa pampublikong IP na walang firewall restriction kung sino ang makakaabot dito.
