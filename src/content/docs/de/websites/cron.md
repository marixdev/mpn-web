---
title: Cron
description: "Wiederkehrende Befehle für eine Website mit Cron-Jobs planen, die unter dem eigenen Linux-Konto der Website laufen."
---

Der Tab **Cron** verwaltet die geplanten Jobs einer Website. Jeder Job läuft unter dem eigenen Systemkonto der Website und kann daher nicht auf die Dateien einer anderen Website zugreifen.

## Jobliste

Die Tabelle zeigt jeden Job in vier Spalten:

- **Läuft**: der Zeitplan in lesbarer Form, bei Abweichung zusätzlich mit dem rohen Cron-Ausdruck.
- **Befehl**: der Befehl, der ausgeführt wird.
- **Status**: Ein oder Aus.
- **Aktionen**: **Pausieren** / **Fortsetzen** und **Löschen**.

Beim Pausieren bleibt der Job erhalten, wird aber nicht mehr ausgeführt. Das ist praktisch für eine vorübergehende Abschaltung.

## Job hinzufügen

1. Wählen Sie unter **Läuft** einen vorgegebenen Zeitplan aus (Standard ist täglich um 3 Uhr morgens).
2. Für einen eigenen Zeitplan tragen Sie in **Oder ein eigener Zeitplan** fünf durch Leerzeichen getrennte Felder ein: `minute hour day month weekday`, zum Beispiel `*/10 8-18 * * 1-5`. Wenn dieses Feld ausgefüllt ist, ersetzt es die Vorgabe links.
3. Geben Sie den **Befehl** ein und klicken Sie auf **Hinzufügen**.

Jede Website hat eine maximale Anzahl an Jobs, die neben der Schaltfläche „Hinzufügen“ angezeigt wird.

## Den Befehl schreiben

- Der Befehl wird über `/bin/sh` ausgeführt, mit dem Home-Verzeichnis der Website als Arbeitsverzeichnis.
- Verwenden Sie vollständige Pfade, zum Beispiel `php8.4 /home/<website-name>/htdocs/cron.php`.
- Die Ausgabe wird verworfen. Um sie zu behalten, hängen Sie `>> ~/cron.log 2>&1` an den Befehl an.

:::tip
Deaktivieren Sie bei WordPress den integrierten `WP_CRON` und rufen Sie `wp-cron.php` von hier aus nach einem festen Zeitplan auf. So hängen geplante Aufgaben nicht vom Besucherverkehr ab.
:::
