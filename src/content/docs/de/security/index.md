---
title: Sicherheit
description: Das eigene SSL-Zertifikat des Panels, die ModSecurity-Web-Application-Firewall mit den OWASP-Regeln, fail2ban und Besucheradressen hinter Cloudflare.
---

![Die Seite „Sicherheit“](../../../../assets/screenshots/de/security.png)

Die Seite **Sicherheit** umfasst: das SSL-Zertifikat des Panels selbst, das Blockieren von Angriffen auf Websites (ModSecurity mit den OWASP-Regeln), das automatische Sperren von Adressen, die Passwörter erraten (fail2ban), und optionales YARA-Malware-Scanning.

## SSL-Zertifikat des Panels

Die erste Karte zeigt, welches Zertifikat das Panel verwendet. Eine neue Installation verwendet ein **selbstsigniertes** Zertifikat, daher warnen Browser, dass die Verbindung nicht sicher ist, wenn Sie das Panel über die IP-Adresse öffnen. Stellen Sie ein Zertifikat für eine Domain aus, um die Warnung zu entfernen.

Das Panel (Port 2610) und phpMyAdmin (Port 2611) verwenden dasselbe Zertifikat. Wenn Sie es einmal ausstellen, verschwindet die Warnung daher auf beiden Ports.

| Quelle | Bedeutung |
|---|---|
| **Selbstsigniert** | Die Standardeinstellung. Browser warnen; verwenden Sie es nur, bis Sie eine Domain haben |
| **Let's Encrypt** | Kostenlos, wird 30 Tage vor Ablauf automatisch erneuert (mit demselben Timer wie die Zertifikate der Websites) |
| **Eigenes Zertifikat** | Ein Zertifikat, das Sie gekauft oder anderweitig erhalten haben. Es wird nicht automatisch erneuert |

Sobald ein Zertifikat installiert ist, zeigt die Karte die Domain, die Quelle und die Zugriffsadressen an. Eine Warnung erscheint, wenn das Zertifikat die verwendete Domain **nicht abdeckt**.

### Mit Let's Encrypt ausstellen

1. Wählen Sie eine eigene Domain für das Panel, zum Beispiel `panel.example.com`. Verwenden Sie nicht den Namen einer Website, das Panel lehnt dies ab.
2. Richten Sie den **A**-Eintrag der Domain auf die IP-Adresse des Servers. Die Karte zeigt die zu verwendende IP an.
3. Öffnen Sie Port 80 zum Internet, auch in der Firewall Ihres VPS-Anbieters.
4. Geben Sie die Domain ein und klicken Sie auf **Zertifikat ausstellen**.

Das Panel prüft zuerst das DNS. Zeigt die Domain noch nicht auf den Server, meldet es das Problem, anstatt eine Anfrage zu senden, die abgelehnt würde. Für die Verifizierung öffnet das Panel einen Nginx-Server-Block auf Port 80, ausschließlich für die Domain des Panels. Er beantwortet die Let's-Encrypt-Challenge und leitet andere Anfragen an den Port des Panels weiter. Dieser Panel-Ablauf stellt Zertifikate nur für Domainnamen aus.

### Eigenes Zertifikat einfügen

Geben Sie die Domain ein, dann die Felder **Zertifikat**, **Privater Schlüssel** und optional **Zwischenzertifikatskette**, genau wie auf dem [SSL-Tab einer Website](/websites/ssl/). Das Zertifikat muss die oben angegebene Domain abdecken. Für ein Cloudflare-Origin-Zertifikat oder eine private CA aktivieren Sie die Option, das Zertifikat auch dann zu installieren, wenn Browser der Kette nicht vertrauen.

:::caution
Ein eigenes Zertifikat wird nicht automatisch erneuert. Fügen Sie ein neues ein, bevor es abläuft.
:::

### Zugriffsadressen

Sobald ein Zertifikat zur Domain passt, listet die Karte die funktionierenden Adressen auf:

- Panel: `https://domain:2610`, phpMyAdmin: `https://domain:2611`.
- Bei einem Let's-Encrypt- oder eigenen Zertifikat, das zum Namen passt, liefert Nginx die Domain zusätzlich auf Port 443 aus: das Panel unter `https://domain` und phpMyAdmin unter `https://domain/pma/`. Beim Öffnen des Panels über die IP werden weiterhin die beiden oben genannten Ports verwendet.

:::note
Eine Anmeldesitzung ist an die Adresse gebunden, unter der sie erstellt wurde. Öffnen Sie das Panel nach dem Ändern des Zertifikats über die neue Domain und melden Sie sich erneut an.
:::

### Zurück zum selbstsignierten Zertifikat

