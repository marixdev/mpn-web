---
title: E-Mail
description: Ein eigener Mailserver mit Postfix, Dovecot und OpenDKIM; Domains, Postfächer und Aliase.
---

![Die E-Mail-Seite des Panels](../../../../assets/screenshots/en/email.png)

Die Seite **E-Mail** verwaltet den serverweiten Mailserver: Er empfängt und sendet E-Mails für die Domains Ihrer Websites, und die Postfächer werden per IMAP abgerufen. Der Mailserver wird nur installiert, wenn Sie ihn einschalten.

## Mailserver einschalten

Wenn er aktiviert wird, installiert das Panel Postfix (Empfang und Versand), Dovecot (Postfächer, IMAP) und OpenDKIM (Signierung). Diese drei Dienste benötigen etwa 40 bis 80 MB RAM. Beim Ausschalten werden die Dienste gestoppt, Postfächer und DKIM-Schlüssel bleiben erhalten.

1. Geben Sie den **Mailserver-Namen** ein, zum Beispiel `mail.example.com`.
2. Richten Sie den **A**-Eintrag auf die Server-IP und setzen Sie den **PTR**-Eintrag (Reverse-DNS) der IP bei Ihrem Hosting-Anbieter auf denselben Namen.
3. Klicken Sie auf **Mailserver aktivieren**.

Das Panel öffnet die Mail-Ports in der Firewall, wenn die Panel-Firewall eingeschaltet ist. Viele VPS-Anbieter sperren den ausgehenden Port 25. Bitten Sie den Anbieter, ihn zu öffnen, falls keine E-Mails versendet werden.

Wenn Exim, Sendmail oder OpenSMTPD den Port 25 auf dem Rechner belegt, entfernen Sie es zuerst.

## TLS-Zertifikat

Das anfängliche Zertifikat ist selbstsigniert, daher zeigen Mail-Apps Warnungen an. Klicken Sie vor dem produktiven Einsatz auf **Let's-Encrypt-Zertifikat abrufen** für den Mailserver-Namen. Dafür muss der A-Eintrag korrekt sein und Nginx auf Port 80 laufen. Das Panel erneuert das Zertifikat automatisch.

## Mail-Domains

Fügen Sie unter **Mail-Domains** eine Domain hinzu. Das Panel erstellt einen DKIM-Schlüssel und zeigt die hinzuzufügenden DNS-Einträge an (MX, SPF, DKIM, DMARC). DMARC startet im Überwachungsmodus (`p=none`).

Wenn die Domain Cloudflare verwendet, siehe [DNS über Cloudflare hinzufügen](/de/email/cloudflare/).

## Postfächer und Aliase

Postfächer und Aliase können Sie auch im Tab **E-Mail** jeder Website verwalten.

- **Postfächer**: Name, ein Passwort mit 10 bis 128 Zeichen (das Panel speichert nur einen Hash) und eine optionale maximale Größe.
- **Aliase**: An einen Alias gesendete E-Mails werden an bis zu 20 Zieladressen weitergeleitet, auch an Adressen anderer Domains.
- Beim Löschen einer Domain werden alle zugehörigen Postfächer und Aliase aus dem Panel entfernt. Aktivieren Sie das zusätzliche Kontrollkästchen, um auch die auf der Festplatte gespeicherten E-Mails zu löschen.

### Postfächer aus einer Datei erstellen

Im Tab **E-Mail** der Website beginnt das Formular für neue Postfächer mit einem bearbeitbaren Zufallspasswort. Für die Massenanlage laden Sie eine UTF-8-CSV-Datei, eine Excel-Datei (`.xlsx`) oder eine UTF-8-TXT-Datei mit bis zu 50 Postfächern und einer maximalen Größe von 256 KiB hoch. Verwenden Sie in CSV oder im ersten Excel-Blatt `address,password,quota_mb`, in TXT eine Adresse pro Zeile. Verwenden Sie lokale Namen oder vollständige Adressen in der Mail-Domain der Website. Lassen Sie Passwörter leer, damit sie generiert werden, und kopieren Sie die generierten Passwörter aus den Ergebnissen, bevor Sie die Seite verlassen.

## Einstellungen für Mail-Clients

- **Eingang (IMAP)**: Ihr Mailserver-Name, Port 993 (SSL/TLS).
- **Ausgang (SMTP)**: Port 465 (SSL/TLS) oder 587 (STARTTLS).
- Der Benutzername ist die vollständige E-Mail-Adresse.

Weiter: [Webmail](/de/email/webmail/).
