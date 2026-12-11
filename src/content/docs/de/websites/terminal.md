---
title: Terminal
description: Eine Befehlszeile im Browser, angemeldet mit dem eigenen Konto der Website.
---

Der Tab **Terminal** öffnet eine Befehlszeilensitzung im Browser, angemeldet mit dem eigenen Systemkonto der Website. Die Sitzung hat nur die Berechtigungen dieses Kontos und kann keine anderen Websites erreichen.

## Voraussetzungen

Für das Terminal muss der SSH/SFTP-Zugang für die Website aktiviert sein, siehe [SSH/SFTP](/websites/ssh/). Ist er deaktiviert, zeigt der Tab einen Hinweis mit einem Link zur Übersicht an, wo Sie ihn aktivieren können.

## Sitzungsstatus

- **Verbindung wird hergestellt…**, danach **Verbunden**.
- **Sitzung beendet**: Sie haben `exit` eingegeben oder die Sitzung wurde geschlossen.
- **Verbindung nicht möglich**: Meist ist der Schlüssel des Panels defekt. Öffnen Sie die Karte SSH/SFTP in der Übersicht und klicken Sie auf **Schlüssel wiederherstellen**.

Das Terminal und der Dateimanager verbinden sich per SSH mit dem Server selbst, über den Port, auf dem sshd lauscht. Ein anderer Port als 22, den Ihr Anbieter festlegt oder den Sie unter [Firewall › Service ports](/firewall/#service-ports) geändert haben, wird automatisch erkannt.

Die Anzahl der gleichzeitig geöffneten Terminals ist begrenzt. Meldet das Panel, dass zu viele Terminals geöffnet sind, schließen Sie ältere Sitzungen und versuchen Sie es erneut.

## Gespeicherte Befehle und Verlauf

Speichern Sie unter Gespeicherte Befehle eine einzelne Befehlszeile. Sie bleibt pro Panel-Konto und Website verfügbar. Fügen Sie den Befehl ein, prüfen Sie ihn und drücken Sie Enter. Administratoren sehen im Verlauf Datum und Uhrzeit (UTC), Benutzer und Bash-Befehl für bis zu 72 Stunden. Eingaben an separate Programmprompts bleiben außen vor.
