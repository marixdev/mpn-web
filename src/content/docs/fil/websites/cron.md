---
title: Cron
description: "Mag-iskedyul ng mga paulit-ulit na command para sa isang website gamit ang mga cron job na tumatakbo sa ilalim ng sariling Linux account ng site."
---

Pinamamahalaan ng tab na **Cron** ang mga naka-iskedyul na job ng isang website. Ang bawat job ay tumatakbo bilang sariling system account ng website, kaya hindi nito mahahawakan ang mga file ng ibang website.

## Listahan ng job

Inilalista ng talahanayan ang bawat job sa apat na column:

- **Runs**: ang iskedyul sa madaling basahing anyo, kasama ang raw na cron expression kapag iba ito.
- **Command**: ang command na patatakbuhin.
- **State**: On o Off.
- **Actions**: **Pause** / **Resume** at **Delete**.

Pinapanatili ng pag-pause ang job ngunit pinipigilan itong tumakbo, na kapaki-pakinabang para sa pansamantalang pagpatay.

## Pagdaragdag ng job

1. Sa **Runs**, pumili ng preset na iskedyul (ang default ay 3 AM araw-araw).
2. Para sa custom na iskedyul, punan ang **Or a custom schedule** ng limang field na pinaghihiwalay ng mga espasyo: `minute hour day month weekday`, halimbawa `*/10 8-18 * * 1-5`. Kapag may laman ang field na ito, pinapalitan nito ang preset sa kaliwa.
3. Ilagay ang **Command**, pagkatapos ay i-click ang **Add**.

Ang bawat website ay may pinakamataas na bilang ng mga job, na ipinapakita sa tabi ng Add button.

## Pagsulat ng command

- Ang command ay tumatakbo sa pamamagitan ng `/bin/sh`, na ang home directory ng website ang working directory.
- Gumamit ng buong path, halimbawa `php8.4 /home/<website-name>/htdocs/cron.php`.
- Itinatapon ang output. Para mapanatili ito, idagdag ang `>> ~/cron.log 2>&1` sa dulo ng command.

:::tip
Para sa WordPress, i-disable ang built-in na `WP_CRON` at tawagin ang `wp-cron.php` mula rito sa takdang iskedyul, para hindi nakadepende sa trapiko ng mga bisita ang mga naka-iskedyul na gawain.
:::
