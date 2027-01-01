---
title: Datenbanken
description: Datenbanken erstellen und löschen, Datenbankpasswörter ändern und phpMyAdmin oder Adminer öffnen.
---

## Unterstützung und Grenzen in 1.5.0

- SQLite optional, ohne Daemon. Unter Dienste installieren; im vollständigen Profil unter Website → Datenbanken private Dateien außerhalb des Webroots erstellen, löschen und verwalten. Zeilen/Tabellen bearbeiten und JSON, CSV sowie SQL-Literal-INSERT importieren/exportieren (100 Zeilen / 64 KiB pro Import, seitenweise Export). Kein beliebiges SQL oder vollständiger Dump; signierte Backups für vollständige Wiederherstellung.
- Backups enthalten konsistente WAL-fähige SQLite-Snapshots; Wiederherstellung überschreibt keine bestehende ID. Auf Alpine läuft der DNS-Agent separat mit OpenRC; autoritatives DNS benötigt TCP und UDP 53.

Auf dem Tab **Datenbanken** verwalten Sie die Datenbanken einer Website. Jede Datenbank hat einen eigenen Benutzer, der nur auf diese Datenbank zugreifen kann.

## Liste

Die Tabelle zeigt für jede **Datenbank und jeden Benutzer** (beide haben denselben Namen) die Aktionen **phpMyAdmin / Adminer**, **Passwort ändern** und **Löschen**.

## Datenbank hinzufügen

Das Feld **Name (optional)**:

- Leer: Es wird der Name der Website verwendet, wobei `-` durch `_` ersetzt wird.
- Ein Suffix wie `shop`: ergibt `<website-name>_shop`.
- Erlaubt sind nur Kleinbuchstaben a-z, Ziffern und Unterstriche. Der Name darf höchstens 32 Zeichen lang sein, einschließlich des Website-Präfixes.

Klicken Sie auf **Datenbank hinzufügen**. Das Passwort wird **nur einmal** direkt nach dem Erstellen angezeigt. Das System speichert es nicht, speichern Sie es daher selbst.

## Passwort ändern

Das bisherige Passwort wird sofort ungültig. Die Konfigurationsdatei der Website (`wp-config.php`, `.env` usw.) muss mit dem neuen Passwort aktualisiert werden. Auch das neue Passwort wird nur einmal angezeigt.

## Löschen

Dabei werden die Datenbank mit allen Daten und ihr Benutzer gelöscht. Dies **kann nicht rückgängig gemacht werden**. Erstellen Sie vorher eine [Sicherung](/websites/backups/), wenn die Daten wichtig sind.

## phpMyAdmin

Klicken Sie auf **phpMyAdmin**, um eine Admin-Sitzung in einem neuen Tab zu öffnen. Die Anmeldung erfolgt mit einem temporären Konto, das nur Rechte auf diese Datenbank hat und nach 30 Minuten oder beim Abmelden von phpMyAdmin abläuft. Das eigentliche Passwort der Datenbank bleibt unverändert und wird nirgends gespeichert.

## PostgreSQL und Verwaltung im Browser

Ab Version 1.2.7 können Sie **PostgreSQL 17 oder 18** unter **Dienste** installieren. Es stammt aus den PGDG-Repositories und kann neben MariaDB oder MySQL betrieben werden. PostgreSQL lauscht nur auf Loopback-Adressen und verwendet SCRAM-Passwortauthentifizierung.

Wählen Sie beim Hinzufügen einer Datenbank deren Server aus. Die Auswahl wird mit der Datenbank gespeichert und lässt sich später nicht mehr ändern. Ein Wechsel zwischen den Datenbank-Engines erfordert eine separate Datenmigration. Der Tab „Datenbanken" zeigt für jede Datenbank den zugehörigen Server an.

- **MariaDB / MySQL:** Öffnen Sie **phpMyAdmin**.
- **PostgreSQL:** Öffnen Sie **Adminer**, das zusammen mit PostgreSQL installiert wird. Das eigenständige Anmeldeformular von Adminer ist deaktiviert.

Beide Schaltflächen öffnen einen neuen Tab mit einem temporären Konto, das auf die ausgewählte Datenbank beschränkt ist. Es läuft nach 30 Minuten oder bei der Abmeldung ab. Verwenden Sie in Ihrer Anwendung die normalen Datenbank-Zugangsdaten der Website, nicht dieses temporäre Browser-Konto.

Das neue Design **Harbor** von phpMyAdmin und die dazu passende Gestaltung des Adminer-Bereichs bieten einen hellen und einen dunklen Modus. Auf einem bestehenden Server führen Sie `sudo mpn panel migrate -apply` aus, um das phpMyAdmin-Design zu installieren oder zu aktualisieren.

PostgreSQL-Sicherungen verwenden `pg_dump`, Wiederherstellungen verwenden `psql`. Siehe [Sicherungen](/websites/backups/).
