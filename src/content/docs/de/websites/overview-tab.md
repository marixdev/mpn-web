---
title: Registerkarte „Übersicht"
description: Status, PHP-/Node.js-/Python/Go-Einstellungen und Optionen für eine Website.
---

Öffnen Sie eine Website über die Seite [Websites](/websites/), um zur Registerkarte **Übersicht** zu gelangen, der Standardregisterkarte der Website-Detailseite.

## Website-Typ ändern

Ab Mini Panel 1.3.9 können Administratoren unter **Übersicht → Website-Typ ändern** zwischen PHP, Node.js, Python, Go, Statisch und Reverse Proxy wechseln. Wählen Sie den Zieltyp, klicken Sie auf **Konfigurieren**, geben Sie die benötigten Einstellungen ein und bestätigen Sie die Änderung.

Installieren Sie die Laufzeit und bereiten Sie die Anwendungsdateien vor. Sichern Sie eine eigene Nginx-Konfiguration und setzen Sie sie zuvor zurück. Domains, TLS, Konto, Dateien, Datenbanken und Backups bleiben erhalten. Bei einem Fehler versucht das Panel, die bisherige Konfiguration wiederherzustellen. Beim Wechsel von Statisch pausiert die automatische Bereitstellung.

## Statusinformationen

- **Status**: Läuft / Gestoppt (für Node.js, Python und Go. PHP- und statische Websites „laufen" immer, da sie vom gemeinsam genutzten nginx/PHP-FPM ausgeliefert werden).
- **Speicherplatznutzung**: Gesamtgröße des Home-Verzeichnisses der Website. Bei sehr großen Verzeichnissen zeigt das Panel „zu groß für eine schnelle Messung" an, damit die Seite nicht hängen bleibt.
- **SSL-Zertifikat**: verbleibende Tage oder „Kein Zertifikat".
- **Letztes Backup**: Zeitpunkt des letzten erfolgreichen Backups.

## Einstellungen nach Website-Typ

### PHP

- **PHP-Version**: schnelles Wechseln zwischen installierten Versionen.
- **Allgemeine Einstellungen**: `memory_limit`, `max_execution_time`, `upload_max_filesize` und ähnliche. Das Panel beschränkt jede Website auf die unterstützten PHP-Einstellungen.
- **Weitere Einstellungen**: weniger gebräuchliche php.ini-Optionen, standardmäßig ausgeblendet.

### Node.js

- **Node.js-Version**
- **Einstiegsdatei**: Pfad relativ zum Document Root, z. B. `server.js` oder `dist/index.js`.
- **Anwendungsport**: Lassen Sie das Feld leer, dann lauscht die App auf dem Unix-Socket `/run/mpn-app/<website>/app.sock`, den nur Nginx erreichen kann (Standard für neue Websites ab 1.2.0). Der Pfad steht in der Umgebungsvariable `SOCKET`, und `PORT` enthält denselben Pfad, sodass `server.listen(process.env.PORT)` in Node.js weiterhin funktioniert. Geben Sie eine Portnummer ein, lauscht die App auf `127.0.0.1` unter `PORT`. Unter AlmaLinux, Rocky Linux und CentOS Stream verwenden Apps immer einen Port.
- **Maximaler RAM**: Eine Anwendung, die dieses Limit überschreitet, wird gestoppt und automatisch neu gestartet.

### Python

- **Python-Version**
- **Einstiegsdatei**: ein Pfad oder `-m module_name`. Die App läuft in der eigenen virtuellen Umgebung (virtualenv) der Website (`~/venv`).
- **Anwendungsport**: wie bei Node.js bedeutet leer einen Unix-Socket. Eine Python-App liest den Pfad aus `SOCKET`, zum Beispiel `gunicorn --bind unix:$SOCKET app:app`.

### Go / Linux-Binärdatei

- Pfad zur ausführbaren Datei relativ zum Stammordner, z. B. `app`. Die Anwendung muss auf `127.0.0.1` am Port aus der Umgebungsvariablen `PORT` lauschen; `HOST` ist ebenfalls auf `127.0.0.1` gesetzt.
- Das Panel führt die Datei unter systemd als Website-Konto im Stammordner ohne Befehlszeilenargumente aus. Nginx leitet HTTP an einen automatisch zugewiesenen TCP-Port weiter (kein Unix-Socket).
- Der aktuelle Port steht in der Übersicht. Sie können den Dateipfad und den maximalen RAM ändern; das Website-Konto muss die neue Datei ausführen können.

### Reverse-Proxy

- **Upstream-Adresse**: die HTTP-/HTTPS-Adresse, an die Nginx Anfragen weiterleitet.

## Document Root

Standardmäßig `htdocs`. Sie können zu einem Unterverzeichnis wechseln, zum Beispiel `public` für Laravel. Das Panel erstellt das Verzeichnis, falls es nicht existiert.

## Änderungen anwenden

Klicken Sie auf **Einstellungen speichern**. Das Panel erstellt die Konfiguration neu und validiert sie vor dem Laden. Schlägt die Validierung fehl (zum Beispiel meldet `nginx -t` einen Fehler), **behält das Panel die laufende Konfiguration bei** und zeigt den detaillierten Fehler an, sodass die Website nicht unterbrochen wird.

## Eine Website löschen

Der Abschnitt **Website löschen** befindet sich am Ende der Registerkarte und erfordert zur Bestätigung die Eingabe des Website-Namens. Standardmäßig werden nur die Konfiguration entfernt und die Website im Panel abgemeldet. Aktivieren Sie „Auch das Systemkonto, das Home-Verzeichnis und alle Dateien löschen", um alles zu entfernen.

## Redis und Memcached pro Website

Ab 1.2.7 installieren Sie zuerst **Redis** oder **Memcached** auf der Seite **Dienste**. Öffnen Sie dann die Registerkarte **Übersicht** einer Website und aktivieren Sie den benötigten Cache. Wählen Sie einen Speicherwert zwischen **16 und 2048 MB**; das Formular verwendet standardmäßig **64 MB**. Das Panel zeigt den Socket-Pfad an, den die Anwendung verwenden soll. Ihre Anwendung oder Ihr Plugin muss so konfiguriert sein, dass sie sich mit diesem Socket verbindet; das Aktivieren eines Caches konfiguriert das Caching der Anwendung nicht automatisch.

Jede Website betreibt ihre eigene Instanz unter ihrem eigenen Systemkonto, auf einem privaten Unix-Socket. Dies sind getrennte Instanzen, kein gemeinsam genutzter Cache, der über einen öffentlichen TCP-Port erreichbar ist.

Cache-Prozesse gehören zum selben `mpn-bg.slice` wie die Hintergrund-Worker der Website. Ihr Speicher wird daher auf das gemeinsame Budget für Hintergrunddienste angerechnet (standardmäßig 40 % des Server-RAMs), anstatt ein zusätzliches Kontingent zu bieten. MariaDB/MySQL, PostgreSQL und PHP-FPM bleiben außerhalb dieses Pools. Siehe [Hintergrunddienste](/websites/background/), bevor Sie Caches auf einem kleinen VPS dimensionieren.

Schalten Sie einen Cache auf derselben Registerkarte „Übersicht" aus, wenn die Website ihn nicht mehr benötigt.

## WHOIS und Domainablauf

Öffnen Sie WHOIS neben dem Link zur Website. Wenn die Registry ein Ablaufdatum liefert, zeigt Mini Panel die verbleibenden Tage an und blendet ab 30 Tagen eine fixierte Warnung ein. Aktivieren Sie Website-Meldungen in Telegram für Hinweise bei 30, 7 und 1 Tag sowie bei Ablauf.

## ionCube-Kompatibilität (1.5.0)

Mini Panel 1.5.0 zeigt die Verfügbarkeit bei der PHP-Auswahl und in der Website-Übersicht unter PHP-Erweiterungen. Aktivierung ist nur nach Kompatibilitätsprüfung möglich. Die Tabelle dokumentiert den Release-Kandidaten, keine Herstellergarantie. SELinux enforcing beibehalten; Alpine bleibt experimentell.

PHP bleibt ohne ionCube nutzbar. Wählen Sie bei Bedarf eine kompatible Version. Der kompatible Loader fehlt oder hat die Laufzeitprüfung nicht bestanden.

| Betriebssystem | Architektur | Verifiziert (PHP) | Bedingt / Prüfung ausstehend (PHP) | Nicht verfügbar (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- Kein kompatibler PHP-8.0-Loader enthalten.
- Kein kompatibler Alpine-ARM64-Loader (musl) enthalten.
- Kein kompatibler Alpine-Loader für PHP 5.6 oder 7.0 enthalten.
- Der ältere ARM64-Loader ist mit SELinux enforcing unter EL9/10 inkompatibel.

