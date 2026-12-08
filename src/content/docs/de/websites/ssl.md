---
title: SSL
description: Let's Encrypt ausstellen, ein eigenes Zertifikat installieren, eine CSR erzeugen und die HTTPS-Weiterleitung aktivieren.
---

Auf dem Tab **SSL** einer Website sehen Sie den Zertifikatsstatus und können das Zertifikat ausstellen, ersetzen oder entfernen.

## Aktueller Status

Wenn die Website bereits HTTPS verwendet, zeigt der obere Bereich des Tabs Folgendes an:

- **Quelle**: Let's Encrypt oder ein eigenes Zertifikat.
- **Aussteller** und **Namen** (die Domains, die das Zertifikat abdeckt).
- **Ablaufdatum** und verbleibende Tage. Bei weniger als 30 Tagen erscheint das Badge „Läuft bald ab“.
- Eine Warnung, wenn das Zertifikat die Hauptdomain **nicht abdeckt** oder wenn die Zertifikatskette von Browsern **nicht als vertrauenswürdig eingestuft wird**.

Let's-Encrypt-Zertifikate werden automatisch erneuert. Eigene Zertifikate werden nicht automatisch erneuert. Fügen Sie daher ein neues Zertifikat ein, bevor das alte abläuft.

## Let's-Encrypt-Zertifikat erhalten

1. Richten Sie den **A**-Eintrag der Domain auf die IP-Adresse des Servers (der Tab zeigt die zu verwendende Domain und IP an).
2. Klicken Sie auf **Let's Encrypt ausstellen**.

Das Panel prüft zuerst das DNS. Ist der Eintrag falsch, meldet es das Problem, anstatt eine Anfrage zu senden, die abgelehnt würde (so werden die Wiederholungslimits von Let's Encrypt nicht ausgelöst).

## Eigenes Zertifikat einfügen

Verwenden Sie diese Option, wenn Sie ein Zertifikat anderswo gekauft haben. Füllen Sie drei Felder aus:

- **Zertifikat**: beginnt mit `-----BEGIN CERTIFICATE-----`.
- **Privater Schlüssel**: beginnt mit `-----BEGIN PRIVATE KEY-----`. Lassen Sie das Feld leer, wenn das Zertifikat anhand einer vom Panel erzeugten CSR signiert wurde.
- **Zwischenzertifikatskette** (optional).

Das Panel lehnt das Zertifikat ab, wenn der Schlüssel nicht passt oder die Kette nicht vertrauenswürdig ist. Aktivieren Sie bei einem Cloudflare-Origin-Zertifikat oder einer privaten CA die Option **Auch installieren, wenn die Kette von Browsern nicht als vertrauenswürdig eingestuft wird**.

## CSR erzeugen, um ein Zertifikat zu kaufen

Öffnen Sie **Noch kein Zertifikat? Erzeugen Sie eine Anforderung (CSR), um eines zu kaufen**, wählen Sie den Algorithmus (ECDSA oder RSA) und erzeugen Sie die CSR. Das Panel erstellt den privaten Schlüssel und behält ihn auf dem Server, sodass der Schlüssel den Server nie verlässt. Geben Sie die CSR an den Zertifikatsverkäufer weiter. Sobald Sie das Zertifikat haben, fügen Sie es in das Feld **Zertifikat** ein und lassen **Privater Schlüssel** leer.

## HTTP auf HTTPS umleiten

Sobald ein Zertifikat installiert ist, kann der Bereich **Weiterleitung** Besucher von `http://` auf `https://` umleiten. Empfohlen. Ist die Option deaktiviert, lässt sich die Website weiterhin über `http://` öffnen.

## SSL entfernen

**SSL entfernen** setzt die Website auf HTTP zurück und löscht das Zertifikat und den privaten Schlüssel vom Server. Ein eingefügtes eigenes Zertifikat müssen Sie erneut einfügen, wenn Sie es wiederverwenden möchten.

:::note
Wenn die Website einen [benutzerdefinierten vHost](/de/websites/vhost/) verwendet, verweigert das Panel das Aktivieren oder Entfernen von SSL, bis Sie den vHost auf den Standard zurücksetzen.
:::
