---
title: Übersicht der Websites
description: Zeigen Sie Ihre Websites an und erfahren Sie, welche Website-Typen Mini Panel unterstützt.
---

## Unterstützung und Grenzen in 1.5.0

- Mindestens 256 MiB RAM; 512 MiB empfohlen. Bei 256 MiB: statische Websites, Reverse-Proxy, PHP und SQLite-CLI; Datenbankverwaltung, schwere Dienste und Hintergrund-Apps sind ausgeblendet. 128 MiB werden nicht offiziell unterstützt.
- Alpine Linux 3.25 (amd64/arm64) nutzt OpenRC und musl-Pakete. HTTPS-Panel fest auf 2610; Websites standardmäßig öffentlich (80/443), SSH/SFTP separat. MySQL und PageSpeed fehlen auf Alpine; MariaDB, PostgreSQL und Valkey (Redis-Protokoll) stehen im vollständigen Profil bereit.
- PHP 5.6, 7.0–7.4, 8.0–8.5 und Node.js 18/20/22/24/26; alte Versionen nur zur Kompatibilität. Website-Übersicht → PHP-Erweiterungen: je Website schalten; ionCube bei Kompatibilität vorbereitet und zunächst deaktiviert. Integrierte oder nicht verfügbare Module sind nicht umschaltbar.

Die Seite **Websites** ist die Hauptseite des Panels – sie listet alle Websites auf, die aktuell auf dem Server laufen.

![Websites-Listenseite mit einer laufenden PHP-Website, demo-com](../../../../assets/screenshots/de/websites.png)

## Für jede Website angezeigte Informationen

- **Name**: der Systemname der Website (wird als SSH/SFTP-Kontoname und als Name des Home-Verzeichnisses verwendet).
- **Typ**: PHP, Node.js, Python, Go / Linux-Binärdatei, Statisch oder Reverse-Proxy.
- **Domain**: die primäre Domain; weitere Domains werden zu „+N weitere Domains" zusammengefasst.
- **Details**: die Laufzeitversion (PHP 8.4, Node 22 ...) oder die Upstream-Adresse (beim Reverse-Proxy).
- **SSL**: ob ein TLS-Zertifikat installiert ist.

## Website-Typen

| Typ | Verwendung | Standard-Document-Root |
|---|---|---|
| **PHP** | WordPress, Laravel, individueller PHP-Code | `htdocs` (oder `public`, wenn ein PHP-Framework verwendet wird) |
| **Node.js** | Dauerhaft laufende Node-Apps (Express, Next.js ...) | das bei der Erstellung gewählte Verzeichnis |
| **Python** | Flask, Django, FastAPI, die in einer eigenen virtuellen Umgebung (virtualenv) laufen | das bei der Erstellung gewählte Verzeichnis |
| **Go / Linux-Binärdatei** | Eine kompilierte Go- oder andere Linux-HTTP-Anwendung als Website-Dienst ausführen. | das bei der Erstellung gewählte Verzeichnis |
| **Statisch** | Reines HTML/CSS/JS, keine serverseitige Verarbeitung | `htdocs` |
| **Reverse-Proxy** | Leitet Anfragen an eine andere Adresse weiter (eine App, die auf einem anderen Host/Port läuft) | nicht zutreffend |

Jeder Typ hat andere Einstellungs-Tabs, sobald Sie die Detailseite einer Website öffnen – siehe [Website hinzufügen](/websites/add/) und [Tab „Übersicht"](/websites/overview-tab/).

## Was Sie hier tun können

- [Neue Website hinzufügen](/websites/add/)
- Klicken Sie auf den Namen einer Website, um deren Detailseite mit den Tabs Übersicht, Datenbanken, Backups und weiteren zu öffnen. Die SSH/SFTP-Einstellungen finden Sie unter Übersicht.
- **Apply** (Anwenden): lädt die Nginx-Konfiguration der Website neu (nützlich nach einer manuellen Änderung oder wenn die laufende Konfiguration nicht mit den gespeicherten Einstellungen übereinzustimmen scheint).
- **Remove** (Entfernen): löscht die Website vom Server (mit einem Bestätigungsschritt, bevor es geschieht).

## Bestehende Node.js-Prozesse mit PM2 verwalten

Öffnen Sie bei einer Node.js-Website **PM2**. Geben Sie den absoluten Pfad zur PM2-Programmdatei und, falls Sie ein benutzerdefiniertes Verzeichnis verwenden, das `PM2_HOME` des Linux-Benutzers der Website ein. Klicken Sie auf **List processes** (Prozesse auflisten). Das Panel zeigt Prozesse an, deren Arbeitsverzeichnisse innerhalb der Website liegen, und ermöglicht es Ihnen, jeden einzelnen zu starten, zu stoppen oder neu zu starten.

Behalten Sie beim Übernehmen einer App den bestehenden Nginx-Upstream bei. Wenn systemd die App bereits startet, planen Sie die Übergabe so, dass nur ein Prozessmanager sie startet.

## Eine statische Website aus der CI bereitstellen

Öffnen Sie unter Debian oder Ubuntu **Deployment** (Bereitstellung) bei einer statischen Website mit öffentlichem HTTPS und einer vom Panel erzeugten Nginx-Konfiguration. Aktivieren Sie die Bereitstellungen und kopieren Sie dann die angezeigte URL und das einmalige Token als `DEPLOY_URL` und `DEPLOY_TOKEN` in Ihre CI-Konfiguration. Speichern Sie das Token als Secret.

Packen Sie nach dem Build den Inhalt des Ausgabeverzeichnisses mit `index.html` im Stammverzeichnis als ZIP. Die Limits betragen 64 MiB komprimiert und 256 MiB entpackt.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Verwenden Sie denselben Tab, um zum vorherigen Build zurückzukehren oder das Token zu erneuern.

## Website-Werkzeuge

- Cloudflare DNS verwaltet DNS-Einträge. Verbinden Sie ein API-Token mit Zone Read und DNS Edit für die gewünschten Zonen.
- Website Speed Test misst die HTTP-Antwort vom Panel-Server. Wählen Sie Domain und Gerät. CheckHost ergänzt weitere Standorte, PageSpeed Insights ergänzt Lighthouse (mit Google-API-Schlüssel). Exportieren Sie den Bericht als CSV oder HTML.
