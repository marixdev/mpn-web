---
title: Hintergrunddienste
description: Hält das dauerhaft laufende Programm einer Website, etwa einen Queue-Worker oder Scheduler, unter systemd als eigenes Konto der Website am Laufen.
---

:::note
Systemd-Hintergrunddienste, rohe vHosts und systemd-Protokollanweisungen gelten für Debian/Ubuntu und EL, nicht Alpine. Unter Alpine verfügbare Website-Protokolle nutzen. Rohe vHosts dürfen nur globale Administratoren bearbeiten.
:::

![Der Tab „Background"](../../../../assets/screenshots/de/site-background.png)

Auf dem Tab **Background** fügen Sie Programme hinzu, die systemd für die Website dauerhaft am Laufen hält, zum Beispiel einen Queue-Worker (`php artisan queue:work`), einen Scheduler oder einen kleinen Node.js-Server. Für Aufgaben, die nach einem Zeitplan laufen und dann enden, verwenden Sie [Cron](/websites/cron/).

Das Programm läuft unter dem eigenen Konto der Website, nie als root. Wenn es beendet wird, startet systemd es erneut.

## Dienst hinzufügen

1. Geben Sie einen **Namen** für den Dienst ein.
2. Legen Sie das **Speicherlimit** fest: `0` für den Standardwert dieses Servers (siehe [Speicheranteil](#memory-share)) oder einen Wert zwischen 32 und 4096 MB.
3. Geben Sie die **Argumente** ein. Das erste Argument ist das Skript, relativ zum Ordner der Website. Das Panel setzt die Laufzeitumgebung davor: PHP, Node.js oder das Python der Website. Auf einer Laravel-Website führt zum Beispiel `artisan queue:work --tries=3` den Befehl `php artisan queue:work --tries=3` aus.
4. Lassen Sie **Start it now and keep it running** angehakt, um den Dienst sofort zu starten.
5. Klicken Sie auf **Add**.

Setzen Sie ein Argument, das Leerzeichen enthält, in Anführungszeichen. Shell-Zeichen wie `` ; | & $ ` ( ) { } < > `` sind nicht erlaubt, weil die Argumente ohne Shell direkt an das Programm übergeben werden.

Benutzer mit der Rolle **Manage** oder **Full** für die Website können deren Hintergrunddienste hinzufügen und ändern. Siehe [Benutzer](/users/).

## Speicheranteil

Alle Hintergrunddienste aller Websites teilen sich ein systemd-Slice, `mpn-bg.slice`. Standardmäßig beträgt das gemeinsame Speicherlimit 40 % des Arbeitsspeichers des Servers. Es ist ein einziges Limit für den ganzen Server, nicht 40 % pro Website oder pro Dienst.

**MariaDB/MySQL, PHP-FPM, nginx, das Panel und die Haupt-Webprozesse von Node.js/Python laufen außerhalb dieses Slice.** Die 40 % sind eine Obergrenze und kein im Voraus zugewiesener Speicher. Die übrigen 60 % sind für die anderen Dienste weder reserviert noch garantiert. Ein Server mit 1 GB kann trotzdem Speicher verlieren, wenn die gesamte Last mehr benötigt, als vorhanden ist.

Ein Dienst, dessen **Speicherlimit** auf `0` steht, verwendet den Serverstandard: ein Viertel des gemeinsamen Limits, mindestens 32 MB. Der Tab zeigt dies als „(default)“ an. Ein explizites Limit pro Dienst setzt das gemeinsame Limit nicht außer Kraft. Bevor das gemeinsame harte Limit erreicht wird, übt `MemoryHigh` Speicherdruck aus. Lässt sich am harten Limit kein Speicher freigeben, kann der Kernel Prozesse innerhalb des Slice beenden. systemd kann sie gemäß der Neustartrichtlinie des Dienstes erneut starten.

Die Einstellungen für Datenbankpuffer und Verbindungen sowie die On-Demand-Worker und die maximale Anzahl an Kindprozessen von PHP-FPM werden separat konfiguriert. Diese Einstellungen sind keine harte Grenze für den insgesamt von Datenbank und PHP genutzten Speicher. Telegram-Benachrichtigungen melden Probleme; sie erzwingen kein Speicherlimit und verhindern keinen Out-of-Memory-Fall.

### Limit anzeigen und ändern

Zeigen Sie per SSH als root den aktuellen Anteil an:

```sh
mpn bg limit
```

Um das gemeinsame Limit zum Beispiel auf 20 % des Arbeitsspeichers des Servers zu senken:

```sh
mpn bg limit -percent 20 -apply
```

Der zulässige Bereich liegt bei 10–90 %. Das Beispiel ist keine geprüfte Empfehlung für jeden Server mit 1 GB. Wählen Sie das Limit anhand des Speichers, den Betriebssystem, Websites, Datenbank und andere Dienste unter einer repräsentativen Last benötigen. Ein niedrigeres Limit kann einen Worker stoppen, der mehr Speicher braucht.

### Bestehende Dienste aktualisieren

Erzeugen Sie nach dem Update auf 1.2.6 die Dienste, die von einer älteren Version geschrieben wurden, neu, damit sie dem Slice beitreten und die geltenden Limits erhalten:

```sh
mpn bg sync -all -apply
```

Ohne `-apply` gibt der Befehl nur den Plan aus und ändert nichts. Dienste mit explizitem Speicherlimit behalten diese Einstellung und unterliegen zusätzlich dem gemeinsamen Limit.

Ab 1.2.7 gehören auch die Redis- und Memcached-Instanzen pro Website zu diesem Pool. Ihr Speicher zählt zum selben gemeinsamen Limit. PostgreSQL liegt wie MariaDB/MySQL und PHP-FPM außerhalb davon.
