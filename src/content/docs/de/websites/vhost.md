---
title: Benutzerdefinierter vHost
description: Die Nginx-Konfiguration einer Website anzeigen und von Hand bearbeiten.
---

:::note
Systemd-Hintergrunddienste, rohe vHosts und systemd-Protokollanweisungen gelten für Debian/Ubuntu und EL, nicht Alpine. Unter Alpine verfügbare Website-Protokolle nutzen. Rohe vHosts dürfen nur globale Administratoren bearbeiten.
:::

Der Tab **vHost** zeigt die vollständige Nginx-Konfiguration der Website und ermöglicht es, sie umzuschreiben, wenn Sie Rewrite-Regeln, Header oder spezielle Locations benötigen.

## Standard und benutzerdefiniert

Das Badge oben im Tab zeigt den Status:

- **Standard**: Vom Panel generierte Konfiguration. Änderungen in den Tabs [Übersicht](/websites/overview-tab/) und [SSL](/websites/ssl/) aktualisieren sie automatisch.
- **Benutzerdefiniert**: Nachdem Sie Inhalte gespeichert haben, die sich von der vom Panel generierten Konfiguration unterscheiden.

## Konfiguration bearbeiten

1. Bearbeiten Sie den Text im Feld **Konfiguration**.
2. Klicken Sie auf Speichern.

Das Panel prüft die Konfiguration mit `nginx -t`, bevor es sie anwendet. Meldet Nginx einen Fehler, **bleibt die laufende Konfiguration erhalten**, und der ausführliche Fehler erscheint auf der Seite. Die maximale Größe wird unter dem Feld angezeigt.

:::caution
Wenn die Website SSL verwendet, behalten Sie den Block `location /.well-known/acme-challenge/` bei, damit das Let's-Encrypt-Zertifikat erneuert werden kann.
:::

## Einschränkungen bei handgeschriebener Konfiguration

Nginx öffnet Logdateien als root, bevor es zum Worker-Konto wechselt. Deshalb prüft das Panel eine handgeschriebene Konfiguration genauer (ab 1.2.0):

- `access_log` und `error_log` dürfen nur in eine Datei in `/var/log/mpn/sites/<website>/` schreiben (oder `off`, `stderr`, `syslog:`).
- Direktiven, die andere Dateien lesen oder das gesamte System betreffen, werden abgelehnt: `include` (außer den Parameterdateien von Nginx und des Panels), `load_module`, `ssl_certificate` außerhalb der Zertifikatsordner der Website, `*_temp_path`, `*_cache_path`, `user`, `pid` und ähnliche.

Das Panel nennt die abgelehnte Zeile. Bei einer Website, deren bestehende handgeschriebene Konfiguration diese Einschränkungen verletzt, wird beim nächsten Anwenden ein Fehler gemeldet, bis Sie diese Zeile korrigieren.

## Solange eine benutzerdefinierte Konfiguration aktiv ist

Diese Änderungen werden **nicht automatisch** auf eine handgeschriebene Konfiguration angewendet, und das Panel lehnt sie ab, bis Sie zur Standardkonfiguration zurückkehren:

- Ändern der Domain,
- Aktivieren oder Entfernen von SSL,
- Ändern der HTTPS-Weiterleitung.

Die Let's-Encrypt-Erneuerung funktioniert weiterhin.

## Auf Standard zurücksetzen

Solange der vHost benutzerdefiniert ist, erscheint unten im Tab der Abschnitt **Auf Standardkonfiguration zurücksetzen**. Die zugehörige Schaltfläche verwirft die handgeschriebene Konfiguration und lässt das Panel sie neu generieren. Ihr benutzerdefinierter Text geht dabei verloren. Kopieren Sie ihn daher vorher an einen anderen Ort, falls Sie ihn noch benötigen.
