---
title: Terminal
description: Isang command line sa browser, naka-sign in bilang sariling account ng website.
---

Ang tab na **Terminal** ay nagbubukas ng command-line session sa browser, naka-sign in bilang sariling system account ng website. Ang session ay may mga pahintulot lamang ng account na iyon at hindi nito maaaring galawin ang ibang mga website.

## Mga Kinakailangan

Kailangan ng terminal na naka-enable ang SSH/SFTP login para sa website, tingnan ang [SSH/SFTP](/websites/ssh/). Kung naka-off ito, magpapakita ang tab ng abiso na may link papunta sa Overview kung saan maaari mo itong i-on.

## Mga estado ng session

- **Connecting…** pagkatapos ay **Connected**.
- **Session ended**: nag-type ka ng `exit` o isinara ang session.
- **Could not connect**: kadalasan ay sira ang key ng panel. Buksan ang SSH/SFTP card sa Overview sa Overview at i-click ang **Restore key**.

Ang terminal at ang file manager ay kumokonekta sa pamamagitan ng SSH sa mismong server, sa port kung saan nakikinig ang sshd. Ang port na hindi 22, na itinakda ng iyong provider o binago sa [Firewall › Service ports](/firewall/#service-ports), ay awtomatikong natutukoy.

May limitasyon ang bilang ng mga terminal na maaaring bukas nang sabay-sabay. Kung mag-ulat ang panel ng masyadong maraming terminal, isara ang mga mas lumang session at subukan muli.

## Mga naka-save na command at history

Mag-save ng isang linya ng command para sa iyong panel account at website. Ipasok ang command, suriin ito at pindutin ang Enter. Makikita ng admin ang oras sa UTC, user at command na ipinadala sa Bash sa loob ng hanggang 72 oras. Hindi kasama ang input sa sariling prompt ng isang programa.
