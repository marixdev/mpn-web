---
title: Einführung
description: "Was Mini Panel ist: ein leichtgewichtiges VPS-Control-Panel in einer einzigen Go-Binärdatei für Websites, Datenbanken, E-Mail, SSL und Backups."
---

## Unterstützung und Grenzen in 1.5.0

- Mindestens 256 MiB RAM; 512 MiB empfohlen. Bei 256 MiB: statische Websites, Reverse-Proxy, PHP und SQLite-CLI; Datenbankverwaltung, schwere Dienste und Hintergrund-Apps sind ausgeblendet. 128 MiB werden nicht offiziell unterstützt.
- Alpine Linux 3.25 (amd64/arm64) nutzt OpenRC und musl-Pakete. HTTPS-Panel fest auf 2610; Websites standardmäßig öffentlich (80/443), SSH/SFTP separat. MySQL und PageSpeed fehlen auf Alpine; MariaDB, PostgreSQL und Valkey (Redis-Protokoll) stehen im vollständigen Profil bereit.

Mini Panel (`mpn`) ist ein in Go geschriebenes Admin-Panel für Webserver, das als einzelne Binärdatei ausgeliefert wird. Es wurde für VPS-Maschinen mit geringen Ressourcen entwickelt (ab 256 MiB RAM) und benötigt weder Container noch eine separate Go-Laufzeitumgebung.

## Was Mini Panel verwaltet

- **Websites**: PHP, Node.js, Python, Go / Linux-Binärdatei, statisch, Reverse-Proxy – jeder Typ hat einen eigenen Einstellungs-Tab.
- **Datenbanken**: MariaDB, MySQL oder PostgreSQL, mit einem eigenen Konto für jede Datenbank und Browser-Zugriff über phpMyAdmin oder Adminer.
- **Redis / Memcached**: Redis und Memcached mit privaten Sockets, separaten Site-Benutzern und konfigurierbaren Speicherlimits.
- **E-Mail**: Postfix + Dovecot + OpenDKIM, mit Webmail pro Domain.
- **SSL**: Let's Encrypt mit automatischer Erneuerung oder ein eigenes Zertifikat.
- **Backups**: nächtliche automatische Backups, die letzten 7 werden aufbewahrt, mit externer Kopie auf Google Drive, S3, Backblaze B2, SFTP, WebDAV oder FTP.
- **Firewall**: verwendet nftables und hält die SSH- und Panel-Ports in den Standardregeln geöffnet.
- **Sicherheit**: ModSecurity und fail2ban sowie optionale YARA-Scans, die verdächtiges PHP und JavaScript melden, ohne Dateien zu löschen.
- **Überwachung**: CPU, Arbeitsspeicher, Festplatte und Netzwerk in Echtzeit.

## Wofür Mini Panel gedacht ist

Mini Panel richtet sich an Personen, die selbst einen oder einige kleine VPS betreiben und darauf Websites, Datenbanken und E-Mail hosten möchten, ohne für jede Aufgabe Befehle eintippen zu müssen. Das Panel übernimmt die alltägliche Arbeit: Websites anlegen, SSL-Zertifikate ausstellen, Backups, Firewall-Ports öffnen und Logs lesen.

Mini Panel ist darauf ausgelegt, wenig Arbeitsspeicher zu verbrauchen. Das Panel selbst benötigt weder MySQL noch PHP. Für die Installation ist ein VPS mit mindestens 256 MiB RAM erforderlich. Der tatsächliche Speicherbedarf hängt von den Websites und Diensten ab, die Sie betreiben.

## Architekturübersicht

Das Panel ist in zwei getrennte Teile aufgeteilt:

1. **`mpn-web`** – läuft ohne Root-Rechte und stellt ausschließlich die HTTP(S)-Oberfläche bereit.
2. **`mpn-root`** (Helfer) – läuft als Root und führt die eigentlichen Systembefehle aus (Websites anlegen, Dienste installieren ...).

Für privilegierte Systemoperationen sendet die Weboberfläche eine `ctl.Request` an den Root-Helfer. Die Trennung der Rechte verringert die Angriffsfläche des Web-Prozesses.

## Nächste Schritte

- [Installieren](/install/) Sie das Panel auf Ihrem VPS.
- [Ersteinrichtung](/setup/), um das Administratorkonto zu erstellen.
