---
title: Dateien
description: Verwalten Sie die Dateien einer Website im Browser, einschließlich Hochladen, Bearbeiten, Komprimieren, Berechtigungen, Ausschneiden, Kopieren und Einfügen.
---

Der Tab **Dateien** ist der Dateimanager der Website. Jede Aktion läuft über SFTP als Systemkonto der Website. Sie kann daher nur die Dateien dieser Website berühren und hat genau die Berechtigungen dieses Kontos.

![Der Tab „Dateien“ mit dem Verzeichnis htdocs](../../../../assets/screenshots/de/site-files.png)

## Voraussetzungen

Für den Tab „Dateien“ muss die SSH/SFTP-Anmeldung für die Website aktiviert sein, siehe [SSH/SFTP](/websites/ssh/). Meldet das Panel, dass es sich nicht als Website-Konto anmelden kann, öffnen Sie die Karte „SSH/SFTP“ und prüfen Sie den Panel-Schlüssel.

## Navigieren

- Die Pfadleiste oben zeigt das geöffnete Verzeichnis. Klicken Sie auf einen Teil des Pfads, um dorthin zurückzukehren, oder auf **Eine Ebene nach oben**.
- Klicken Sie auf einen Verzeichnisnamen, um es zu öffnen. Klicken Sie auf den Namen einer Textdatei, um sie zu bearbeiten.
- **Nach Namen filtern** blendet Einträge aus, die nicht zu Ihrer Eingabe passen.
- Klicken Sie auf die Spaltenüberschrift **Name**, **Größe** oder **Geändert**, um zu sortieren.

Jedes Verzeichnis zeigt bis zu 5.000 Einträge. Gibt es mehr, weist das Panel darauf hin. Verwenden Sie dann das [Terminal](/websites/terminal/) oder SFTP, um alle Einträge zu sehen.

## Erstellen und Hochladen

- **Neue Datei** und **Neues Verzeichnis** erstellen einen Eintrag im geöffneten Verzeichnis.
- **Hochladen** öffnet eine Dateiauswahl. Sie können Dateien auch per Drag-and-drop auf die Seite ziehen. Während des Hochladens wird ein Fortschrittsbalken angezeigt. Aktivieren Sie **Vorhandene Dateien überschreiben**, um Dateien mit demselben Namen zu ersetzen.

Jeder Upload kann bis zu 1 GB groß sein.

## Mehrere Einträge auswählen

Aktivieren Sie das Kästchen links in jeder Zeile oder das Kästchen in der Tabellenkopfzeile, um alle auszuwählen. Sobald Einträge ausgewählt sind, erscheint eine Symbolleiste mit **Ausschneiden**, **Kopieren**, **Auswahl komprimieren**, **Berechtigungen ändern** und **Löschen**. Klicken Sie auf **Auswahl aufheben**, um abzubrechen.

## Kontextmenü

Klicken Sie mit der rechten Maustaste auf einen Eintrag, um sein Menü zu öffnen. Das Menü hängt vom Eintrag ab: Dateien haben **Herunterladen** (Textdateien zusätzlich **Bearbeiten**, ZIP-Dateien zusätzlich **Extrahieren**), Verzeichnisse haben **Öffnen**. Mit einem Rechtsklick auf einen leeren Bereich erhalten Sie **Hochladen**, **Neue Datei**, **Neues Verzeichnis**, **Aktualisieren** und **Einfügen**.

![Kontextmenü auf index.html](../../../../assets/screenshots/en/site-files-menu.png)

## Ausschneiden, Kopieren und Einfügen

1. Wählen Sie einen oder mehrere Einträge aus und wählen Sie dann **Ausschneiden** oder **Kopieren** (über die Symbolleiste, das Kontextmenü oder ein Tastenkürzel).
2. Öffnen Sie das Zielverzeichnis. Eine Leiste über der Tabelle zeigt an, wie viele Einträge zum Einfügen bereitstehen.
3. Klicken Sie auf **N Einträge hier einfügen**, oder klicken Sie mit der rechten Maustaste auf ein Verzeichnis und wählen Sie **Einfügen**, um dort einzufügen.

