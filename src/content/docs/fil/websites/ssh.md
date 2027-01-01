---
title: SSH/SFTP
description: I-enable ang SSH/SFTP login, i-reset ang password at ibalik ang key ng panel.
---

:::note
Sa Alpine, suportado ng full memory profile (nominal na 512 MiB o higit pa) ang WordPress manager at one-click PHP apps (WordPress, Laravel, CodeIgniter, CakePHP, Yii, phpBB) gamit ang native PHP 8.3–8.5 at Nginx. Inirerekomenda ang 1 GiB para sa Composer apps. Hindi suportado ng mga installer na ito ang lumang PHP na binuo mula sa source o Apache hybrid. Hiwalay na i-enable ang SSH/SFTP kada website.
:::

Ang SSH/SFTP ay isang card sa tab na [Overview](/websites/overview-tab/), hindi hiwalay na tab. Gumagana pa rin ang lumang address na `/sites/<name>/ssh` at ire-redirect ka nito sa Overview.

Gamitin ito para mag-upload ng mga file at pamahalaan ang website mula sa command line o sa SFTP software.

## Mga detalye ng koneksyon

Ipinapakita ng card ang **Host**, **Port**, **Account** at **State** (On / Off). I-click ang isang field para kopyahin ang value nito.

## Pag-enable ng login

I-click ang **Enable login**. Gagawa ang panel ng random na password at ipapakita ito **nang isang beses lang** sa pahina ng resulta. Hindi ito iniimbak ng panel kahit saan, kaya kopyahin agad.

## Pag-reset ng password

Pinapatigil ng **Reset password** ang paggana ng lumang password agad-agad. Kailangang ilagay ng SFTP software at ng sinumang gumagamit ng account ang bagong password, na ipinapakita rin nang isang beses lang.

## Pag-disable ng login

Nilo-lock ng **Disable login** ang password=[REDACTED_PASSWORD] account ay hindi na makakapag-sign in sa pamamagitan ng SSH o SFTP. Patuloy na tumatakbo ang website. Gagawa ng bagong password kapag muling in-enable ang login.

Habang naka-off ang login, hindi rin magagamit ang [Terminal](/websites/terminal/) at ang file manager ng panel.

## Ang key ng panel

Nagsa-sign in ang terminal at file manager gamit ang hiwalay na key, kaya hindi nila kailangan ang password sa itaas. Isa sa tatlong state ang ipinapakita ng key:

- **Can sign in**: normal.
- **Cannot sign in, restore it**: i-click ang **Restore key** at muling ii-install ng panel ang key.
- **Not checked**.
