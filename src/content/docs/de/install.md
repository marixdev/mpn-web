---
title: Installation
description: "Installieren Sie Mini Panel mit einem einzigen Befehl auf einem Debian-, Ubuntu-, AlmaLinux- oder Rocky-Linux-VPS und aktualisieren Sie es anschließend direkt vor Ort."
---

:::note
Alpine 3.25: bei Bedarf `apk add curl` ausführen. Websites sind standardmäßig über IPv4 und IPv6 (80/443) öffentlich; diese Ports in der Provider-Firewall freigeben. Panel-Port 2610 ist fest. Vor Updates sichern; ein Binär-Rollback stellt nicht alle Daten wieder her. Alpine unterstützt die Deinstallation über die Update-Seite oder `mpn uninstall` mit optionaler Website-Sicherung. E-Mail und DNS vorher separat exportieren.
:::

## Unterstützung und Grenzen in 1.5.0

- Mindestens 256 MiB RAM; 512 MiB empfohlen. Bei 256 MiB: statische Websites, Reverse-Proxy, PHP und SQLite-CLI; Datenbankverwaltung, schwere Dienste und Hintergrund-Apps sind ausgeblendet. 128 MiB werden nicht offiziell unterstützt.
- Alpine Linux 3.25 (amd64/arm64) nutzt OpenRC und musl-Pakete. HTTPS-Panel fest auf 2610; Websites standardmäßig öffentlich (80/443), SSH/SFTP separat. MySQL fehlt auf Alpine; MariaDB, PostgreSQL und Valkey (Redis-Protokoll) stehen im vollständigen Profil bereit.
- RAM-Erkennung unter systemd korrigiert: Prozesslimits blenden Funktionen nicht mehr fälschlich aus.
- Nginx 1.30.9 auf allen Familien. PageSpeed auf Debian/Ubuntu, EL und Alpine amd64/arm64 im vollständigen Speicherprofil (nominell ab 512 MiB); ModSecurity mit OWASP CRS ist auf allen drei OS-Familien verfügbar und wird auf Alpine im vollständigen Speicherprofil beim Aktivieren automatisch installiert. SELinux enforcing beibehalten.

## Voraussetzungen

- Ein VPS mit Debian 12/13, Ubuntu 22.04/24.04/26.04 oder AlmaLinux, Rocky Linux, CentOS Stream 9/10; x86_64- oder arm64-Architektur (aarch64). Alpine Linux 3.25 (OpenRC, amd64/arm64).
- Mindestens 256 MiB RAM.
- Root-Zugriff (oder `sudo`).
- Eine öffentliche IP-Adresse; ein Domainname ist optional und kann später hinzugefügt werden.

## Installation

Verbinden Sie sich per SSH als root mit dem VPS und führen Sie dann Folgendes aus:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

Das Installationsprogramm führt folgende Schritte aus:

