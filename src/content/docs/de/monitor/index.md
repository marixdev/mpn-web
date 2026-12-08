---
title: Überwachung
description: Überwachen Sie CPU, Arbeitsspeicher, Datenträger, Netzwerk und Dienste des Servers.
---

![Die Seite „Überwachung"](../../../../assets/screenshots/en/monitor.png)

Die Seite **Überwachung** zeigt den Zustand von Prozessor, Arbeitsspeicher, Datenträgern und Netzwerk. Die Messwerte werden alle 30 Sekunden erfasst. Das Panel speichert detaillierte Messwerte der letzten 24 Stunden und bewahrt bis zu 30 Tage Verlauf auf. Ein frisch installiertes Panel benötigt einige Minuten, um zwei Messwerte zu sammeln, bevor Diagramme erscheinen.

## Zeitraum

Wählen Sie **1 Stunde**, **6 Stunden**, **24 Stunden**, **7 Tage** oder **30 Tage**, um den Zeitraum der Diagramme zu ändern. Jedes Diagramm kann auch als Tabelle angezeigt werden.

Für die letzten 24 Stunden bleibt die ursprüngliche Erfassung im 30-Sekunden-Takt erhalten. Ältere Verlaufsdaten werden zu 5-Minuten-Durchschnitten zusammengefasst, um den Speicherverbrauch zu verringern. Dadurch können kurze Spitzen in älteren Daten geglättet werden.

## Messwerte

- **Prozessor**: CPU-Auslastung und Anzahl der Kerne.
- **Arbeitsspeicher**: belegter Arbeitsspeicher ohne freigebbaren System-Cache sowie Swap.
- **Systemlast**: Last der letzten Minute im Vergleich zur Kernanzahl. Eine Last in Höhe der Kernanzahl entspricht der Vollauslastung. Bezeichnungen: Normal, Ziemlich hoch, Überlastet.
- **Betriebszeit**: seit dem letzten Start.
- **Datenträger**: Belegung pro Partition. Die Bezeichnungen **Füllt sich** und **Fast voll** warnen frühzeitig.
- **Netzwerk**: Empfangs- und Sendegeschwindigkeit über alle physischen Netzwerkschnittstellen.
- **Dienste**: Läuft, Gestoppt oder Fehlgeschlagen. Verwalten Sie sie unter [Dienste](/de/services/).
