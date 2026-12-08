---
title: Anmelden
description: Melden Sie sich im Panel an, auch mit Zwei-Faktor-Authentifizierung.
---

Sobald Sie ein [Konto](/de/setup/) haben, öffnen Sie `https://<vps-ip>:2610/login`.

![Anmeldeseite mit Feldern für Benutzername und Passwort](../../../assets/screenshots/en/login.png)

## Normale Anmeldung

Geben Sie Ihren Benutzernamen und Ihr Passwort ein und klicken Sie auf **Sign in**.

Nach zu vielen fehlgeschlagenen Versuchen blockiert das Panel Anmeldeversuche von Ihrer IP-Adresse vorübergehend für einige Dutzend Sekunden. Das ist ein eingebauter Schutz gegen das Erraten von Passwörtern, sodass für die Anmeldeseite selbst keine separate fail2ban-Jail nötig ist (fail2ban wird weiterhin auf der [Sicherheitsseite](/de/security/) für SSH verwendet).

## Anmeldung mit Zwei-Faktor-Authentifizierung (2FA)

Wenn Sie 2FA in den [Kontoeinstellungen](/de/account-settings/) aktiviert haben, zeigt das Panel nach der Eingabe des richtigen Passworts einen zusätzlichen Schritt an, in dem der 6-stellige Code aus Ihrer Authenticator-App (Google Authenticator, Authy ...) abgefragt wird.

Dieser Schritt ist zeitlich begrenzt: Wenn Sie zu lange warten oder zu oft einen falschen Code eingeben, läuft die Anmeldesitzung ab, und Sie müssen Ihr Passwort von vorn erneut eingeben.

## Passwort vergessen

Mini Panel hat keinen E-Mail-Ablauf für „Passwort vergessen“, da das Panel keinen Mailserver benötigt. Um Ihr Passwort zurückzusetzen, wenn Sie ausgesperrt sind, verbinden Sie sich per SSH als root mit dem VPS und führen Sie Folgendes aus:

```bash
mpn web passwd
```

Dabei werden Benutzername und neues Passwort direkt im Terminal abgefragt, und das bestehende Konto wird überschrieben.
