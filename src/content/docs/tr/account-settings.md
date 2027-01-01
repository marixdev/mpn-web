---
title: Hesap ayarları
description: Yönetici parolasını değiştirin ve iki aşamalı doğrulamayı (2FA) açın.
---

## 1.5.0 desteği ve sınırları

- Hesap ayarları: yalnız girişte TOTP veya seçilen hassas işlemleri koruma, sonradan değişebilir. Devredilen roller site yeniden oluşturulunca geçerli olmaz. Ham nginx yapılandırması yalnız global yöneticiye açık; DB tarayıcı biletleri kapsamlı ve süreli.

![Hesap ayarları sayfası](../../../assets/screenshots/tr/settings.png)

Üstteki **Hesap** menüsünü açın ve **Ayarlar**'ı seçin. Bu sayfada yönetici hesabının parolası ve iki aşamalı doğrulaması yönetilir.

## Parolayı değiştirme

**Mevcut parola** alanını doldurun, ardından **Yeni parola** alanına parolayı iki kez girin ve **Parolayı değiştir**'e tıklayın. Yeni parola mevcut paroladan farklı olmalı ve uzunluğu sayfada gösterilen en düşük uzunluk ile 256 karakter arasında olmalıdır. Değişiklikten sonra eski parolayla oturum açmış diğer tarayıcıların oturumu kapatılır.

## İki aşamalı doğrulama (2FA)

Parolaya ek olarak, oturum açmak için telefonunuzdaki bir doğrulayıcı uygulamadan (Google Authenticator, Microsoft Authenticator veya Authy gibi) alınan 6 haneli bir kod da gerekir.

### 2FA'yı açma

1. **2FA'yı etkinleştir**'e tıklayın.
2. QR kodunu doğrulayıcı uygulamayla tarayın veya **Elle giriş anahtarı**'nı uygulamaya girin.
3. Ekranda görünen 6 haneli kodu girin ve **Onayla ve etkinleştir**'e tıklayın.

Bir sonraki oturum açışınızda önce parolanızı, ardından altı haneli kodu girin. Çok fazla hatalı denemeden sonra oturum açma işlemine baştan başlamanız gerekir.

### 2FA'yı kapatma

Bunun için hem parola hem de geçerli kod gerekir; böylece oturumunuzu ele geçiren biri 2FA'yı kapatamaz.

### Doğrulayıcıya erişiminiz olmadığında erişimi kurtarma

Sunucuya SSH ile bağlanın ve 2FA'yı kapatmak için Ayarlar sayfasında gösterilen komutu çalıştırın, ardından yalnızca parolayla oturum açın.

## Paneli güncelleme

Güncellemenin kendi sayfası vardır: ana menüde **Güncelle**'ye tıklayın. Sayfada çalışan sürüm gösterilir. **Güncellemeleri denetle**'ye tıklayın; yeni bir sürüm yayımlandığında **Güncelle**'ye tıklayın. Panelin imzayı nasıl doğruladığını ve eski programa nasıl geri döndüğünü öğrenmek için [Kurulum › Güncelleme](/install/#updating) bölümüne bakın.
