---
title: Giriş yapma
description: Panele giriş yapın, iki faktörlü kimlik doğrulama ile giriş dahil.
---

Bir [hesabınız](/tr/setup/) olduğunda `https://<vps-ip>:2610/login` adresini açın.

![Kullanıcı adı ve parola alanlarının bulunduğu giriş sayfası](../../../assets/screenshots/en/login.png)

## Normal giriş

Kullanıcı adınızı ve parolanızı girin, ardından **Giriş yap** düğmesine tıklayın.

Çok fazla başarısız denemeden sonra panel, IP adresinizden gelen giriş denemelerini birkaç düzine saniye boyunca geçici olarak engeller. Bu, parola tahminine karşı yerleşik bir korumadır ve giriş sayfasının kendisi için ayrı bir fail2ban jail'i gerektirmez (fail2ban, SSH için hâlâ [Güvenlik sayfasında](/tr/security/) kullanılır).

## İki faktörlü kimlik doğrulama (2FA) ile giriş

[Hesap ayarlarında](/tr/account-settings/) 2FA'yı etkinleştirdiyseniz, doğru parolayı girdikten sonra panel ek bir adım gösterir ve kimlik doğrulayıcı uygulamanızdaki (Google Authenticator, Authy...) 6 haneli kodu ister.

Bu adımın bir süre sınırı vardır: çok uzun beklerseniz veya yanlış kodu çok fazla kez girerseniz giriş oturumunun süresi dolar ve parolanızı baştan yeniden girmeniz gerekir.

## Parolamı unuttum

Panelin bir posta sunucusu gerektirmemesi nedeniyle Mini Panel'de e-posta ile "parolamı unuttum" akışı yoktur. Hesabınızın kilitlenmesi durumunda parolanızı sıfırlamak için VPS'e root olarak SSH ile bağlanın ve şunu çalıştırın:

```bash
mpn web passwd
```

Bu komut, doğrudan terminalde bir kullanıcı adı ve yeni parola ister ve mevcut hesabın üzerine yazar.
