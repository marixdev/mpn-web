---
title: Panimula
description: "Ano ang Mini Panel: isang magaan na VPS control panel sa iisang Go binary para sa mga website, database, email, SSL at backup."
---

## Suporta at limitasyon ng 1.5.0

- Minimum 256 MiB RAM; 512 MiB ang inirerekomenda. Sa 256 MiB: static, reverse proxy, PHP at SQLite CLI; nakatago ang pamamahala ng database, mabibigat na serbisyo at background app. Hindi opisyal na suportado ang 128 MiB.
- Gumagamit ang Alpine Linux 3.25 (amd64/arm64) ng OpenRC at native musl packages. Nakapirmi ang HTTPS panel sa 2610; public ang website (80/443) bilang default at hiwalay ang SSH/SFTP. Walang MySQL o PageSpeed sa Alpine; available ang MariaDB, PostgreSQL at Valkey (Redis protocol) sa full profile.

Ang Mini Panel (`mpn`) ay isang admin panel para sa web server na isinulat sa Go at ibinibigay bilang iisang binary. Ginawa ito para sa mga VPS na mababa ang specs (simula sa 256 MiB RAM), nang hindi nangangailangan ng mga container o hiwalay na Go runtime.

## Ano ang pinamamahalaan ng Mini Panel

- **Mga Website**: PHP, Node.js, Python, Go / Linux binary, static, reverse proxy — bawat uri ay may sariling tab ng mga setting.
- **Mga Database**: MariaDB, MySQL o PostgreSQL, na may nakalaang account para sa bawat database at access sa browser sa pamamagitan ng phpMyAdmin o Adminer.
- **Redis / Memcached**: Redis at Memcached na may mga pribadong socket, hiwalay na site user at mako-configure na limitasyon sa memory.
- **Email**: Postfix + Dovecot + OpenDKIM, na may webmail para sa bawat domain.
- **SSL**: Let's Encrypt na may awtomatikong pag-renew, o ang sarili mong certificate.
- **Mga Backup**: awtomatikong backup tuwing gabi, pinananatili ang pinakahuling 7, at kinokopya sa labas ng server papunta sa Google Drive, S3, Backblaze B2, SFTP, WebDAV o FTP.
- **Firewall**: gumagamit ng nftables at pinananatiling bukas ang mga port ng SSH at panel sa mga default nitong rule.
- **Seguridad**: ModSecurity at fail2ban, kasama ang opsyonal na YARA scan na nag-uulat ng kahina-hinalang PHP at JavaScript nang hindi nagbubura ng mga file.
- **Pagmo-monitor**: CPU, memory, disk at network nang real time.

## Para saan ang Mini Panel

Ang Mini Panel ay para sa mga taong mismong nagpapatakbo ng isa o ilang maliliit na VPS at gustong mag-host dito ng mga website, database at email nang hindi nagta-type ng mga command para sa bawat gawain. Ang panel ang humahawak sa pang-araw-araw na trabaho: paggawa ng mga website, pag-isyu ng mga SSL certificate, mga backup, pagbubukas ng mga firewall port at pagbabasa ng mga log.

Dinisenyo ang Mini Panel para gumamit ng kaunting memory. Hindi kailangan ng panel mismo ang MySQL o PHP. Kailangan sa pag-install ang isang VPS na may hindi bababa sa 256 MiB ng RAM. Nakadepende ang aktuwal na pangangailangan sa memory sa mga website at serbisyong pinapatakbo mo.

## Pangkalahatang-ideya ng arkitektura

Nahahati ang panel sa dalawang magkahiwalay na bahagi:

1. **`mpn-web`** — tumatakbo nang walang root privileges, at nagseserbisyo lamang ng HTTP(S) interface.
2. **`mpn-root`** (helper) — tumatakbo bilang root, at isinasagawa ang mga totoong system command (paggawa ng mga website, pag-install ng mga serbisyo...).

Para sa mga pribilehiyadong operasyon ng system, nagpapadala ang web interface ng `ctl.Request` sa root helper. Ang paghihiwalay ng mga pribilehiyo ay nagpapaliit sa attack surface ng web process.

## Mga susunod na hakbang

- [I-install](/install/) sa iyong VPS.
- [Unang setup](/setup/) para gawin ang administrator account.