![Die Einfügeleiste und das Kontextmenü auf einem Verzeichnis](../../../../assets/screenshots/en/site-files-paste.png)

**Ausschneiden** verschiebt die Einträge, **Kopieren** erstellt Kopien. Klicken Sie in der Einfügeleiste auf **Abbrechen**, um sie zu verwerfen. Die Warteliste existiert nur im geöffneten Browser-Tab und funktioniert nur innerhalb derselben Website.

Ein Verzeichnis kann nicht in sich selbst oder in eines seiner Unterverzeichnisse eingefügt werden. Tritt mittendrin ein Fehler auf, meldet das Panel, wie viele Dateien und Verzeichnisse vor dem Fehler verarbeitet wurden.

## Dateien bearbeiten

Wählen Sie **Bearbeiten**, um die Datei in einem Editor mit Syntaxhervorhebung zu öffnen. Drücken Sie **Strg+S**, um zu speichern. Das Panel öffnet nur Textdateien unter 2 MB.

Wurde die Datei nach dem Öffnen anderweitig geändert, überschreibt das Panel sie nicht sofort und weist Sie darauf hin. Ihre Änderungen bleiben auf der Seite erhalten. Speichern Sie erneut, um zu überschreiben.

## Komprimieren und Extrahieren

- **Komprimieren** (oder **Auswahl komprimieren**) erstellt eine ZIP-Datei im geöffneten Verzeichnis. Den Namen legen Sie selbst fest.
- **Extrahieren** entpackt eine ZIP-Datei in das geöffnete Verzeichnis. Aktivieren Sie **Beim Extrahieren überschreiben**, um vorhandene Dateien zu ersetzen.

Das Panel überspringt Links und Spezialdateien in einer ZIP-Datei und weist ZIP-Dateien zurück, die außerhalb des Zielverzeichnisses schreiben würden.

## Berechtigungen ändern

Wählen Sie eine oder mehrere Dateien oder Ordner aus und drücken Sie **F8**, um **Berechtigungen ändern** (chmod) zu öffnen. Prüfen Sie die Auswahl und bestätigen Sie im Dialog.

**Berechtigungen ändern** öffnet einen Dialog mit neun Kästchen (Lese-, Schreib- und Ausführungsrechte für Eigentümer, Gruppe und Andere) oder einem Oktalfeld, z. B. `644`. Bei Verzeichnissen können Sie die Änderung rekursiv auf deren Inhalt anwenden und dabei nur Dateien, nur Verzeichnisse oder beides wählen. Übliche Werte: Dateien `644`, Verzeichnisse `755`.

Gehört das Website-Konto nicht zur Gruppe eines Verzeichnisses, kann das System beim Ändern der Berechtigungen dessen setgid-Bit entfernen. Das Panel weist Sie darauf hin, wenn das geschieht.

## Tastenkürzel

Die Tastenkürzel funktionieren nur, wenn Sie nicht in ein Feld tippen.

| Taste | Aktion |
|---|---|
| **F2** | Ausgewählten Eintrag umbenennen |
| **F8** | Berechtigungen der ausgewählten Einträge ändern (chmod) |
| **Entf** | Ausgewählte Einträge löschen |
| **Strg+X** | Ausschneiden |
| **Strg+C** | Kopieren (wenn auf der Seite kein Text ausgewählt ist) |
| **Strg+V** | Im geöffneten Verzeichnis einfügen |
| **Esc** | Menü schließen, Auswahl aufheben |

:::caution
Das Löschen kann nicht rückgängig gemacht werden. Ein gelöschtes Verzeichnis wird samt Inhalt entfernt. Erstellen Sie eine [Sicherung](/websites/backups/), bevor Sie etwas Wichtiges löschen.
:::
