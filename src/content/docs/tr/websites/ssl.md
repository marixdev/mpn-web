---
title: SSL
description: Let's Encrypt sertifikası alın, kendi sertifikanızı yükleyin, CSR oluşturun ve HTTPS yönlendirmesini etkinleştirin.
---

Bir web sitesinin **SSL** sekmesi sertifika durumunu gösterir ve sertifikayı vermenize, değiştirmenize veya kaldırmanıza olanak tanır.

## Mevcut durum

Web sitesinde zaten HTTPS varsa, sekmenin üst kısmında şunlar gösterilir:

- **Kaynak**: Let's Encrypt veya özel bir sertifika.
- **Veren** ve **Adlar** (sertifikanın kapsadığı alan adları).
- **Son kullanma tarihi** ve kalan gün sayısı. 30 günden azsa "Yakında sona eriyor" rozeti görünür.
- Sertifika birincil alan adını **kapsamıyorsa** veya sertifika zinciri **tarayıcılar tarafından güvenilir değilse** bir uyarı.

Let's Encrypt sertifikaları otomatik olarak yenilenir. Özel sertifikalar yenilenmez, bu nedenle eskisinin süresi dolmadan yenisini yapıştırın.

## Let's Encrypt sertifikası alın

1. Alan adının **A** kaydını sunucunun IP adresine yönlendirin (sekme kullanılacak alan adını ve IP'yi gösterir).
2. **Let's Encrypt Al**'a tıklayın.

Panel önce DNS'i kontrol eder. Kayıt yanlışsa, reddedilecek bir istek göndermek yerine sorunu bildirir (bu, Let's Encrypt'in yeniden deneme sınırlarına takılmanızı önler).

## Kendi sertifikanızı yapıştırın

Sertifikayı başka bir yerden satın aldıysanız bunu kullanın. Üç alanı doldurun:

- **Sertifika**: `-----BEGIN CERTIFICATE-----` ile başlar.
- **Özel anahtar**: `-----BEGIN PRIVATE KEY-----` ile başlar. Sertifika panelin oluşturduğu bir CSR ile imzalandıysa boş bırakın.
- **Ara sertifika zinciri** (isteğe bağlı).

Anahtar eşleşmezse veya zincir güvenilir değilse panel sertifikayı reddeder. Cloudflare origin sertifikası veya özel bir CA için **Zincir tarayıcılar tarafından güvenilir olmasa bile yükle** seçeneğini işaretleyin.

## Sertifika satın almak için CSR oluşturun

**Henüz sertifikanız yok mu? Satın almak için bir istek (CSR) oluşturun** bölümünü açın, algoritmayı (ECDSA veya RSA) seçin ve oluşturun. Panel özel anahtarı oluşturur ve sunucuda tutar, dolayısıyla anahtar sunucudan asla çıkmaz. CSR'yi sertifika satıcısına verin. Sertifikayı aldığınızda, **Sertifika** alanına yapıştırın ve **Özel anahtar** alanını boş bırakın.

## HTTP'yi HTTPS'ye yönlendirin

Bir sertifika yüklendikten sonra **Yönlendirme** bölümü `http://` ziyaretçilerini `https://` adresine yönlendirebilir. Önerilir. Kapalıyken web sitesi yine de `http://` üzerinden açılır.

## SSL'i kaldırma

**SSL'i kaldır**, web sitesini HTTP'ye döndürür ve sertifikayı ile özel anahtarı sunucudan siler. Yapıştırılmış bir özel sertifikayı yeniden kullanmak isterseniz tekrar yapıştırmanız gerekir.

:::note
Web sitesi [özel vHost](/tr/websites/vhost/) kullanıyorsa, vHost'u varsayılana sıfırlayana kadar panel SSL'i etkinleştirmeyi veya kaldırmayı reddeder.
:::
