---
title: Etkinlik günlüğü
description: Panelde kimin ne yaptığını, hangi IP adresinden ve hangi sonuçla yaptığını görün.
---

![The Activity page](../../../../assets/screenshots/en/activity.png)

**Etkinlik** sayfası panel üzerinden yapılan işlemleri kaydeder: oturum açmalar, oluşturulan veya silinen web siteleri, değiştirilen dosyalar, veritabanları, SSL, yedeklemeler, güvenlik duvarı ve güvenlik değişiklikleri. Her kayıtta zaman, IP adresi, web sitesi ve işlemin başarılı olup olmadığı gösterilir. En yeni kayıtlar en üstte yer alır.

Her web sitesinin ayrıca yalnızca o siteye ait kayıtları gösteren bir **Etkinlik** sekmesi vardır.

## Filtreler

- **Web sitesi**, **Tür** ve **IP adresi** listeyi daraltır.
- **Başlangıç** ve **Bitiş** bir tarih aralığı seçer.
- **CSV olarak dışa aktar**, filtreye uyan en yeni 1000 kayda kadarını indirir.

**Önemli** olarak işaretlenen kayıtlar, bir web sitesini veya veritabanını silmek, parolayı değiştirmek, güvenlik duvarını kapatmak ya da bir hizmeti kaldırmak gibi geri alınması zor değişikliklerdir. [Telegram uyarıları](/tr/notify/) açıksa bunlar Telegram'a da gönderilir.

## Neler kaydedilir

- Kayıtlar **90 gün** boyunca saklanır.
- Parolalar, anahtarlar, sertifikalar, dosya içerikleri ve terminalde yazılanlar **asla** kaydedilmez. Terminal yalnızca bir oturumun açıldığını kaydeder.
- Günlüğü yalnızca panelin root süreci yazar, bu yüzden panel üzerinden kayıtları kimse değiştiremez veya silemez.
- Panelin kendi başına yaptığı işlemlerde, örneğin gece yedeklemesinde, IP adresi olarak **system** görünür.
