---
title: Kontoeinstellungen
description: Ändern Sie das Admin-Passwort und aktivieren Sie die Zwei-Faktor-Authentifizierung (2FA).
---

## Unterstützung und Grenzen in 1.5.0

- Kontoeinstellungen: TOTP nur für Anmeldung oder ausgewählte sensible Aktionen, später änderbar. Delegierte Rechte gelten nicht für neu erstellte Websites. Rohe nginx-Konfiguration nur für globale Administratoren. DB-Browser-Tickets sind begrenzt und laufen ab.

![Die Seite mit den Kontoeinstellungen](../../../assets/screenshots/de/settings.png)

Öffnen Sie oben das Menü **Konto** und wählen Sie **Einstellungen**. Auf dieser Seite verwalten Sie das Passwort und die Zwei-Faktor-Authentifizierung des Admin-Kontos.

## Passwort ändern

Geben Sie das **Aktuelle Passwort** ein, dann zweimal das **Neue Passwort**, und klicken Sie auf **Passwort ändern**. Das neue Passwort muss sich vom aktuellen unterscheiden und zwischen der auf der Seite angezeigten Mindestlänge und 256 Zeichen lang sein. Nach der Änderung werden andere Browser, die mit dem alten Passwort angemeldet waren, abgemeldet.

## Zwei-Faktor-Authentifizierung (2FA)

Zusätzlich zum Passwort benötigt die Anmeldung einen 6-stelligen Code aus einer Authenticator-App auf Ihrem Smartphone, zum Beispiel Google Authenticator, Microsoft Authenticator oder Authy.

### 2FA aktivieren

1. Klicken Sie auf **2FA aktivieren**.
2. Scannen Sie den QR-Code mit der Authenticator-App oder geben Sie den **Manuellen Schlüssel** in die App ein.
3. Geben Sie den nun angezeigten 6-stelligen Code ein und klicken Sie auf **Bestätigen und aktivieren**.

Bei der nächsten Anmeldung geben Sie Ihr Passwort und anschließend den sechsstelligen Code ein. Nach zu vielen falschen Versuchen müssen Sie sich von vorn neu anmelden.

### 2FA deaktivieren

Dafür werden das Passwort und der aktuelle Code benötigt, sodass auch jemand, der Zugriff auf Ihre Sitzung erlangt, 2FA nicht ausschalten kann.

### Zugriff ohne Authenticator wiederherstellen

Melden Sie sich per SSH am Server an und führen Sie den auf der Seite „Einstellungen“ angezeigten Befehl aus, um 2FA zu deaktivieren. Melden Sie sich danach nur mit dem Passwort an.

## Panel aktualisieren

Die Aktualisierung hat eine eigene Seite: Klicken Sie im Hauptmenü auf **Aktualisieren**. Dort wird die laufende Version angezeigt. Klicken Sie auf **Nach Updates suchen**; wenn eine neue Version verfügbar ist, klicken Sie auf **Aktualisieren**. Unter [Installation › Aktualisieren](/install/#updating) erfahren Sie, wie das Panel die Signatur prüft und zum alten Programm zurückkehrt.
