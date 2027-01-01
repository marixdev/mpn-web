---
title: SSH/SFTP
description: I-enable ang SSH/SFTP login, i-reset ang password at ibalik ang key ng panel.
---

:::note
Sa full memory profile ng Alpine (nominal na 512 MiB o higit pa), suportado ang WordPress manager at one-click PHP apps sa Nginx o Apache hybrid gamit ang native o source-built PHP ayon sa minimum (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.1; phpBB ≥7.2). Gumagamit ang PHP 8.1/8.2 ng verified intl module kung kailangan. Inirerekomenda ang 1 GiB para sa Composer. Pang-compatibility lamang ang lumang PHP; hindi nilalaktawan ang dependency security checks. Hiwalay ang SSH/SFTP kada website.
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
