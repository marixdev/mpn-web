---
title: DNS über Cloudflare hinzufügen
description: Lassen Sie das Panel die DNS-Einträge einer Mail-Domain für Sie bei Cloudflare anlegen.
---

Wenn die Mail-Domain die Nameserver von Cloudflare verwendet, kann das Panel die DNS-Einträge (MX, SPF, DKIM, DMARC) für Sie hinzufügen, sodass Sie sie nicht von Hand kopieren müssen. Die Schaltfläche **DNS über Cloudflare hinzufügen** befindet sich neben der Domain auf der Seite [E-Mail](/de/email/) oder im Tab „E-Mail“ der Website.

## API-Token erstellen

1. Öffnen Sie die API-Token-Seite von Cloudflare.
2. Wählen Sie **Create Token** und verwenden Sie die Vorlage **Edit zone DNS**.
3. Wählen Sie unter **Zone Resources** die Zone der Domain aus. Erforderliche Berechtigungen: **Zone · DNS · Edit** und **Zone · Zone · Read**.
4. Erstellen Sie das Token, kopieren Sie es, fügen Sie es in das Feld **API-Token** des Panels ein und klicken Sie auf **Einträge hinzufügen**.

Das Token wird nur für diesen einen Durchlauf verwendet und **nicht auf dem Server gespeichert**. Löschen Sie das Token anschließend in Cloudflare.

## Ergebnis für jeden Eintrag

- **Hinzugefügt**
- **Existiert bereits**: bleibt unverändert.
- **Weicht vom vorhandenen Eintrag ab**: An dieser Stelle befindet sich ein anderer Eintrag, den das Panel weder überschreibt noch löscht. Prüfen und bearbeiten Sie ihn in Cloudflare, wenn Sie ihn ändern möchten.
- **Fehler**

Wenn für den Namen des Mailservers kein A-Eintrag existiert und der Rechner eine öffentliche IP-Adresse hat, fügt das Panel zusätzlich einen A-Eintrag **ohne den Proxy von Cloudflare** hinzu, da Mail nicht über den Proxy läuft.

## Häufige Fehler

| Meldung | Was zu tun ist |
|---|---|
| Cloudflare hat das Token abgelehnt | Prüfen Sie, ob das gesamte Token kopiert wurde |
| Dem Token fehlt die Berechtigung | Erforderlich sind Zone · DNS · Edit und Zone · Zone · Read |
| Keine Zone für diese Domain gefunden | Wählen Sie beim Erstellen des Tokens die richtige Zone aus |
| Cloudflare begrenzt die Anfragerate | Versuchen Sie es nach einer Minute erneut |
