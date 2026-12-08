---
title: Dienste
description: Starten, stoppen, neu laden und installieren Sie die Komponenten, die Mini Panel verwaltet.
---

![Die Seite „Dienste"](../../../../assets/screenshots/en/services.png)

Die Seite **Dienste** listet auf, was Mini Panel auf dem Server verwaltet. Installierte Komponenten können Sie hier direkt starten, stoppen oder neu laden. Komponenten, die nicht installiert sind, lassen sich mit einer Schaltfläche installieren.

## Dienstgruppen

- **Hintergrunddienste**: der Webserver sowie Sicherheits- und Mailserver-Programme. Die Mail-Suite und fail2ban werden über ihre eigenen Seiten installiert.
- **Datenbankserver**: MariaDB oder MySQL (eines von beiden), optional zusätzlich PostgreSQL. Wählen Sie die Version vor der Installation aus.
- **PHP-Versionen**: Installieren Sie weitere, wenn eine Website sie benötigt. Eine Version läuft nur, wenn eine Website sie verwendet. Eine frisch installierte Version wird deshalb als gestoppt angezeigt.
- **Node.js-Versionen**: werden nach `/opt/node` installiert. Eine Node-Website wählt ihre Version beim Erstellen oder in ihren Einstellungen.
- **Tools**: phpMyAdmin, das über die Schaltfläche im Tab [Datenbanken](/de/websites/databases/) jeder Website geöffnet wird. Ab Version 1.2.0 wird phpMyAdmin bei der Installation von MariaDB oder MySQL mitinstalliert.

## Zustände und Aktionen

Zustände: **Nicht installiert**, **Installiert**, **Läuft**, **Gestoppt**, **Fehlgeschlagen**.

- **Neu laden**: liest die Konfiguration neu ein, ohne bestehende Verbindungen zu trennen.
- **Neustart**: stoppt den Dienst und startet ihn danach wieder.
- **Stoppen**: Websites, die den Dienst nutzen, funktionieren nicht richtig, bis er wieder gestartet wird. Das Panel fragt vorher nach einer Bestätigung.
- **Installieren**: kann einige Minuten dauern. Schließen Sie die Seite daher nicht.
- **Entfernen**: siehe unten.

Das Panel, SSH und die Firewall stehen nicht in dieser Liste, weil Sie durch ihr Stoppen den Zugriff verlieren würden.

## PostgreSQL und Caching (1.2.7)

Installieren Sie PostgreSQL 17 oder 18 aus den PGDG-Repositories zusätzlich zu MariaDB oder MySQL. Adminer wird mit PostgreSQL installiert, phpMyAdmin mit MariaDB/MySQL. Öffnen Sie beide über den Tab [Datenbanken](/de/websites/databases/) der Website.

Installieren Sie Redis oder Memcached hier und aktivieren Sie anschließend für jede Website eine eigene Instanz im Tab [Übersicht](/de/websites/overview-tab/). Die Pakete allein aktivieren das Caching nicht für alle Websites.

### Ältere PHP-Versionen mit MySQL 8

Die Installation von PHP 7.3 oder älter aktiviert in `99-mpn_legacy.cnf` das alte Passwort-Plugin von MySQL und startet MySQL neu. Schlägt der Start fehl, entfernt das Panel diese Datei und startet MySQL erneut. Bestehende Datenbankbenutzer behalten ihre stärkere Authentifizierung, bis ihr Passwort im Tab „Datenbanken" oder mit `mpn db passwd` zurückgesetzt wird. Durch dieses Zurücksetzen wechseln sie zum alten Plugin. Nutzen Sie diesen Kompatibilitätsweg nur für Anwendungen, die ihn benötigen.

## Dienste entfernen

PHP- und Node.js-Versionen, fail2ban, Redis, Memcached und PostgreSQL können Sie auf dieser Seite entfernen, wenn sie nicht verwendet werden. Geben Sie zur Bestätigung den Namen ein. Stellen Sie Websites auf eine andere Laufzeitumgebung um, deaktivieren Sie deren Cache-Instanzen oder entfernen Sie deren PostgreSQL-Datenbanken, bevor Sie die entsprechende Komponente entfernen.

phpMyAdmin und Adminer haben keine eigene Schaltfläche zum Entfernen, da sie zu ihrem Datenbankserver gehören. MariaDB, MySQL und die Mail-Dienste können hier nicht entfernt werden. Das Entfernen des gesamten Panels ist ein separater Vorgang: siehe [Deinstallation](/install/#uninstalling). Entfernungen werden im [Aktivitätsprotokoll](/de/activity/) festgehalten.
