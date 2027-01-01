---
title: Eine Website hinzufügen
description: Erstellen Sie eine neue Website und wählen Sie Typ und Grundeinstellungen.
---

## Unterstützung und Grenzen in 1.5.0

- Mindestens 256 MiB RAM; 512 MiB empfohlen. Bei 256 MiB: statische Websites, Reverse-Proxy, PHP und SQLite-CLI; Datenbankverwaltung, schwere Dienste und Hintergrund-Apps sind ausgeblendet. 128 MiB werden nicht offiziell unterstützt.
- Alpine Linux 3.25 (amd64/arm64) nutzt OpenRC und musl-Pakete. HTTPS-Panel fest auf 2610; Websites standardmäßig öffentlich (80/443), SSH/SFTP separat. MySQL und PageSpeed fehlen auf Alpine; MariaDB, PostgreSQL und Valkey (Redis-Protokoll) stehen im vollständigen Profil bereit.
- PHP 5.6, 7.0–7.4, 8.0–8.5 und Node.js 18/20/22/24/26; alte Versionen nur zur Kompatibilität. Website-Übersicht → PHP-Erweiterungen: je Website schalten; ionCube bei Kompatibilität vorbereitet und zunächst deaktiviert. Integrierte oder nicht verfügbare Module sind nicht umschaltbar.

Scrollen Sie auf der Seite [Websites](/websites/) zum Formular **Website hinzufügen** am Ende der Seite oder rufen Sie direkt `/sites/new` auf.

![Eine Website hinzufügen — PHP, Node.js, Python, Go, Statisch, Reverse-Proxy](../../../../assets/screenshots/de/sites-new.png)

## Auszufüllende Felder

- **Name**: Kleinbuchstaben, Zahlen und Bindestriche, maximal 31 Zeichen. Der Name wird auch als Name des Systemkontos (SSH/SFTP) und als Name des Home-Verzeichnisses verwendet.
- **Typ**: PHP, Node.js, Python, Go / Linux-Binärdatei, Statisch oder Reverse-Proxy. Details zu jedem Typ finden Sie in der [Übersicht der Websites](/websites/).
- **Domain**: eine Domain, z. B. `example.com`. `www` und weitere Domains konfigurieren Sie anschließend im Tab „Übersicht“.
- Typspezifische Felder:
  - **PHP**: PHP-Version (es werden nur Versionen angezeigt, die bereits über [Dienste](/services/) installiert wurden).
  - **Node.js**: Node.js-Version, Einstiegsdatei (z. B. `server.js`).
  - **Python**: Python-Version, Einstiegsdatei oder Modul (`-m myapp`).
  - **Go / Linux-Binärdatei**: Pfad zur ausführbaren Datei relativ zum Stammordner, z. B. `app`. Die Anwendung muss auf `127.0.0.1` am Port aus der Umgebungsvariablen `PORT` lauschen; `HOST` ist ebenfalls auf `127.0.0.1` gesetzt.
  - **Reverse-Proxy**: Upstream-Adresse (HTTP oder HTTPS), an die Anfragen weitergeleitet werden.

## SSH/SFTP-Konto

Jede Website erhält ein eigenes Systemkonto. Lassen Sie das Passwort leer, damit das Panel zufällig eines erzeugt, oder geben Sie ein eigenes ein (12–64 Zeichen, keine Leerzeichen, Anführungszeichen oder Backticks).

:::caution
Das Passwort wird **nur einmal** angezeigt, und zwar auf der Ergebnisseite direkt nach dem Erstellen. Das Panel speichert es nirgends. Kopieren Sie es sofort und bewahren Sie es sicher auf.
:::

## Nach dem Erstellen

Klicken Sie auf **Erstellen und anwenden**. Das Panel führt folgende Schritte aus:

1. Das Systemkonto wird erstellt (falls es noch nicht existiert).
2. Das Home-Verzeichnis und das Web-Verzeichnis werden erstellt (`htdocs` oder das von Ihnen angegebene Verzeichnis).
3. Die Nginx-Konfiguration wird erzeugt und sofort angewendet (vor dem Neuladen wird `nginx -t` ausgeführt).
4. Bei PHP: Für die Website wird ein eigener PHP-FPM-Pool bereitgestellt.
5. Bei Node.js/Python/Go: Es wird ein eigener systemd-Dienst erstellt, der automatisch mit dem Server startet.

Tritt ein Fehler auf (z. B. weil der Name bereits vergeben ist oder die PHP-Version nicht installiert ist), zeigt das Panel den Fehler direkt im Formular an und erstellt nichts.

## Go- oder Linux-Anwendung bereitstellen

Seit Mini Panel 1.3.8 ist dieser Typ für kompilierte HTTP-Anwendungen verfügbar; das Panel kompiliert keinen Quellcode.

1. Kompilieren Sie die Datei für die Linux-Architektur des Servers (amd64 für x86-64, arm64 für ARM64). Laden Sie sie mit dem Dateimanager in den Website-Stammordner hoch und geben Sie dem Website-Konto Ausführungsrechte, z. B. `0700`.
2. Öffnen Sie die Übersicht und klicken Sie auf Anwenden, um den Dienst zu starten. Prüfen Sie bei Problemen Protokolle → App. Verweisen Sie die Domain auf den Server und stellen Sie im SSL-Tab ein Zertifikat aus.

Das Panel führt die Datei unter systemd als Website-Konto im Stammordner ohne Befehlszeilenargumente aus. Nginx leitet HTTP an einen automatisch zugewiesenen TCP-Port weiter (kein Unix-Socket).

## Nächste Schritte

- Öffnen Sie die neue Website, um den [Tab „Übersicht“](/websites/overview-tab/) zu sehen.
- Bei PHP-Websites können Sie WordPress oder ein PHP-Framework direkt im Tab „Übersicht“ installieren. Siehe [WordPress](/websites/wordpress/).
- Fügen Sie [SSL](/websites/ssl/) hinzu, sobald der DNS-Eintrag der Domain auf diesen Server zeigt.
