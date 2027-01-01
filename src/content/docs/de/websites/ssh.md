---
title: SSH/SFTP
description: SSH/SFTP-Anmeldung aktivieren, das Passwort zurücksetzen und den Schlüssel des Panels wiederherstellen.
---

:::note
Das volle Alpine-Speicherprofil (nominell ab 512 MiB) unterstützt den WordPress-Manager und Ein-Klick-PHP-Apps mit Nginx oder Apache-Hybrid sowie nativem oder selbst kompiliertem PHP gemäß Mindestversion (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2). PHP 8.1/8.2 nutzen bei Bedarf ein geprüftes intl-Modul. Für Composer-Apps wird 1 GiB RAM empfohlen. Altes PHP dient nur der Kompatibilität; Sicherheitsprüfungen der Abhängigkeiten bleiben aktiv. SSH/SFTP wird pro Website aktiviert.
:::

SSH/SFTP ist eine Karte im Tab [Übersicht](/websites/overview-tab/) und kein eigener Tab. Die alte Adresse `/sites/<name>/ssh` funktioniert weiterhin und leitet auf die Übersicht weiter.

Verwenden Sie sie, um Dateien hochzuladen und die Website über die Kommandozeile oder SFTP-Software zu verwalten.

## Verbindungsdetails

Die Karte zeigt **Host**, **Port**, **Account** und **Status** (An / Aus). Klicken Sie auf ein Feld, um seinen Wert zu kopieren.

## Anmeldung aktivieren

Klicken Sie auf **Anmeldung aktivieren**. Das Panel erzeugt ein zufälliges Passwort und zeigt es **nur einmal** auf der Ergebnisseite an. Das Panel speichert es nirgends, kopieren Sie es daher sofort.

## Passwort zurücksetzen

**Passwort zurücksetzen** setzt das alte Passwort sofort außer Kraft. SFTP-Software und alle, die den Account verwenden, müssen das neue eingeben, das ebenfalls nur einmal angezeigt wird.

## Anmeldung deaktivieren

**Anmeldung deaktivieren** sperrt das Passwort=[REDACTED_PASSWORD] Account kann sich nicht mehr über SSH oder SFTP anmelden. Die Website läuft weiter. Wenn Sie die Anmeldung erneut aktivieren, wird ein neues Passwort erstellt.

Solange die Anmeldung deaktiviert ist, sind auch das [Terminal](/websites/terminal/) und der Dateimanager des Panels nicht verfügbar.

## Der Schlüssel des Panels

Das Terminal und der Dateimanager melden sich mit einem separaten Schlüssel an, benötigen also das obige Passwort nicht. Der Schlüssel zeigt einen von drei Status an:

- **Anmeldung möglich**: normal.
- **Anmeldung nicht möglich, wiederherstellen**: Klicken Sie auf **Schlüssel wiederherstellen**, und das Panel installiert den Schlüssel erneut.
- **Nicht geprüft**.
