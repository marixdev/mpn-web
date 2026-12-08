---
title: Firewall
description: Eingehenden Datenverkehr steuern und einzelne IP-Adressen oder Netzwerke blockieren.
---

![The Firewall page](../../../../assets/screenshots/de/firewall.png)

Die Seite **Firewall** blockiert jede Verbindung zum Server, außer den Verbindungen, die Sie erlauben. Das Panel verwendet nftables.

## Immer offen

Der **SSH**-Port und der **Panel**-Port (mit phpMyAdmin) sind immer offen und können nicht gelöscht werden, sodass Sie sich nicht aussperren können. Sie werden bei jedem Laden der Regeln aus sshd und nginx gelesen, daher ist ein von Ihrem Anbieter gesetzter SSH-Port außer 22 von Anfang an offen.

## Dienst-Ports

Die Karte **Dienst-Ports** verschiebt SSH, das Panel, phpMyAdmin oder Webmail auf einen anderen Port. Geben Sie den neuen Port neben dem Dienst ein und klicken Sie auf **Ändern**. Die Firewall-Regeln und die fail2ban-Jails folgen der Änderung.

SSH und das Panel werden in zwei Schritten geändert, sodass ein falscher Port Sie nie aussperrt:

1. Der neue Port wird neben dem alten geöffnet. Beide funktionieren.
2. Prüfen Sie den neuen Port. Öffnen Sie für SSH eine neue SSH-Sitzung darauf; bereits geöffnete Sitzungen bleiben geöffnet. Klicken Sie für das Panel auf **Panel auf Port … öffnen**.
3. Schließen Sie den alten Port: **Es funktioniert, … schließen** für SSH, **Port … schließen** auf der auf dem neuen Port geöffneten Panel-Seite. **Abbrechen, alten Port behalten** geht zurück.

Wenn 10 Minuten lang nichts unternommen wird, wird allein der alte Port wiederhergestellt.

phpMyAdmin und Webmail werden in einem Schritt geändert. Das Verschieben des Panels behält deren Ports bei. Ein Webmail-Port, der gesetzt wird, während Webmail ausgeschaltet ist, wird verwendet, sobald es eingeschaltet wird. Über die Domain des Panels (`/pma/`, `/webmail/`) spielt der Port keine Rolle.

| Dienst | Erlaubte Ports |
|---|---|
| SSH | 1 bis 65535 |
| Panel, phpMyAdmin, Webmail | 1024 bis 65535 |

Ports, die von Websites (80, 443), Mail, MySQL, PHP-FPM, einem anderen Dienst, einer Node.js- oder Python-Website oder einem anderen Programm verwendet werden, werden abgelehnt.

:::caution
Wenn Ihr Anbieter eine eigene Firewall hat (Sicherheitsgruppe, Cloud-Firewall), öffnen Sie dort den neuen Port, bevor Sie ihn ändern. Das Panel kann diese Firewall nicht ändern.
:::

Dasselbe funktioniert per SSH, nützlich, wenn das Panel nicht erreichbar ist:

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # or: mpn port cancel -service ssh -apply
```

Der SSH-Port wird in `/etc/ssh/sshd_config.d/00-mpn-port.conf` geändert. `Port`-Zeilen in anderen Dateien werden auskommentiert, und die Originaldateien werden in `/var/backups/mpn-ssh-port` aufbewahrt. Wenn `sshd -t` das Ergebnis ablehnt, werden alle Dateien zurückgesetzt. Eine Konfiguration, deren `ListenAddress` ihren eigenen Port nennt, wird nicht geändert; ändern Sie diese von Hand.

## Aktivieren

Klicken Sie auf **Firewall aktivieren**. Beim ersten Mal installiert das Panel nftables, falls es fehlt, und öffnet die Ports 80 und 443 (Websites) sowie die SSH- und Panel-Ports. Der Server kann das Internet weiterhin normal erreichen.

**Firewall deaktivieren** behält die Regeln bei und wendet sie nur nicht mehr an. Wenn auf dem Rechner ufw läuft, schalten Sie es zuerst aus: Zwei Firewalls zusammen machen die Regeln unvorhersehbar. Unter AlmaLinux, Rocky Linux und CentOS Stream hat der Installer firewalld bereits ausgeschaltet.

## Regel hinzufügen

| Feld | Bedeutung |
|---|---|
| **Aktion** | Erlauben oder Blockieren |
| **Protokoll** | TCP, UDP oder beides |
| **Port** | Ein Port (`443`), ein Bereich (`8000-8100`) oder leer für alle Ports |
| **Von Adresse** | Eine IP (`203.0.113.7`) oder ein Netzwerk (`203.0.113.0/24`); leer für alle Adressen |
| **Notiz** | Optional |

Es gibt eine maximale Anzahl an Regeln, die neben der Schaltfläche zum Hinzufügen angezeigt wird.

## Adresse blockieren

Der Abschnitt **Adresse blockieren** blockiert eine IP oder ein Netzwerk für den gesamten Server, zum Beispiel eine Adresse, die Passwörter errät.

:::note
Die Seite zeigt Ihre aktuelle IP-Adresse an. Eine Regel, die diese Adresse für SSH oder das Panel blockieren würde, wird abgelehnt.
:::
