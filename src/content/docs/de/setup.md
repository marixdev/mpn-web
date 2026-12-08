---
title: Ersteinrichtung
description: Erstellen Sie das erste Administratorkonto für das Panel.
---

Öffnen Sie nach der [Installation](/de/install/) den **Einrichtungslink**, den das Installationsprogramm ausgegeben hat. Er hat die Form `https://<vps-ip>:2610/setup?t=…`. Der Link enthält einen einmaligen Schlüssel. Ohne den Schlüssel meldet `/setup`, dass die Seite gesperrt ist. So kann niemand, der nur die Adresse des Panels kennt, das Konto anlegen.

Wenn Sie den Link verloren haben, melden Sie sich per SSH am Server an und geben Sie ihn mit dem folgenden Befehl erneut aus. Die SSH-Anmeldemeldung zeigt ihn ebenfalls an, solange das Konto noch nicht existiert.

```bash
mpn web setup-link
```

![Seite zur Ersteinrichtung mit dem Formular zum Anlegen von Benutzername und Passwort des Administrators](../../../assets/screenshots/en/setup.png)

## Konto erstellen

Füllen Sie das Formular aus:

- **Benutzername**: nur Kleinbuchstaben, Ziffern sowie Bindestriche und Unterstriche, beginnend mit einem Buchstaben.
- **Passwort**: mindestens 12 Zeichen. Eine Passphrase eignet sich gut, z. B. `purple-horse-jumps-the-fence`.
- **Passwort bestätigen**: muss mit dem Passwort oben übereinstimmen.

Klicken Sie auf **Create account and sign in**. Das Panel speichert das Konto in `/var/lib/mpn-web/account.json` (direkt vom Panel verwaltet, ohne den Root-Helper) und führt Sie direkt zur Hauptseite.

:::caution[Nur ein Konto]
Mini Panel unterstützt ein einziges Administratorkonto und keine Rollen pro Benutzer. Schützen Sie das Konto mit der [Zwei-Faktor-Authentifizierung](/de/account-settings/).
:::

## Nach dem Erstellen des Kontos

- Der Einrichtungsschlüssel wird gelöscht und `/setup` lässt sich nicht mehr öffnen. Ab jetzt melden Sie sich über die reguläre [Anmeldeseite](/de/login/) an.
- Aktivieren Sie am besten sofort die [Zwei-Faktor-Authentifizierung (2FA)](/de/account-settings/), besonders wenn das Panel über eine öffentliche IP-Adresse erreichbar ist und keine Firewall-Regeln einschränken, wer darauf zugreifen kann.
