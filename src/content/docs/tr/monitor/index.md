---
title: İzleme
description: Sunucunun CPU, bellek, disk, ağ ve servislerini izleyin.
---

![İzleme sayfası](../../../../assets/screenshots/en/monitor.png)

**İzleme** sayfası işlemcinin, belleğin, disklerin ve ağın durumunu gösterir. Metrikler her 30 saniyede bir örneklenir. Panel son 24 saat için ayrıntılı örnekleri tutar ve 30 güne kadar geçmişi saklar. Yeni kurulmuş bir panelin grafikleri göstermeden önce iki örnek toplaması için birkaç dakika geçmesi gerekir.

## Zaman aralığı

Grafiklerin aralığını değiştirmek için **1 saat**, **6 saat**, **24 saat**, **7 gün** veya **30 gün** seçeneklerinden birini seçin. Her grafik tablo olarak da görüntülenebilir.

Son 24 saat, özgün 30 saniyelik örnekleme ayrıntısını korur. Daha eski geçmiş, depolama kullanımını azaltmak için 5 dakikalık ortalamalara sıkıştırılır. Bu nedenle eski verilerdeki kısa süreli ani artışlar yumuşatılmış olabilir.

## Metrikler

- **İşlemci**: CPU kullanımı ve çekirdek sayısı.
- **Bellek**: geri kazanılabilir sistem önbelleği hariç kullanılan bellek ve takas alanı (swap).
- **Yük ortalaması**: 1 dakikalık yükün çekirdek sayısıyla karşılaştırması. Çekirdek sayısına eşit bir yük tam doluluk demektir. Etiketler: Normal, Oldukça yüksek, Aşırı yüklü.
- **Çalışma süresi**: son açılıştan bu yana geçen süre.
- **Disk**: bölüm başına kullanım. **Doluyor** ve **Neredeyse dolu** etiketleri erken uyarı verir.
- **Ağ**: fiziksel ağ arayüzlerindeki alma ve gönderme hızı.
- **Servisler**: Çalışıyor, Durdu veya Başarısız. Bunları [Servisler](/tr/services/) sayfasından yönetin.
