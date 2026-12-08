---
title: Pag-sign in
description: Mag-sign in sa panel, kasama ang paggamit ng two-factor authentication.
---

Kapag mayroon ka nang [account](/fil/setup/), buksan ang `https://<vps-ip>:2610/login`.

![Pahina ng pag-login na may mga field para sa username at password](../../../assets/screenshots/en/login.png)

## Karaniwang pag-sign in

Ilagay ang iyong username at password, pagkatapos ay i-click ang **Sign in**.

Kapag napakarami nang nabigong pagtatangka, pansamantalang haharangin ng panel ang mga pagtatangkang mag-sign in mula sa iyong IP address sa loob ng ilang dosenang segundo. Ito ay built-in na proteksyon laban sa paghula ng password, kaya hindi na kailangan ng hiwalay na fail2ban jail para sa mismong pahina ng pag-login (ginagamit pa rin ang fail2ban sa [pahina ng Security](/fil/security/) para sa SSH).

## Pag-sign in gamit ang two-factor authentication (2FA)

Kung na-enable mo ang 2FA sa [Account settings](/fil/account-settings/), pagkatapos mong ilagay ang tamang password ay magpapakita ang panel ng karagdagang hakbang na hihingi ng 6-digit na code mula sa iyong authenticator app (Google Authenticator, Authy...).

May takdang oras ang hakbang na ito. Kung masyado kang matagal o ilang beses kang magkamali sa pag-enter ng code, mag-e-expire ang sign-in session at kailangan mong ilagay muli ang iyong password mula sa simula.

## Nakalimutan ang password

Walang email flow ang Mini Panel para sa "forgot password", dahil hindi nangangailangan ng mail server ang panel. Para i-reset ang iyong password kung na-lock out ka, mag-SSH sa VPS bilang root at patakbuhin ang:

```bash
mpn web passwd
```

Hihingin nito ang username at bagong password nang direkta sa terminal, at papalitan nito ang kasalukuyang account.
