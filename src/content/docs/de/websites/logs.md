---
title: Protokolle
description: Zugriffs-, Fehler- und Anwendungsprotokolle einer Website anzeigen und durchsuchen.
---

:::note
Systemd-Hintergrunddienste, rohe vHosts und systemd-Protokollanweisungen gelten für Debian/Ubuntu und EL, nicht Alpine. Unter Alpine verfügbare Website-Protokolle nutzen. Rohe vHosts dürfen nur globale Administratoren bearbeiten.
:::

Der Tab **Logs** zeigt die letzten Zeilen der Protokolle der Website, die neuesten stehen unten. Er ist schreibgeschützt: Hier kann nichts bearbeitet oder gelöscht werden.

## Protokolltypen

Wählen Sie oben rechts einen Typ aus:

- **Access**: jede Anfrage, die an die Website gesendet wird.
- **Error**: Nginx-Fehler.
- **Application**: nur für Node.js- und Python-Websites, gelesen aus dem systemd-Dienst der Website.

## Suche und Zeilenanzahl

- **Search** filtert die Zeilen, die den eingegebenen Text enthalten (bis zu 100 Zeichen).
- **Lines** legt fest, wie viele der letzten Zeilen angezeigt werden.
- Klicken Sie auf **Show**, um die Einstellungen anzuwenden.

Über dem Protokollfeld sehen Sie den Dateipfad, die Dateigröße, die Anzahl der passenden Zeilen und ein Badge **Truncated**, wenn das Ergebnis zu lang ist. Existiert die Datei noch nicht, zeigt das Panel den Pfad an, den es gesucht hat.

## Protokollrotation

Alte Protokolle werden täglich rotiert, und es werden 14 Kopien aufbewahrt.

:::tip
Wenn eine Website einen 500- oder 502-Fehler zurückgibt, öffnen Sie zuerst das Protokoll **Error** und anschließend **Application** (bei Node.js und Python), um die Ursache zu finden.
:::
