---
title: Mga WordPress at PHP application
description: Mag-install ng WordPress o PHP framework, at pamahalaan ang mga plugin, theme at update.
---

:::note
Sa full memory profile ng Alpine (nominal na 512 MiB o higit pa), suportado ang WordPress manager at one-click PHP apps sa Nginx o Apache hybrid gamit ang native o source-built PHP ayon sa minimum (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2). Gumagamit ang PHP 8.1/8.2 ng verified intl module kung kailangan. Inirerekomenda ang 1 GiB para sa Composer. Pang-compatibility lamang ang lumang PHP; hindi nilalaktawan ang dependency security checks. Hiwalay ang SSH/SFTP kada website.
:::

## Pag-install ng application

Para sa isang PHP website, maaari kang pumili ng application na idodownload at iko-configure ng panel, kapag ginagawa ito ([Pagdaragdag ng website](/websites/add/)) o mamaya mula sa tab na Overview:

| Code | Document root | Mga tala |
|---|---|---|
| **WordPress** | `htdocs` | Nagdaragdag ng tab na **WordPress** para sa pamamahala |
| **Laravel** | `public` | Gumagawa ng `.env` at database |
| **CodeIgniter 4** | `public` | Gumagawa ng `.env` at database |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Tumatakbo sa production mode |
| **phpBB** | `htdocs` | Forum. Gumagawa ng database; tatapusin mo ito sa installer ng phpBB (tingnan sa ibaba) |

Bawat isa ay nangangailangan ng minimum na bersyon ng PHP. Kung mas luma ang PHP ng website, sasabihin ito ng panel at maaari mong baguhin ang bersyon sa tab na Overview.

- Dapat **walang laman** ang web directory. Hindi kailanman ino-overwrite ng panel ang iyong mga file.
- Dinodownload ang code mula sa opisyal na pinagmulan nito at bine-verify gamit ang checksum.
- Para sa WordPress, ilagay ang title, pangalan ng admin, email at wika. Random na ginagawa ang password ng admin at ipinapakita ito nang **isang beses lamang** sa pahina ng resulta. Tumatagal ang pag-install ng isa hanggang ilang minuto.
- Kung mabigo ang pag-install, nililinis ng panel ang mga na-download nito, mananatili ang website, at maaari kang sumubok muli mula sa tab na Overview.

Piliin ang "Empty, I'll upload my own code" para i-upload mismo ang code sa pamamagitan ng SFTP o ng tab na Files.

## phpBB

Dinodownload ng panel ang phpBB 3.3.19 mula sa phpbb.com, sinusuri ang SHA-256 nito, gumagawa ng database at sumusulat ng nginx configuration na ginawa para sa phpBB: mga pretty URL sa pamamagitan ng `app.php`, PATH_INFO, at ang mga folder na `config`, `cache`, `files`, `includes`, `store` at `vendor` ay hinaharangan sa mga bisita.

Sinasaayos ng phpBB ang sarili nito sa sarili nitong installer, kaya humihinto ang panel nang isang hakbang na mas maaga kaysa sa WordPress:

1. Ipinapakita ng pahina ng resulta ang pangalan ng database, user at password. I-save ang mga ito.
2. Buksan ang `http://your-domain/install/`. Sa hakbang ng database, piliin ang **MySQL with MySQLi**, server na `localhost`, walang laman ang port, at ang pangalan, user at password mula sa pahina ng resulta.
3. Tapusin ang installer at gawin ang administrator.

Sa loob ng isang minuto matapos magawa ang administrator, aalisin ng panel ang `/install/` location sa nginx at buburahin ang folder na `install`. Hanggang doon, nagpapakita ang tab na Overview ng link papunta sa installer.

## Tab na WordPress

Available lamang para sa mga website kung saan ang panel ang nag-install ng WordPress. Pinapatakbo ng panel ang WP-CLI bilang sariling account ng website, kaya laging tama ang may-ari ng mga file. [Mag-back up](/websites/backups/) bago mag-update.

- **Bersyon**, address at link na **Open wp-admin**. Kapag may mas bagong release, lalabas ang button na **Update to x.y.z**.
- **Mag-install ng plugin o theme**: maghanap sa wordpress.org at i-click ang **Install**, o maglagay ng pangalan ng package (slug) tulad ng `contact-form-7`. Nag-i-install lamang mula sa wordpress.org.
- Mga naka-install na **Plugin** at **Theme**: tingnan ang bersyon at status, at **Activate / Deactivate / Update / Delete**. Inaalis din ng pagbura ang mga file ng item.
