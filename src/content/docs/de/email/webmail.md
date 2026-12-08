---
title: Webmail
description: Lesen und senden Sie E-Mails im Browser, über die E-Mail-Seite oder unter dem eigenen /webmail/ einer Website.
---

Mit Webmail können Sie E-Mails im Browser lesen und senden. Melden Sie sich mit der vollständigen E-Mail-Adresse und dem Postfachpasswort an.

## Server-Webmail

Auf der Seite [E-Mail](/de/email/) schaltet der Abschnitt **Webmail** Webmail für den gesamten Rechner ein oder aus. Es ist ein kleines, separates Go-Programm, das auf einem Port neben dem Port des Panels lauscht und das Zertifikat des Panels mitnutzt.

- Das Programm beendet sich nach 15 Minuten ohne Nutzung und startet neu, sobald jemand es öffnet. Im Leerlauf belegt es daher keinen RAM.
- Beim ersten Mal lädt das Panel das Programm herunter und prüft dessen Prüfsumme, bevor es installiert wird.
- Das Panel fügt eine Firewall-Regel für den Webmail-Port hinzu, wenn die Panel-Firewall aktiviert ist.
- Das Panel muss auf diesem Rechner installiert sein, da Webmail dessen Port und Zertifikat verwendet.

## Webmail auf der Domain einer Website

Die Karte **Webmail auf dieser Domain** im Tab „Übersicht“ der Website aktiviert Webmail unter dem eigenen `/webmail/` der Website, ohne zusätzliche Domain oder zusätzliches Zertifikat. Sie funktioniert auch mit zusätzlichen Domains.

Voraussetzungen:

- Der Mailserver und Webmail sind auf der E-Mail-Seite aktiviert.
- Die Website verfügt über [SSL](/de/websites/ssl/), da Passwörter nicht über eine unverschlüsselte Verbindung eingegeben werden dürfen.
- Wenn die Website einen [benutzerdefinierten vHost](/de/websites/vhost/) verwendet, kann das Panel ihn nicht für Sie ergänzen. Fügen Sie den `/webmail/`-Block von Hand zum vHost hinzu.

:::caution
Webmail teilt sich den Origin mit der Website. Wenn die Website eine Schwachstelle zur Codeausführung hat, könnte die Mail von jemandem mitgelesen werden, der dort Webmail geöffnet hat. Aktivieren Sie es nur für Websites, denen Sie vertrauen.
:::

## Sprache

Webmail ist ein separates Programm und folgt daher noch nicht der Sprachumschaltung des Panels.
