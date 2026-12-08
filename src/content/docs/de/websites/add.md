---
title: Eine Website hinzufügen
description: Erstellen Sie eine neue Website und wählen Sie Typ und Grundeinstellungen.
---

Scrollen Sie auf der Seite [Websites](/de/websites/) zum Formular **Website hinzufügen** am Ende der Seite oder rufen Sie direkt `/sites/new` auf.

![Formular „Website hinzufügen“ mit den Feldern Name, Typ und Domain](../../../../assets/screenshots/en/sites-new.png)

## Auszufüllende Felder

- **Name**: Kleinbuchstaben, Zahlen und Bindestriche, maximal 31 Zeichen. Der Name wird auch als Name des Systemkontos (SSH/SFTP) und als Name des Home-Verzeichnisses verwendet.
- **Typ**: PHP, Node.js, Python, Statisch oder Reverse-Proxy. Details zu jedem Typ finden Sie in der [Übersicht der Websites](/de/websites/).
- **Domain**: eine Domain, z. B. `example.com`. `www` und weitere Domains konfigurieren Sie anschließend im Tab „Übersicht“.
- Typspezifische Felder:
  - **PHP**: PHP-Version (es werden nur Versionen angezeigt, die bereits über [Dienste](/de/services/) installiert wurden).
  - **Node.js**: Node.js-Version, Einstiegsdatei (z. B. `server.js`).
  - **Python**: Python-Version, Einstiegsdatei oder Modul (`-m myapp`).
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
5. Bei Node.js/Python: Es wird ein eigener systemd-Dienst erstellt, der automatisch mit dem Server startet.

Tritt ein Fehler auf (z. B. weil der Name bereits vergeben ist oder die PHP-Version nicht installiert ist), zeigt das Panel den Fehler direkt im Formular an und erstellt nichts.

## Nächste Schritte

- Öffnen Sie die neue Website, um den [Tab „Übersicht“](/de/websites/overview-tab/) zu sehen.
- Bei PHP-Websites können Sie WordPress oder ein PHP-Framework direkt im Tab „Übersicht“ installieren. Siehe [WordPress](/de/websites/wordpress/).
- Fügen Sie [SSL](/de/websites/ssl/) hinzu, sobald der DNS-Eintrag der Domain auf diesen Server zeigt.
