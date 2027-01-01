---
title: Backups
description: Nächtliche und manuelle Backups, wie viele Kopien aufbewahrt werden, Wiederherstellung und das Kopieren von Backups vom Server zu Google Drive, S3, B2, SFTP und 50 weiteren Speicheranbietern.
---

## Unterstützung und Grenzen in 1.5.0

- Backups enthalten konsistente WAL-fähige SQLite-Snapshots; Wiederherstellung überschreibt keine bestehende ID. Auf Alpine läuft der DNS-Agent separat mit OpenRC; autoritatives DNS benötigt TCP und UDP 53.

Der Tab **Backups** verwaltet die Backups der Dateien und Datenbanken einer Website.

## Automatische Backups

Jede Nacht gegen 03:30 Uhr wird von jeder Website ein Backup erstellt. Die Backups liegen auf diesem Server (`/var/backups/mpn`) und **schützen Sie daher nicht, wenn der Server verloren geht**. Aktivieren Sie das [externe Backup](#off-site-backup) weiter unten.

## Aufzubewahrende Backups

Die Karte **Aufzubewahrende Backups** legt fest, wie viele der neuesten Backups der Website aufbewahrt werden, von 1 bis 365. Solange Sie den Wert nicht ändern, beträgt er 7.

- Das nächtliche Backup, ein mit **Back up** erstelltes Backup und die Kopie im externen Speicher behalten jeweils so viele Backups.
- Bei einer kleineren Zahl werden die älteren Backups der Website sofort gelöscht.
- Jede Website hat ihre eigene Zahl.

Über SSH: `mpn backup keep -site NAME -n 3 -apply` (ohne `-n` wird die aktuelle Zahl angezeigt).

## Auf diesem Server aufbewahrt

Ist das [externe Backup](#off-site-backup) für eine Website aktiviert, enthält die Karte zusätzlich **Auf diesem Server aufbewahrt**, mit einem Wert von 0 bis zur oben genannten Zahl. Backups darüber hinaus werden vom Server gelöscht, aber erst, nachdem die Kopie jedes einzelnen Backups im Speicher vollständig geprüft wurde. Ein Backup, das nicht geprüft werden kann, bleibt erhalten. Der Speicher behält weiterhin die volle Anzahl.

- Beim Speichern der Zahl startet sofort eine Kopie, sodass die älteren Backups innerhalb weniger Minuten verschwinden und nicht erst in der nächsten Nacht. Die Seite aktualisiert sich nicht von selbst: Laden Sie sie neu.
- Bei 0 bleibt kein Backup länger auf dem Server, als eine Kopie dauert. Ein Backup, dessen Kopie fehlgeschlagen ist, bleibt auf dem Server.
- Läuft bereits eine Kopie, wird die Zahl gespeichert, und die älteren Backups werden nach der nächsten Kopie gelöscht.

Über SSH: `mpn backup local -site NAME -n 2 -apply` (ohne `-n` wird die aktuelle Zahl angezeigt). Das funktioniert nur für eine Website, bei der das externe Kopieren aktiviert ist.

## Backup-Liste

Jede Zeile zeigt **Zeit**, **Status** (Vollständig / Unvollständig / Nicht lesbar), **Inhalt** (Dateien, DB) und **Größe**.

## Jetzt sichern

Klicken Sie im Abschnitt **Jetzt sichern** auf **Back up**, um eine manuelle Kopie zu erstellen, zum Beispiel vor einem WordPress-Update.

## Wiederherstellen

Klicken Sie bei der gewünschten Kopie auf **Restore** und wählen Sie dann Dateien, Datenbank oder beides.

:::caution
Beim Wiederherstellen werden passende Dateien und Datenbanktabellen auf dem Server durch die gesicherten Versionen ersetzt. Dateien und Tabellen, die nach dem Backup erstellt wurden, bleiben erhalten. Wenn der aktuelle Stand wichtig ist, erstellen Sie zuerst ein neues Backup.
:::

## Externes Backup

Nach jedem nächtlichen Backup wird die neue Kopie an den von Ihnen gewählten Speicher gesendet, sodass die Backups einen Serverausfall überstehen. Die Verbindung wird von allen Websites gemeinsam genutzt. Jede Website schaltet das Kopieren separat ein oder aus.

### Speicheranbieter

Die Liste **Speicher auswählen** hat ein Suchfeld. Sie bietet:

| Speicher | Was Sie benötigen |
|---|---|
| **Google Drive** | Eine Client-ID und ein Client-Secret aus der Google Cloud Console. Siehe [Google Drive](#google-drive). |
| **Google Drive (rclone token)** | Ein Token von `rclone authorize "drive"` auf Ihrem Computer. Siehe [Token mit rclone authorize erstellen](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, andere S3-Anbieter) | Access Key ID, Secret Access Key, Bucket; Endpoint und Region hängen vom Anbieter ab. Bei Cloudflare R2 lautet der Endpoint `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID und Application Key, idealerweise auf einen Bucket beschränkt. Der Bucket muss existieren. |
| **SFTP** | Host, Port, Benutzer, ein Passwort oder ein privater Schlüssel ohne Passphrase sowie der **Host-Key** als `ssh-ed25519 AAAA…` (erhalten Sie mit `ssh-keyscan -t ed25519 <host>` auf einem vertrauenswürdigen Rechner). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | Die WebDAV-Adresse und ein Konto. Bei Nextcloud lautet die Adresse `https://<host>/remote.php/dav/files/<user>/`; verwenden Sie ein App-Passwort. |
| **FTP** | Host, Port, Benutzer, Passwort. TLS (FTPS) ist standardmäßig aktiviert; schalten Sie es nur aus, wenn der FTP-Server es nicht unterstützt, da Passwort und Daten sonst unverschlüsselt über das Netzwerk gehen. |

Danach enthält die Liste die übrigen von rclone unterstützten Speicher. Ihre Felder sind die eigenen Optionen von rclone, auf Englisch.

- **Anmeldung über einen Browser** (siehe [Bei einem Speicher anmelden](#signing-in-to-a-storage)): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Schlüssel, Konto oder Adresse**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (und Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (Windows-Freigabe, NAS), Hadoop HDFS.

### Verbinden

1. Wählen Sie im Tab **Backups** auf der Karte **Externes Backup** unter **Speicher auswählen** einen Typ und füllen Sie die Felder aus. **Ordner im Speicher** ist optional; damit werden die Backups in einem eigenen Ordner abgelegt, zum Beispiel `server1`.
2. Klicken Sie auf **Verbinden und testen**. Das Panel schreibt eine kleine Datei, liest sie zurück und löscht sie; die Verbindung wird nur gespeichert, wenn alle drei Schritte funktionieren. Andernfalls zeigt es an, welcher Schritt fehlgeschlagen ist, und speichert nichts.
3. Klicken Sie für jede Website auf **Kopieren aktivieren**. Sie können auch auf **Jetzt kopieren** klicken, um eine Kopie im Hintergrund auszuführen.

Backups werden unter `mpn-backups/<website>/<time>/` gespeichert. Der Speicher behält so viele Kopien, wie in den [Aufzubewahrenden Backups](#backups-to-keep) der Website festgelegt sind, und entfernt ältere. Eine abgebrochene Kopie wird beim nächsten Mal mit den fehlenden Teilen fortgesetzt.

### Bei einem Speicher anmelden

Bei Speichern, die sich über einen Browser anmelden (Google Drive, OneDrive, Dropbox, Box, pCloud und die anderen in der Liste oben), wählen Sie den Speicher aus und klicken auf **Bei … anmelden**. Auf Ihrem Computer muss nichts installiert werden.

1. Klicken Sie auf den vom Panel angezeigten Link und erlauben Sie den Zugriff.
2. Der Speicher zeigt dann einen Code an, oder der Browser zeigt eine Seite, die nicht erreichbar ist (`localhost:53682`). Das ist zu erwarten. Kopieren Sie den Code oder die gesamte Adresse aus der Adressleiste.
3. Fügen Sie ihn im Panel ein und klicken Sie auf **Verbinden**. Das Panel testet den Speicher mit einer kleinen Datei.

Eine Anmeldung kann bis zu dem vom Panel angezeigten Zeitpunkt abgeschlossen werden und lässt sich abbrechen. Mit **Eigene App verwenden** geben Sie Ihre eigene Client-ID und Ihr eigenes Secret an. Ohne diese Option nutzt die Anmeldung die App von rclone, die sich alle rclone-Nutzer teilen und die der Anbieter möglicherweise drosselt.

Wenn dies bei einem Speicher nicht funktioniert, erstellen Sie wie unten beschrieben ein Token auf Ihrem eigenen Computer und fügen Sie es ein.

### Token mit rclone authorize erstellen

Die Anmeldung oben genügt den meisten Nutzern. Verwenden Sie ein Token, wenn Sie das bevorzugen oder wenn die Anmeldung nicht funktioniert. Speicher, die sich über einen Browser anmelden (Google Drive mit Token, OneDrive, Dropbox, Box, pCloud…), benötigen ein Token, das auf Ihrem eigenen Computer mit [rclone](https://rclone.org/downloads/) erstellt wird. Auf dem Server muss nichts installiert werden.

Die folgenden Befehle verwenden `drive` (Google Drive). Für anderen Speicher setzen Sie stattdessen dessen Typ ein:

| Speicher | Typ |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. Laden Sie rclone für Ihren Computer herunter und entpacken Sie es.**

| System | Download |
|---|---|
| Windows (64-Bit) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64-Bit) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64-Bit) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Öffnen Sie ein Terminal im entpackten Ordner und führen Sie rclone authorize aus.**

- **Windows**: Öffnen Sie den Ordner mit `rclone.exe`, klicken Sie in die Adressleiste, geben Sie `cmd` ein und drücken Sie die Eingabetaste. Eine Eingabeaufforderung öffnet sich in diesem Ordner. Führen Sie aus:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: Wechseln Sie im Terminal in den Ordner (geben Sie `cd ` ein, ziehen Sie den Ordner ins Fenster und drücken Sie die Eingabetaste). Entfernen Sie beim ersten Mal die Download-Quarantäne und führen Sie dann rclone aus:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: Führen Sie in einem Terminal im entpackten Ordner aus:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Mit Homebrew (macOS) oder einem Paketmanager können Sie rclone stattdessen installieren (`brew install rclone`, oder `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) und `rclone authorize "drive"` an beliebiger Stelle ausführen.

**3. Erlauben Sie den Zugriff im Browser.**

rclone öffnet Ihren Browser. Melden Sie sich bei dem Konto an, das die Backups speichern soll, und klicken Sie auf **Allow**. Der Browser zeigt dann *Success!* unter einer `http://127.0.0.1:53682/`-Adresse an. Wenn sich der Browser nicht öffnet, kopieren Sie den Link `http://127.0.0.1:53682/auth?state=…` aus dem Terminal in einen Browser auf demselben Computer. Lassen Sie das Terminal geöffnet, bis es das Token ausgibt.

**4. Kopieren Sie das Token.**

Das Terminal gibt aus:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Kopieren Sie das JSON von `{` bis `}`. Es funktioniert auch, die Pfeilzeilen mitzukopieren: Das Panel entfernt sie.

**5. Fügen Sie es im Panel ein.**

Öffnen Sie unter **Speicher auswählen** den Eintrag **Google Drive (rclone token)**, fügen Sie das JSON in **OAuth Access Token as a JSON blob** (das Feld `token`) ein, lassen Sie die übrigen Felder leer und klicken Sie auf **Verbinden und testen**.

:::note
- Wenn **Google Application Client Id** und **Client Secret** leer bleiben, wird der gemeinsame Schlüssel von rclone verwendet. Das funktioniert, aber Google begrenzt, wie schnell alle rclone-Nutzer zusammen arbeiten dürfen, sodass große Backups langsam sein können. Für volle Geschwindigkeit [erstellen Sie eine eigene Client-ID](https://rclone.org/drive/#making-your-own-client-id) und führen `rclone authorize "drive" "<client id>" "<client secret>"` aus. Tragen Sie dann dieselbe ID und dasselbe Secret im Panel ein.
- Ein Token von `rclone authorize "drive"` gibt Zugriff auf das gesamte Drive. Wenn das Panel nur seine eigenen Dateien sehen soll, verwenden Sie stattdessen [Ihren eigenen OAuth-Client](#google-drive).
- Das Token ist der Schlüssel zum Konto. Geben Sie es an niemanden weiter; das Panel speichert es in einer Datei, die nur root lesen kann.
:::

### Google Drive

Es gibt zwei Möglichkeiten, Google Drive zu verbinden:

- **Mit einem Token** (oben): am schnellsten, bei Google ist nichts einzurichten.
- **Mit Ihrem eigenen OAuth-Client**: Das Panel fragt nur den Scope `drive.file` an und sieht daher nur die Dateien, die es selbst erstellt.

Für Ihren eigenen OAuth-Client:

1. Erstellen Sie in der [Google Cloud Console](https://console.cloud.google.com/) ein Projekt (oder wählen Sie eines aus).
2. **APIs & Services → Library**: Suchen Sie nach **Google Drive API** und klicken Sie auf **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): Wählen Sie **External**, tragen Sie den App-Namen und Ihre E-Mail-Adresse ein und fügen Sie unter **Audience** Ihr Google-Konto als **Test user** hinzu (oder klicken Sie auf **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, Typ **TVs and Limited Input devices**. Kopieren Sie die **Client ID** und das **Client secret**.
5. Öffnen Sie im Panel **Google Drive** (nicht den Eintrag mit „rclone token"), geben Sie beide Werte ein und klicken Sie auf **Google Drive verbinden**.
6. Öffnen Sie die angezeigte Adresse, melden Sie sich bei Google an und geben Sie den Code ein. Kehren Sie dann zurück und klicken Sie auf **Ich habe den Zugriff autorisiert**.

:::note
Solange sich die App im Status **Testing** befindet, beendet Google die Anmeldung nach 7 Tagen, und das Kopieren stoppt mit der Meldung, sich erneut zu verbinden. Veröffentlichen Sie die App (Schritt 3), um das zu vermeiden. Google muss eine App, die nur Sie verwenden, nicht verifizieren.
:::

### Aus dem externen Speicher wiederherstellen

Klicken Sie auf **Backups im Speicher anzeigen**, um die Kopien der Website aufzulisten, und dann bei der benötigten Kopie auf **Auf den Server herunterladen**. Der Download läuft im Hintergrund. Das Panel prüft jede Datei und akzeptiert nur ein Backup, das von diesem Rechner signiert wurde (siehe unten). Nach dem Download stellen Sie es wie jedes andere Backup aus der Liste am Anfang des Tabs wieder her.

### Backup-Signaturen

Ab Version 1.2.0 enthält das MANIFEST jedes Backups den SHA-256-Hash jeder Datei sowie eine HMAC-Signatur, die mit dem eigenen Schlüssel des Rechners, `/etc/mpn/backup.key` (nur für root lesbar), erstellt wird. Wer den Speicher verändern kann, kann Ihnen trotzdem kein gefälschtes Backup auf den Server schieben.

:::caution
Backups, die mit 1.1.x oder älter erstellt wurden, sind nicht signiert und können daher nicht aus dem externen Speicher heruntergeladen werden. Kopien auf dem Server lassen sich wie bisher wiederherstellen. Wenn Sie auf einen neuen Server umziehen, kopieren Sie auch `/etc/mpn/backup.key` dorthin, falls Sie die alten Kopien dort herunterladen möchten.
:::

:::note
Backups enthalten sowohl die Datenbank als auch die Dateien. Kopieren Sie sie daher nur in Speicher, dem Sie vertrauen. Die Zugangsdaten des Speichers können nur von root gelesen werden.
:::

**Trennen** löscht die Zugangsdaten des Speichers vom Server (bei Google Drive mit Ihrem eigenen OAuth-Client wird außerdem der Zugriff bei Google widerrufen). Kopien, die sich bereits im Speicher befinden, bleiben dort. Dies gilt für alle Websites.

## PostgreSQL-Datenbanken

Ab Version 1.2.7 sichern Website-Backups auch PostgreSQL-Datenbanken mit `pg_dump` und stellen sie mit `psql` wieder her. Welches Werkzeug verwendet wird, richtet sich nach der gespeicherten Engine der Datenbank. Stellen Sie auf einem Server wieder her, auf dem die passende Datenbank-Engine installiert ist; PostgreSQL-Daten werden dabei nicht in MySQL umgewandelt und umgekehrt.
