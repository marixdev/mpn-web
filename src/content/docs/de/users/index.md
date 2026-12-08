---
title: Benutzer
description: Erstellen Sie Panel-Konten für andere Personen und legen Sie fest, welche Websites jede Person ansehen, verwalten oder vollständig steuern darf.
---

![Die Seite „Benutzer“](../../../../assets/screenshots/en/users.png)

Auf der Seite **Benutzer** erstellen Sie Konten, mit denen sich andere Personen am Panel anmelden. Ein Benutzer sieht nur die Websites, die ihm zugewiesen wurden, und darf auf jeder Website nur das tun, was seine Rolle erlaubt. Das Administratorkonto, das Sie bei der [Ersteinrichtung](/de/setup/) angelegt haben, steht nicht in dieser Liste und hat immer vollen Zugriff.

## Rollen

Jede Website, die einem Benutzer zugewiesen wird, hat eine von drei Rollen. Jede Rolle umfasst alles, was die vorherige Rolle kann.

| Rolle | Was der Benutzer auf dieser Website tun kann |
|---|---|
| **Ansehen** | Sieht die Seiten, Dateien, Backups, Protokolle und Aktivitäten der Website. Ändert nichts. |
| **Verwalten** | Ändert zusätzlich Dateien, Datenbanken, Cron-Jobs, [Hintergrunddienste](/de/websites/background/), WordPress und E-Mail. |
| **Vollzugriff** | Ändert zusätzlich SSL, den vHost und SSH, öffnet das Terminal und stellt Backups wieder her. |

Serverweite Seiten wie Firewall, Dienste, Sicherheit, Benutzer und Update bleiben dem Administrator vorbehalten.

## Benutzer hinzufügen

1. Öffnen Sie **Benutzer hinzufügen**.
2. Geben Sie einen **Benutzernamen** ein: Kleinbuchstaben, Ziffern, `-` und `_`, beginnend mit einem Buchstaben.
3. Geben Sie das **Passwort** zweimal ein. Es muss mindestens 12 Zeichen lang sein.
4. Klicken Sie auf **Benutzer hinzufügen**.

Das Badge oben rechts zeigt, wie viele Benutzer es gibt und wie viele maximal erlaubt sind.

## Benutzer ändern

Klicken Sie in der Zeile des Benutzers auf **Einstellungen**.

- **Websites und Rollen**: Wählen Sie für jede Website **Kein Zugriff**, **Ansehen**, **Verwalten** oder **Vollzugriff** und klicken Sie dann auf **Websites speichern**.
- **Anmeldung**: Mit **Neues Passwort festlegen** erhält der Benutzer ein neues Passwort.
- **Zugriff**: **Deaktivieren** verhindert die Anmeldung des Benutzers, ohne das Konto zu entfernen. **Datenbank-Browser erlauben** erlaubt dem Benutzer, den Datenbank-Browser für seine Websites zu öffnen. Wenn Sie die Option ausschalten, werden die Panel-Sitzungen des Benutzers beendet. Ein bereits geöffnetes Datenbank-Browser-Fenster funktioniert weiter, bis die temporäre Datenbankanmeldung abläuft, 30 Minuten nach dem Öffnen.
- **Benutzer entfernen**: Geben Sie zur Bestätigung den Benutzernamen ein und klicken Sie dann auf **Benutzer entfernen**.

Was jeder Benutzer tut, wird im [Aktivitätsprotokoll](/de/activity/) unter seinem Namen aufgezeichnet.
