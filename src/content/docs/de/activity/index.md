---
title: Aktivitätsprotokoll
description: Sehen Sie, wer was im Panel getan hat, von welcher IP-Adresse aus und mit welchem Ergebnis.
---

![The Activity page](../../../../assets/screenshots/en/activity.png)

Die Seite **Aktivität** zeichnet auf, was über das Panel getan wurde: Anmeldungen, erstellte oder entfernte Websites, geänderte Dateien, Datenbanken, SSL, Backups sowie Änderungen an Firewall und Sicherheit. Jeder Eintrag zeigt die Uhrzeit, die IP-Adresse, die Website und ob die Aktion erfolgreich war. Die neuesten Einträge stehen oben.

Jede Website hat außerdem einen Tab **Aktivität**, der nur die Einträge dieser Website enthält.

## Filter

- **Website**, **Art** und **IP-Adresse** grenzen die Liste ein.
- Mit **Von** und **Bis** wählen Sie einen Datumsbereich.
- **CSV exportieren** lädt bis zu 1000 der neuesten Einträge herunter, die dem Filter entsprechen.

Einträge mit der Markierung **Wichtig** sind Änderungen, die sich schwer rückgängig machen lassen, zum Beispiel das Löschen einer Website oder einer Datenbank, das Ändern eines Passworts, das Ausschalten der Firewall oder das Entfernen eines Dienstes. Wenn [Telegram-Benachrichtigungen](/de/notify/) aktiviert sind, werden diese zusätzlich an Telegram gesendet.

## Was aufgezeichnet wird

- Einträge werden **90 Tage** lang aufbewahrt.
- Passwörter, Schlüssel, Zertifikate, Dateiinhalte und Eingaben im Terminal werden **nie** gespeichert. Vom Terminal wird nur aufgezeichnet, dass eine Sitzung geöffnet wurde.
- Nur der Root-Prozess des Panels schreibt das Protokoll, sodass niemand Einträge über das Panel ändern oder löschen kann.
- Arbeiten, die das Panel selbstständig ausführt, etwa das nächtliche Backup, zeigen **system** als IP-Adresse.
