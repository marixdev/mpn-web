---
title: Telegram-Benachrichtigungen
description: Erhalte eine Telegram-Nachricht, wenn ein Server oder eine Website ein Problem hat, für einen Rechner oder für viele.
---

![The Telegram page](../../../../assets/screenshots/en/notify.png)

Mini Panel kann eine Telegram-Nachricht senden, wenn etwas schiefgeht: Ein Dienst stoppt, eine Website antwortet nicht, die Festplatte läuft voll oder sich jemand von einer neuen Adresse aus anmeldet. Ein Panel ist der **Hub**. Er verwaltet den Bot, sammelt die Berichte deiner anderen Server (der **Agents**) und sendet die Nachrichten für alle in einen Chat.

Die Benachrichtigungen laufen in einem eigenen Dienst, `mpn-notify`, und funktionieren daher weiter, während das Panel neu startet oder aktualisiert wird.

## Den Hub einrichten

1. Sende in Telegram `/newbot` an [@BotFather](https://t.me/BotFather) und folge den Schritten. Du erhältst ein Token.
2. Öffne **Telegram** im Panel-Menü. Füge unter **This machine is the hub** das Token ein, gib dem Rechner einen Namen und wähle die Sprache der Nachrichten.
3. Sende `/start` an deinen Bot. Füge den Bot bei einer Gruppe zur Gruppe hinzu und sende `/start` dort.
4. Lade die Seite neu, wähle den Chat und klicke auf **Send the alerts to this chat**. Eine Testnachricht trifft ein.

Mit nur einem Server ist das alles, was du brauchst.

## Weitere Server hinzufügen

1. Gib auf dem Hub unter **Add a machine** einen Namen für den neuen Server ein und die Adresse des Hub-Panels, wie der andere Server sie erreicht (zum Beispiel `https://203.0.113.10:2610`). Klicke auf **Make a pairing code**.
2. Kopiere den Code. Er wird nur einmal angezeigt, funktioniert nur einmal und läuft nach 1 Stunde ab.
3. Öffne auf dem anderen Server **Telegram**, füge den Code unter **This machine reports to a hub** ein und klicke auf **Connect**.

Der Agent meldet sich jede Minute. Der Code enthält den Fingerabdruck des Hub-Zertifikats, sodass ein selbstsigniertes Zertifikat funktioniert und kein anderer Server sich als Hub ausgeben kann. Der andere Server muss den Panel-Port des Hubs über HTTPS erreichen können.

Die Seite des Hubs listet jeden Rechner mit CPU, Arbeitsspeicher, Festplatte, Version und letztem Bericht auf. **Remove the machine** widerruft den Schlüssel des Rechners.

## Was gemeldet wird

| Art | Wann |
| --- | --- |
| Ressourcen | CPU oder Arbeitsspeicher mehrere Minuten in Folge über dem Grenzwert (Standard 90 % für 5 Minuten), Festplatte über dem Grenzwert (Standard 90 %) |
| Dienste | nginx, PHP-FPM, die Datenbank, Mail oder fail2ban stoppt |
| Websites | eine Website antwortet nicht über nginx, geprüft alle 2 Minuten |
| Sicherheit | eine Anmeldung von einer neuen IP-Adresse, viele fehlgeschlagene Anmeldungen, fail2ban sperrt eine Adresse |
| Betrieb | ein Backup schlägt fehl oder gelingt, ein Zertifikat läuft bald ab oder lässt sich nicht erneuern, eine neue Mini-Panel-Version |
| Wichtige Änderungen | die im [Aktivitätsprotokoll](/de/activity/) als Wichtig markierten Einträge |

Ein Problem muss bei zwei Prüfungen in Folge auftreten, bevor es gesendet wird, sodass ein kurzer Aussetzer nicht gemeldet wird. Du erhältst eine Nachricht, wenn es beginnt, alle 30 Minuten eine Erinnerung, solange es andauert, und eine Nachricht, wenn es endet.

Die Grenzwerte und Arten werden einmal auf dem Hub unter **What is reported** festgelegt. Jeder Rechner kann eigene Regeln haben: Klicke daneben auf **Edit**.

## Wenn ein Rechner verstummt

- Ein Agent, der seit **3 Minuten** nichts gemeldet hat, wird als verloren gemeldet, und erneut, sobald er zurückkehrt.
- Ist der Hub selbst ausgefallen, bemerkt das jeder Agent nach 3 Minuten und sendet seine Benachrichtigungen direkt an Telegram, mit dem Bot, den der Hub geteilt hat. Antwortet der Hub wieder, meldet der Agent das einmal.

## Bot-Befehle

Sende `/status` an den Bot im gewählten Chat, um eine Übersicht aller Rechner zu erhalten. Der Bot antwortet nur in diesem Chat.

## Benachrichtigungen ausschalten

Gib unter **Turn alerts off** `off` ein und bestätige. Auf dem Hub sendet der Bot dann nichts mehr und die Berichte der Agents schlagen fehl; die Liste der Agents bleibt erhalten. Auf einem Agent hört er auf zu melden; entferne ihn auf dem Hub.

Das Token wird nur in `/etc/mpn/notify.json` gespeichert und ist für root lesbar. Agents behalten eine Kopie, um direkt zu senden, wenn der Hub ausgefallen ist.
