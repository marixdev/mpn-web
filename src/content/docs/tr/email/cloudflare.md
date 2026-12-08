---
title: Cloudflare ile DNS ekleme
description: Panelin, bir e-posta alan adının DNS kayıtlarını sizin yerinize Cloudflare'e eklemesini sağlayın.
---

E-posta alan adı Cloudflare'in ad sunucularını kullanıyorsa, panel DNS kayıtlarını (MX, SPF, DKIM, DMARC) sizin yerinize ekleyebilir; böylece kayıtları elle kopyalamanız gerekmez. **Cloudflare ile DNS ekle** düğmesi, [E-posta](/tr/email/) sayfasında alan adının yanında ya da web sitesinin E-posta sekmesinde bulunur.

## API belirteci oluşturma

1. Cloudflare'in API belirteci sayfasını açın.
2. **Create Token** seçeneğini seçin ve **Edit zone DNS** şablonunu kullanın.
3. **Zone Resources** bölümünden alan adının bölgesini (zone) seçin. Gerekli izinler: **Zone · DNS · Edit** ve **Zone · Zone · Read**.
4. Belirteci oluşturun, kopyalayın, panelin **API belirteci** alanına yapıştırın ve **Kayıtları ekle** düğmesine tıklayın.

Belirteç yalnızca bu işlem için kullanılır ve sunucuda **saklanmaz**. İşlem bittikten sonra belirteci Cloudflare'de silin.

## Her kayıt için sonuç

- **Eklendi**
- **Zaten var**: olduğu gibi bırakılır.
- **Mevcut kayıttan farklı**: bu konumda başka bir kayıt var ve panel onu ne üzerine yazar ne de siler. Değiştirmek isterseniz Cloudflare'de kontrol edip düzenleyin.
- **Hata**

Posta sunucusu adının A kaydı yoksa ve makinenin genel bir IP adresi varsa, panel ayrıca **Cloudflare proxy'si olmadan** bir A kaydı ekler; çünkü e-posta proxy üzerinden geçmez.

## Sık görülen hatalar

| Mesaj | Ne yapmalı |
|---|---|
| Cloudflare belirteci reddetti | Belirtecin tamamının kopyalandığını kontrol edin |
| Belirteçte izin eksik | Zone · DNS · Edit ve Zone · Zone · Read gerekir |
| Bu alan adı için bölge bulunamadı | Belirteci oluştururken doğru bölgeyi seçin |
| Cloudflare istekleri sınırlıyor | Bir dakika sonra yeniden deneyin |