Öffnen Sie **Zurück zum selbstsignierten Zertifikat** und klicken Sie auf **Selbstsigniertes Zertifikat verwenden**. Das Panel antwortet dann nicht mehr unter dieser Domain und ist nur noch über die IP-Adresse mit dem selbstsignierten Zertifikat erreichbar.

## Web Application Firewall

Sie prüft jede Anfrage an eine Website, um SQL-Injection, XSS, unautorisiertes Lesen von Dateien, Remote-Befehlsausführung und Scanner zu blockieren. Sie gilt für jede Website. Das Panel und phpMyAdmin sind ausgenommen.

| Modus | Bedeutung |
|---|---|
| **Aus** | Keine Prüfung, kein Paket installiert |
| **Nur erkennen** | Protokolliert Anfragen, die die Regeln blockieren würden, lässt sie aber durch |
| **Blockieren** | Blockiert regelwidrige Anfragen und gibt 403 zurück |

:::tip
Betreiben Sie den Modus **Nur erkennen** einige Tage, bevor Sie auf **Blockieren** umschalten, um zu sehen, ob ein Plugin oder eigener Code fälschlicherweise blockiert wird.
:::

Beim ersten Mal installiert das Panel `libnginx-mod-http-modsecurity` und `modsecurity-crs`. Das Regelwerk benötigt etwa 30 bis 60 MB RAM. Erfasste Anfragen werden in `/var/log/mpn/modsec_audit.log` geschrieben (7 Tage aufbewahrt). Tatsächlich blockierte Anfragen werden zusätzlich in `/var/log/mpn/sites/<website>/error.log` geschrieben.

Auf Alpine 3.25 (AMD64/ARM64) ist ModSecurity mit OWASP CRS im vollständigen Speicherprofil (nominell ab 512 MiB) verfügbar. Erkennung oder Blockieren unter Sicherheit installiert das geprüfte native Nginx-1.30.9-Modul automatisch. Aus entlädt das Modul; bei 256 MiB bleibt es verborgen. Alpine-Auditlog: `/var/log/mpn-modsec/audit.log`.

## Besucheradressen hinter Cloudflare

Wenn Websites über Cloudflare geproxyt werden, sieht Nginx nur die Adressen von Cloudflare. Aktivieren Sie die Karte **Besucheradressen hinter Cloudflare**, damit Logs, fail2ban und die Firewall die echte Adresse des Besuchers sehen. Im Terminal: `mpn security cloudflare -on -apply`.

Nginx übernimmt die Adresse aus dem Header `CF-Connecting-IP` nur bei Verbindungen aus den veröffentlichten Netzen von Cloudflare; der Header von allen anderen wird ignoriert. Standardmäßig deaktiviert.

## fail2ban

Es sperrt eine IP-Adresse nach wiederholten falschen SSH- oder Panel-Anmeldungen und nach vielen durch die OWASP-Regeln blockierten Anfragen. Eine Sperre dauert 1 Stunde.

- **Nie blockierte Adressen**: eine IP oder ein Netz pro Zeile. Ihre aktuelle IP wird beim Aktivieren immer hinzugefügt.
- **Jails**: SSH, Panel-Anmeldung, Von OWASP-Regeln blockiert. Die Tabelle zeigt Fehlversuche, aktuell gesperrte Adressen und die Gesamtzahl gesperrter Adressen.
- **Entsperren**: hebt die Sperre einer Adresse sofort auf.

## Malware-Scanning mit YARA

Ab 1.2.7 kann **Sicherheit → Malware-Scan** PHP- und JavaScript-Dateien von Websites auf Muster prüfen, die mit Webshells, Backdoors und Node.js-Minern in Verbindung stehen. Aktivieren Sie die Funktion, um YARA zu installieren und nächtliche Scans einzuschalten; **Jetzt scannen** startet sofort eine Prüfung. Die Seite zeigt die Funde pro Website an, und ein Fund kann nach der Prüfung ignoriert werden.

Der nächtliche Job läuft mit niedriger CPU- und Festplattenpriorität und ist auf 25 % eines CPU-Kerns begrenzt. Er liest normalerweise nur neue oder geänderte Dateien, überspringt `node_modules` und `vendor` sowie Dateien, die größer als 2 MB sind. Aufgrund dieser Ausnahmen prüft er nicht jede Datei. Ein Fund muss untersucht werden; ein sauberes Ergebnis beweist nicht, dass eine Website frei von Malware ist. Der Scanner meldet nur: Er stellt keine Dateien der Website unter Quarantäne, löscht oder ändert sie nicht.

SSH-Befehle (als root ausführen):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

Um einen geprüften Fund zu ignorieren, verwenden Sie `mpn scan ignore -site example-com -file path/to/file.php -apply`. Der Pfad ist relativ zum Document Root dieser Website.
