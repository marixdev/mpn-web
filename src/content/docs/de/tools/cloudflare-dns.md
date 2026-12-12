---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.3.6
---

![Cloudflare DNS](../../../../assets/screenshots/de/cloudflare-dns.webp)

## API token

Öffnen Sie als Administrator Cloudflare DNS. Erstellen Sie bei Cloudflare ein Benutzer-API-Token mit Zone Read und DNS Edit, beschränkt auf die benötigten Zonen. Fügen Sie es im Panel ein und verbinden Sie sich. Halten Sie das Token geheim.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Wählen und öffnen Sie eine Zone. Bearbeiten oder erstellen Sie A, AAAA, CNAME, MX, TXT und NS mit Name, Wert und TTL (1 bedeutet Auto); MX benötigt Priorität. Proxy ist für A, AAAA und CNAME verfügbar; Mailhosts benötigen DNS only. Prüfen Sie Änderungen vor dem Speichern oder Löschen. Aktualisieren lädt die Liste neu, Trennen entfernt die Panel-Verbindung.
