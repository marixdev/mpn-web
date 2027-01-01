---
title: Günlükler
description: Bir web sitesinin erişim, hata ve uygulama günlüklerini görüntüleyin ve arayın.
---

:::note
Systemd arka plan hizmetleri, ham vHost ve systemd günlük talimatları Debian/Ubuntu ve EL içindir, Alpine için değildir. Alpine'da mevcut site günlüklerini kullanın. Ham vHost'u yalnızca genel yöneticiler düzenleyebilir.
:::

**Günlükler** sekmesi, web sitesinin günlüklerinin son satırlarını gösterir; en yeni satır en altta yer alır. Sekme salt okunurdur: burada hiçbir şey düzenlenemez veya silinemez.

## Günlük türleri

Sağ üstten birini seçin:

- **Erişim**: web sitesine gönderilen her istek.
- **Hata**: Nginx hataları.
- **Uygulama**: yalnızca Node.js ve Python web siteleri için, web sitesinin systemd servisinden okunur.

## Arama ve satır sayısı

- **Ara**, girdiğiniz metni içeren satırları filtreler (en fazla 100 karakter).
- **Satır**, son satırlardan kaç tanesinin gösterileceğini belirler.
- Uygulamak için **Göster**'e tıklayın.

Günlük kutusunun üstünde dosya yolunu, boyutunu, eşleşen satır sayısını ve sonuç çok uzunsa bir **Kısaltıldı** rozetini görürsünüz. Dosya henüz mevcut değilse panel, aradığı yolu gösterir.

## Günlük rotasyonu

Eski günlükler günlük olarak döndürülür ve 14 kopya saklanır.

:::tip
Bir web sitesi 500 veya 502 hatası döndürdüğünde, nedeni bulmak için önce **Hata** günlüğünü, ardından **Uygulama** günlüğünü (Node.js ve Python için) açın.
:::
