---
title: Mga File
description: Pamahalaan ang mga file ng isang website sa browser, kasama ang pag-upload, pag-edit, pag-compress, mga pahintulot, pag-cut, pag-copy at pag-paste.
---

Ang tab na **Files** ay ang file manager ng website. Ang bawat aksyon ay tumatakbo bilang system account ng website sa pamamagitan ng SFTP, kaya ang mga file lang ng website na iyon ang maaari nitong galawin at eksaktong mga pahintulot lang ng account na iyon ang taglay nito.

![Ang tab na Files na nagpapakita ng direktoryong htdocs](../../../../assets/screenshots/fil/site-files.png)

## Mga Kinakailangan

Kailangan ng tab na Files na naka-enable ang SSH/SFTP login para sa website, tingnan ang [SSH/SFTP](/websites/ssh/). Kung sinasabi ng panel na hindi ito makapag-sign in bilang account ng website, buksan ang card na SSH/SFTP at suriin ang panel key.

## Pag-browse

- Ipinapakita ng path bar sa itaas ang nakabukas na direktoryo. I-click ang bahagi ng path para bumalik doon, o i-click ang **Up one level**.
- I-click ang pangalan ng direktoryo para buksan ito. I-click ang pangalan ng text file para i-edit ito.
- Itinatago ng **Filter by name** ang mga entry na hindi tugma sa tina-type mo.
- I-click ang header ng column na **Name**, **Size** o **Modified** para mag-sort.

Hanggang 5,000 entry ang ipinapakita ng bawat direktoryo. Kung mas marami pa rito, sasabihin ito ng panel; gamitin ang [Terminal](/websites/terminal/) o SFTP para makita ang lahat.

## Paglikha at pag-upload

- Ang **New file** at **New directory** ay lumilikha ng entry sa nakabukas na direktoryo.
- Ang **Upload** ay nagbubukas ng file picker. Maaari mo ring i-drag ang mga file papunta sa pahina. May lalabas na progress bar habang nag-a-upload. Lagyan ng tsek ang **Overwrite existing files** para palitan ang mga file na may parehong pangalan.

Hanggang 1 GB ang bawat upload.

## Pagpili ng ilang entry

Lagyan ng tsek ang kahon sa kaliwa ng bawat hilera, o ang kahon sa header ng talahanayan para piliin lahat. Kapag may napiling mga entry, lilitaw ang toolbar na may **Cut**, **Copy**, **Compress selected**, **Change permissions** at **Delete**. I-click ang **Clear selection** para kanselahin.

## Right-click menu

I-right-click ang isang entry para buksan ang menu nito. Nakadepende ang menu sa entry: ang mga file ay may **Download** (ang mga text file ay may **Edit** din, ang mga ZIP file ay may **Extract** din), ang mga direktoryo ay may **Open**. I-right-click ang walang lamang bahagi para sa **Upload**, **New file**, **New directory**, **Refresh** at **Paste**.

![Right-click menu sa index.html](../../../../assets/screenshots/en/site-files-menu.png)

## Cut, copy at paste

1. Pumili ng isa o higit pang entry, pagkatapos ay piliin ang **Cut** o **Copy** (mula sa toolbar, sa right-click menu o sa shortcut).
2. Buksan ang target na direktoryo. Ipinapakita ng bar sa itaas ng talahanayan kung ilang entry ang naghihintay na i-paste.
3. I-click ang **Paste N entries here**, o i-right-click ang isang direktoryo at piliin ang **Paste** para mag-paste doon.

![Ang paste bar at ang right-click menu sa isang direktoryo](../../../../assets/screenshots/en/site-files-paste.png)

Ang **Cut** ay naglilipat ng mga entry, ang **Copy** ay gumagawa ng mga kopya. I-click ang **Cancel** sa paste bar para alisin ang mga ito. Nananatili lang ang listahan ng naghihintay sa nakabukas na tab ng browser at gumagana lang sa loob ng parehong website.

Hindi maaaring i-paste ang isang direktoryo sa sarili nito o sa isa sa mga subdirectory nito. Kung magkaroon ng error sa kalagitnaan, iuulat ng panel kung ilang file at direktoryo ang naproseso nito bago ang error.

## Pag-edit ng mga file

Piliin ang **Edit** para buksan ang file sa editor na may syntax highlighting. Pindutin ang **Ctrl+S** para i-save. Ang mga text file lang na wala pang 2 MB ang binubuksan ng panel.

Kung binago ang file sa ibang lugar matapos mo itong buksan, hindi ito agad ino-overwrite ng panel at sasabihan ka nito. Mananatili sa pahina ang iyong mga pag-edit; mag-save muli para mag-overwrite.

## Pag-compress at pag-extract

- Ang **Compress** (o **Compress selected**) ay lumilikha ng ZIP file sa nakabukas na direktoryo. Ikaw ang pipili ng pangalan nito.
- Ang **Extract** ay nag-a-unpack ng ZIP file sa nakabukas na direktoryo. Lagyan ng tsek ang **Overwrite when extracting** para palitan ang mga umiiral na file.

Nilalaktawan ng panel ang mga link at espesyal na file sa loob ng ZIP, at tinatanggihan nito ang mga ZIP file na magsusulat sa labas ng target na direktoryo.

## Pagbabago ng mga pahintulot

Pumili ng isa o higit pang file o folder at pindutin ang **F8** upang buksan ang **Baguhin ang mga pahintulot** (chmod). Suriin ang napili at kumpirmahin ito sa dialog.

Ang **Change permissions** ay nagbubukas ng dialog na may siyam na kahon (mga pahintulot sa read, write at execute para sa owner, group at iba pa) o isang octal field gaya ng `644`. Para sa mga direktoryo, maaari mong ilapat ang pagbabago sa laman nito nang recursive, at piliin ang mga file lang, mga direktoryo lang o pareho. Karaniwang halaga: mga file `644`, mga direktoryo `755`.

Kung wala sa group ng direktoryo ang account ng website, maaaring alisin ng system ang setgid bit nito kapag nagbago ang mga pahintulot. Sasabihan ka ng panel kapag nangyari ito.

## Mga keyboard shortcut

Gumagana lang ang mga shortcut kapag hindi ka nagta-type sa isang field.

| Key | Aksyon |
|---|---|
| **F2** | Palitan ang pangalan ng napiling entry |
| **F8** | Buksan ang dialog ng mga pahintulot (chmod) para sa mga napiling item |
| **Delete** | Burahin ang mga napiling entry |
| **Ctrl+X** | Cut |
| **Ctrl+C** | Copy (kapag walang napiling text sa pahina) |
| **Ctrl+V** | I-paste sa nakabukas na direktoryo |
| **Esc** | Isara ang menu, i-clear ang pagpili |

:::caution
Hindi na mababawi ang pagbura. Ang binurang direktoryo ay sasama ang lahat ng laman nito. Gumawa ng [backup](/websites/backups/) bago magbura ng anumang mahalaga.
:::
