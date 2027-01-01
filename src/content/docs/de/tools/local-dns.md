---
title: Lokales DNS
description: Autoritative DNS-Zonen mit BIND9 verwalten und einen sekundären VPS verbinden.
---

## Unterstützung und Grenzen in 1.5.0

- Backups enthalten konsistente WAL-fähige SQLite-Snapshots; Wiederherstellung überschreibt keine bestehende ID. Auf Alpine läuft der DNS-Agent separat mit OpenRC; autoritatives DNS benötigt TCP und UDP 53.

Lokales DNS ist ab Mini Panel **1.4.0** verfügbar und standardmäßig deaktiviert. Öffnen Sie als Administrator **DNS → Local DNS**, um autoritatives DNS mit BIND9 auf Ihrem VPS bereitzustellen. Verwenden Sie für weiterhin bei Cloudflare gehostete Zonen **DNS → Cloudflare**. [Cloudflare DNS](/de/tools/cloudflare-dns/).

## Primärserver einrichten

**Systemanforderungen (ab v1.4.1):** Der primäre DNS-Server unterstützt Debian und Ubuntu (APT) sowie AlmaLinux, Rocky Linux, CentOS Stream und RHEL (DNF). Mini Panel installiert die systemeigenen BIND9-Pakete und konfiguriert den Dienst auf RPM-Systemen mit SELinux-Kontexten. In v1.4.0 sind RPM-Systeme nur als sekundäre DNS-Agenten unterstützt; aktualisieren Sie vor dem Einsatz als Primärserver.

![Lokales DNS](../../../../assets/screenshots/de/local-dns.webp)

1. Wählen Sie **Lokales DNS starten**. Mini Panel installiert BIND9 bei Bedarf auf den unterstützten APT- und DNF-Systemen. Belegen andere Dienste Port 53, verlegen Sie diese vor der Aktivierung.
2. Wählen Sie **Zone erstellen → Primäre Zone**, geben Sie Domain und Nameserver ein und öffnen Sie **Verwalten**, um Einträge anzulegen. Verwenden Sie `@` für die Domain selbst oder etwa `www` für eine Subdomain.
3. Geben Sie Port 53 für UDP und TCP sowohl in der Server-Firewall als auch in der Firewall des Anbieters frei.

## DNS-Agent auf einem separaten VPS installieren

![Lokales DNS — DNS Agent](../../../../assets/screenshots/de/local-dns-agents.webp)

1. Öffnen Sie auf dem Primärserver **DNS → Local DNS → Sekundäre Server**. Geben Sie IP-Adresse, Root-SSH-Konto und Passwort des sekundären VPS ein und wählen Sie **Install and connect** (Installieren und verbinden).
2. Vergleichen Sie den angezeigten SSH-Fingerabdruck mit dem unabhängig über die Konsole des sekundären VPS ermittelten Wert. Bestätigen Sie nur bei Übereinstimmung und lassen Sie die Seite zur Fortschrittsanzeige offen.
3. Der Primärserver muss TCP-Port 22 des sekundären VPS erreichen können. Das Root-SSH-Konto muss die Passwortanmeldung erlauben. Falls die ausgehende SSH-IP-Adresse des Primärservers für den Zonentransfer ungeeignet ist, öffnen Sie **IP des Primärservers** und geben Sie die vom sekundären Server erreichbare Adresse ein.
4. Sobald der Agent läuft, öffnen Sie die primäre Zone und **Nameserver und Zonentransfer**. Tragen Sie den sekundären Nameserver ein, wählen Sie dessen gespeicherte IP, speichern Sie und wählen Sie **Synchronisierung prüfen**. Gleiche SOA-Seriennummern zeigen dieselbe Zonenrevision an.

Der sekundäre VPS benötigt nur den eigenständigen DNS-Agenten, nicht die Mini-Panel-Weboberfläche. Unterstützt werden Debian, Ubuntu und Enterprise-Linux-Systeme mit DNF. **Zone erstellen → Sekundäre Zone** richtet den aktuellen Mini-Panel-Server für den Empfang einer Zone ein; für einen anderen VPS verwenden Sie **Sekundäre Server**.

Bei SSH-Schlüsseln oder deaktivierter Root-Passwortanmeldung öffnen Sie **Manual setup** (Manuelle Einrichtung). Laden Sie den Agenten aus [Version 1.4.1](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1) herunter, prüfen Sie die Prüfsumme anhand des signierten Manifests und folgen Sie der [Anleitung zur manuellen Registrierung](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## Domain delegieren

Prüfen Sie beide Nameserver direkt über UDP und TCP, bevor Sie die Delegation beim Registrar ändern. Liegen die Nameserver innerhalb der delegierten Domain, erstellen Sie dort Glue-Records. In Mini Panel gespeicherte Einträge aktualisieren das lokale DNS; das öffentliche DNS verwendet weiterhin die beim Registrar delegierten Nameserver.