1. Es prüft das Betriebssystem und die Architektur und bricht ab, wenn diese nicht unterstützt werden.
2. Es lädt das Programm `mpn` vom [neuesten GitHub-Release](https://github.com/marixdev/mini-panel/releases/latest) herunter und prüft es. `SHA256SUMS` wird nur dann als vertrauenswürdig behandelt, wenn die minisign-Signatur mit dem Release-Schlüssel verifiziert wurde (mit `openssl`, es wird nichts Zusätzliches heruntergeladen); anschließend muss das Programm mit seinem SHA-256-Wert übereinstimmen. Eine fehlende oder falsche Signatur oder eine Abweichung stoppt das Installationsprogramm, und es wird nichts installiert.
3. Nginx 1.30.9 auf allen Familien. PageSpeed auf Debian/Ubuntu, EL und Alpine amd64/arm64 im vollständigen Speicherprofil (nominell ab 512 MiB); ModSecurity mit OWASP CRS ist auf allen drei OS-Familien verfügbar und wird auf Alpine im vollständigen Speicherprofil beim Aktivieren automatisch installiert. SELinux enforcing beibehalten.
4. Es installiert das Panel als zwei Dienste, `mpn-web` (unprivilegiert, lauscht nur auf einem Unix-Socket, den ausschließlich Nginx öffnen kann) und `mpn-root` (der privilegierte Helfer), mit einem selbstsignierten TLS-Zertifikat, sodass das Panel von Anfang an per HTTPS erreichbar ist.
5. Es gibt Anweisungen und den **Einrichtungslink** aus, in der Form `https://<your-ip>:2610/setup?t=…`. Der Link enthält einen einmaligen Schlüssel zum Anlegen des Administratorkontos.

Die Installation dauert je nach Netzwerkgeschwindigkeit einige Minuten.

Der Installer prüft die minisign-Signatur von SHA256SUMS und die Programmprüfsumme. PHP, Node.js und Datenbanken sind optional. PHP 5.6, 7.0–7.4, 8.0–8.5 und Node.js 18/20/22/24/26; alte Versionen nur zur Kompatibilität. Website-Übersicht → PHP-Erweiterungen: je Website schalten; ionCube bei Kompatibilität vorbereitet und zunächst deaktiviert. Integrierte oder nicht verfügbare Module sind nicht umschaltbar.

<span id="installation-statistics"></span>

## Installationsstatistik

Nachdem eine **Neuinstallation erfolgreich abgeschlossen wurde**, sendet `install.sh` einen HTTPS-Bericht an `https://mpanel.biz/api/installations`, damit die Landingpage anzeigen kann, wie oft Mini Panel installiert wurde. Das Installationsprogramm gibt vor dem Senden einen Hinweis aus. Updates, erneute Ausführungen und fehlgeschlagene Installationen werden nicht gezählt.

- **Gesendet:** eine Einweg-Kennung, ihre Quelle (`hardware`, `machine` oder `random`), die Panel-Version und die erkannte VPS-Plattform (oder `unknown`).
- **Nicht gesendet:** der Einrichtungslink, Zugangsdaten, Hostname, Domains, Website-Dateien, Datenbankinhalte, die rohe Hardware-UUID oder `/etc/machine-id`.
- **Einmal gezählt:** Die Kennung wird in `/var/lib/mpn/install-statistics/` gespeichert (nur root), sodass ein Server auch dann nur einmal gezählt wird, wenn sich seine IP ändert.
- **Datenschutz:** Rohe IPs werden weder gespeichert noch protokolliert. Ein Schlüssel-Hash wird zur Ratenbegrenzung aufbewahrt und nach 48 Stunden gelöscht.
- **Keine Auswirkung auf die Installation:** Die Anfrage wartet höchstens drei Sekunden. Schlägt sie fehl, wird die Installation trotzdem abgeschlossen. Es gibt keine wiederkehrende Telemetrie und keinen Hintergrunddienst.

Die Gesamtzahl ist eine Schätzung der erfassten Installationen, nicht der einzelnen Nutzer oder Server: Eine Neuinstallation oder das Klonen eines Betriebssystems kann die Kennung ändern oder duplizieren.

### Optionen

| Variable | Bedeutung |
|---|---|
| `MPN_VERSION` | Eine feste Version installieren, z. B. `1.0.0`. Standard ist das neueste Release. |
| `MPN_PANEL_PORT` | HTTPS-Port des Panels. Der Standardwert ist `2610`. Alpine: 2610. |

Beispiel:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

So lesen Sie das Installationsprogramm, bevor Sie es ausführen:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

Das Installationsprogramm installiert kein Programm, das es nicht verifizieren kann. Um die Signatur selbst zu prüfen, laden Sie `SHA256SUMS` und `SHA256SUMS.minisig` aus dem Release herunter und führen Sie [minisign](https://jedisct1.github.io/minisign/) mit dem Release-Schlüssel aus:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

Der Trusted Comment einer gültigen Signatur lautet `mpn <version>`. Dieser Schlüssel ist derselbe, den `mpn update` verwendet.

## AlmaLinux, Rocky Linux und CentOS Stream

Auf diesen Systemen geht Mini Panel in einigen Punkten anders vor als unter Debian und Ubuntu:

- Nginx 1.30.9 stammt aus dem Repository von nginx.org und wird mit `dnf versionlock` gesperrt, sodass `dnf upgrade` es unberührt lässt.
- PHP 7.4 und neuer stammen aus dem Remi-Repository (es benötigt EPEL, das das Installationsprogramm aktiviert). PHP 7.0 bis 7.3 und das ModSecurity-Modul werden vom Projekt gebaut und per SHA-256 geprüft.
- MariaDB stammt von rpm.mariadb.org und MySQL von repo.mysql.com. Version 10 bietet nur MySQL 8.4, da repo.mysql.com MySQL 8.0 dafür nicht bereitstellt.
- **SELinux bleibt aktiv.** Das Panel kennzeichnet die Website-Ordner, die Logs, die PHP-FPM-Sockets und seine eigenen Ports, sodass SELinux nicht deaktiviert werden muss.
- **firewalld wird ausgeschaltet.** Das Panel verwaltet die Firewall mit nftables auf der Seite [Firewall](/firewall/).
- PHP 7.0 bis 7.3 haben unter Version 10 keine `intl`-Erweiterung.

## Nach der Installation

1. Öffnen Sie den vom Installationsprogramm ausgegebenen Einrichtungslink und legen Sie das Administratorkonto an. Siehe [Ersteinrichtung](/setup/).
2. Gehen Sie zur Seite [Dienste](/services/), um PHP, Node.js und eine Datenbank nach Bedarf zu installieren.
3. [Fügen Sie eine Website hinzu](/websites/add/), richten Sie ihre Domain auf die IP des Servers und schalten Sie dann [SSL](/websites/ssl/) ein.

Wenn Ihr VPS-Anbieter eine eigene Firewall hat, öffnen Sie die TCP-Ports 80 und 443 sowie den Panel-Port (standardmäßig 2610).

:::caution
Das Installationsprogramm legt **kein** Administratorkonto an. Die Einrichtungsseite öffnet sich nur mit dem Link, der den Schlüssel enthält, sodass jemand, der die Panel-Adresse kennt, das Konto trotzdem nicht anlegen kann. Behalten Sie den Link für sich und legen Sie das Konto sofort an. Wenn Sie ihn verlieren, melden Sie sich per SSH an und führen Sie `mpn web setup-link` aus.
:::

## Aktualisieren

Ab Version 1.2.0 aktualisieren Sie direkt im Panel: Klicken Sie im Hauptmenü auf **Update**, dann auf **Nach Updates suchen** und anschließend auf **Update**. Über ein Terminal führen Sie Folgendes aus:

```bash
mpn update -apply
```

Das Panel installiert ein Release nur, wenn dessen Signatur mit dem im Programm eingebauten Schlüssel übereinstimmt, sodass eine unterwegs veränderte Datei abgelehnt wird. Das laufende Programm wird als `/usr/local/bin/mpn.prev` aufbewahrt und wiederhergestellt, wenn das Panel nach dem Update nicht antwortet. Das Panel startet während des Updates neu; laden Sie die Seite nach etwa einer Minute neu.

Ein Server mit Version 1.1.x oder älter kennt diesen Befehl noch nicht: Führen Sie den Installationsbefehl noch einmal aus. Das Installationsprogramm lädt das neueste Release herunter, ersetzt die Programme `mpn` und `mpn-cloud` und führt `mpn panel migrate` aus, um die Konfiguration auf den neuesten Stand zu bringen. Websites, Datenbanken und das Administratorkonto bleiben erhalten.

## Deinstallation

Ab Version 1.2.7 öffnen Sie die Seite **Update** und wählen **Deinstallieren**. Wählen Sie einen Modus und geben Sie zur Bestätigung den Hostnamen des Servers ein:

- **Zuerst sichern:** Sichert jede Website in `/root/mpn-backups-<time>` zusammen mit dem Backup-Signaturschlüssel, bevor das Panel und seine verwalteten Komponenten entfernt werden. Schlägt die Sicherung fehl, wird die Deinstallation vor dem Löschen abgebrochen.
- **Alles löschen:** Entfernt das Panel und seine verwalteten Komponenten, ohne diese Sicherungen zu erstellen.

Dies ist eine serverweite Entfernung, nicht das Entfernen einer einzelnen Website oder eines einzelnen Dienstes. Kopieren Sie wichtige Backups vorher vom VPS. Das Panel ist während der Entfernung nicht verfügbar.

So prüfen Sie den Plan per SSH, ohne etwas zu ändern:

```sh
sudo mpn uninstall -mode backup
```

Führen Sie den Plan erst nach dessen Prüfung aus, indem Sie `-confirm YOUR_HOSTNAME -apply` hinzufügen und `YOUR_HOSTNAME` durch den tatsächlichen Hostnamen des Servers ersetzen. Der Modus `all` überspringt den Sicherungsschritt.
