---
title: Mga setting ng account
description: Palitan ang password ng admin at i-on ang two-factor authentication (2FA).
---

## Suporta at limitasyon ng 1.5.0

- Account settings: TOTP sa login lamang o piling sensitibong aksyon, mababago sa kalaunan. Hindi muling nalalapat ang delegated role sa recreated site. Raw nginx config para lamang sa global admin. Limitado at nag-e-expire ang DB browser ticket.

![The account settings page](../../../assets/screenshots/fil/settings.png)

Buksan ang menu na **Account** sa itaas at piliin ang **Settings**. Dito pinamamahalaan ang password at two-factor authentication ng admin account.

## Pagpalit ng password

Ilagay ang **Current password**, pagkatapos ay ang **New password** nang dalawang beses, at i-click ang **Change password**. Dapat iba ang bagong password sa kasalukuyan at ang haba nito ay mula sa pinakamababang haba na nakasaad sa page hanggang 256 na character. Pagkatapos ng pagpalit, masa-sign out ang iba pang browser na naka-sign in gamit ang lumang password.

## Two-factor authentication (2FA)

Bukod sa password, kailangan din sa pag-sign in ang 6-digit na code mula sa authenticator app sa iyong telepono, tulad ng Google Authenticator, Microsoft Authenticator o Authy.

### Pag-on ng 2FA

1. I-click ang **Enable 2FA**.
2. I-scan ang QR code gamit ang authenticator app, o ilagay ang **Manual key** sa app.
3. Ilagay ang 6-digit na code na lalabas at i-click ang **Confirm and enable**.

Sa susunod mong pag-sign in, ilagay ang iyong password at kasunod nito ang anim na digit na code. Kapag napakaraming maling pagsubok, kailangan mong mag-sign in muli mula sa simula.

### Pag-off ng 2FA

Kailangan dito ang password at ang kasalukuyang code, kaya hindi pa rin ito maio-off ng sinumang makakuha ng iyong session.

### Pagbawi ng access kapag wala ang iyong authenticator

Mag-sign in sa server sa pamamagitan ng SSH at patakbuhin ang command na nakasaad sa Settings page para i-off ang 2FA, pagkatapos ay mag-sign in gamit lang ang password.

## Pag-update ng panel

May sarili itong page ang pag-update: i-click ang **Update** sa main menu. Ipinapakita nito ang bersyong tumatakbo. I-click ang **Check for updates**; kapag may bagong release, i-click ang **Update**. Tingnan ang [Installation › Updating](/install/#updating) para malaman kung paano sinusuri ng panel ang signature at bumabalik sa lumang program.
