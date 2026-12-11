---
title: Terminal
description: Tarayıcıda, web sitesinin kendi hesabıyla oturum açılmış bir komut satırı.
---

**Terminal** sekmesi, tarayıcıda web sitesinin kendi sistem hesabıyla oturum açılmış bir komut satırı oturumu açar. Oturum yalnızca bu hesabın izinlerine sahiptir ve diğer web sitelerine dokunamaz.

## Gereksinimler

Terminal, web sitesi için SSH/SFTP girişinin etkin olmasını gerektirir, bkz. [SSH/SFTP](/websites/ssh/). Kapalıysa sekme, bunu açabileceğiniz Genel Bakış sayfasına giden bir bağlantı içeren bir bildirim gösterir.

## Oturum durumları

- **Bağlanıyor…** ardından **Bağlandı**.
- **Oturum sona erdi**: `exit` yazdınız veya oturum kapatıldı.
- **Bağlanılamadı**: genellikle panelin anahtarı bozuktur. Genel Bakış'taki SSH/SFTP kartını açın ve **Anahtarı geri yükle**'ye tıklayın.

Terminal ve dosya yöneticisi, sunucunun kendisine, sshd'nin dinlediği bağlantı noktası üzerinden SSH ile bağlanır. Sağlayıcınız tarafından ayarlanan veya [Firewall › Service ports](/firewall/#service-ports) bölümünde değiştirilen 22 dışındaki bir bağlantı noktası otomatik olarak bulunur.

Aynı anda açık olabilecek terminal sayısı sınırlıdır. Panel çok fazla terminal olduğunu bildirirse, eski oturumları kapatın ve tekrar deneyin.

## Kayıtlı komutlar ve geçmiş

Panel hesabı ve web sitesi için tek satırlık bir komut kaydedin. Komutu ekleyin, kontrol edin ve Enter’a basın. Yöneticiler UTC tarih ve saatini, kullanıcıyı ve Bash’e gönderilen komutu en fazla 72 saat görebilir. Çalışan programların ayrı istemlerine girilen bilgiler geçmişe dahil edilmez.
