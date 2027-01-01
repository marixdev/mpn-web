---
title: WordPress- und PHP-Anwendungen
description: WordPress oder ein PHP-Framework installieren sowie Plugins, Themes und Updates verwalten.
---

:::note
Unter Alpine unterstützt das volle Speicherprofil (nominell ab 512 MiB) den WordPress-Manager und Ein-Klick-PHP-Apps (WordPress, Laravel, CodeIgniter, CakePHP, Yii, phpBB) mit nativem PHP 8.3–8.5 und Nginx. Für Composer-Anwendungen wird 1 GiB empfohlen. Älteres, selbst kompiliertes PHP und Apache-Hybrid werden von diesen Installern nicht unterstützt. SSH/SFTP wird pro Website separat aktiviert.
:::

## Eine Anwendung installieren

Für eine PHP-Website können Sie entweder beim Erstellen ([Website hinzufügen](/websites/add/)) oder später im Tab „Übersicht“ eine Anwendung auswählen, die das Panel herunterlädt und konfiguriert:

| Code | Document Root | Hinweise |
|---|---|---|
| **WordPress** | `htdocs` | Fügt einen Tab **WordPress** für die Verwaltung hinzu |
| **Laravel** | `public` | Erstellt `.env` und eine Datenbank |
| **CodeIgniter 4** | `public` | Erstellt `.env` und eine Datenbank |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Läuft im Produktionsmodus |
| **phpBB** | `htdocs` | Forum. Erstellt eine Datenbank; die Einrichtung schließen Sie im Installer von phpBB ab (siehe unten) |

Jede Anwendung benötigt eine Mindestversion von PHP. Verwendet die Website ein älteres PHP, weist das Panel darauf hin, und Sie ändern die Version im Tab „Übersicht“.

- Das Web-Verzeichnis muss **leer** sein. Das Panel überschreibt niemals Ihre Dateien.
- Der Code wird von der offiziellen Quelle heruntergeladen und per Prüfsumme verifiziert.
- Geben Sie für WordPress den Titel, den Admin-Namen, die E-Mail-Adresse und die Sprache ein. Das Admin-Passwort wird zufällig generiert und **einmalig** auf der Ergebnisseite angezeigt. Die Installation dauert ein bis einige Minuten.
- Schlägt die Installation fehl, räumt das Panel das Heruntergeladene auf, die Website bleibt bestehen, und Sie können es im Tab „Übersicht“ erneut versuchen.

Wählen Sie „Empty, I'll upload my own code“, um Code selbst per SFTP oder über den Tab „Dateien“ hochzuladen.

## phpBB

Das Panel lädt phpBB 3.3.19 von phpbb.com herunter, prüft dessen SHA-256, erstellt eine Datenbank und schreibt eine für phpBB angepasste nginx-Konfiguration: schöne URLs über `app.php`, PATH_INFO sowie die Ordner `config`, `cache`, `files`, `includes`, `store` und `vendor`, die für Besucher gesperrt sind.

phpBB richtet sich in einem eigenen Installer ein, daher hält das Panel einen Schritt früher an als bei WordPress:

1. Die Ergebnisseite zeigt Datenbankname, Benutzer und Passwort. Speichern Sie diese.
2. Öffnen Sie `http://your-domain/install/`. Wählen Sie beim Datenbankschritt **MySQL with MySQLi**, als Server `localhost`, lassen Sie den Port leer und geben Sie Name, Benutzer und Passwort von der Ergebnisseite ein.
3. Schließen Sie den Installer ab und erstellen Sie den Administrator.

Innerhalb einer Minute nach dem Anlegen des Administrators entfernt das Panel die Location `/install/` aus nginx und löscht den Ordner `install`. Bis dahin zeigt der Tab „Übersicht“ einen Link zum Installer.

## Tab „WordPress“

Nur verfügbar für Websites, auf denen das Panel WordPress installiert hat. Das Panel führt WP-CLI unter dem eigenen Account der Website aus, sodass die Dateien immer den richtigen Eigentümer behalten. [Erstellen Sie vor dem Aktualisieren ein Backup](/websites/backups/).

- **Version**, Adresse und ein Link **Open wp-admin**. Wenn eine neuere Version vorhanden ist, erscheint eine Schaltfläche **Update to x.y.z**.
- **Ein Plugin oder Theme installieren**: Durchsuchen Sie wordpress.org und klicken Sie auf **Install**, oder geben Sie einen Paketnamen (Slug) wie `contact-form-7` ein. Installiert wird ausschließlich von wordpress.org.
- Installierte **Plugins** und **Themes**: Sie sehen Version und Status und können **Activate / Deactivate / Update / Delete** ausführen. Beim Löschen werden auch die Dateien des Eintrags entfernt.
