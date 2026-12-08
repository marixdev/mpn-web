---
title: İlk çalıştırma kurulumu
description: Panel için ilk yönetici hesabını oluşturun.
---

[Kurulumdan](/tr/install/) sonra, yükleyicinin yazdırdığı **kurulum bağlantısını** açın; biçimi `https://<vps-ip>:2610/setup?t=…` şeklindedir. Bağlantı, tek kullanımlık bir anahtar içerir. Anahtar olmadan açıldığında `/setup` sayfası kilitli olduğunu belirtir; böylece panel adresini bilen biri hesap oluşturamaz.

Bağlantıyı kaybettiyseniz, SSH ile sunucuya giriş yapın ve bağlantıyı yeniden yazdırmak için aşağıdaki komutu çalıştırın. SSH giriş mesajı da hesap oluşturulana kadar bağlantıyı gösterir.

```bash
mpn web setup-link
```

![Yönetici kullanıcı adı ve parolasını oluşturma formunun bulunduğu ilk çalıştırma kurulum sayfası](../../../assets/screenshots/en/setup.png)

## Hesabı oluşturma

Formu doldurun:

- **Kullanıcı adı**: yalnızca küçük harfler, rakamlar ve tire/alt çizgi kullanılabilir; bir harfle başlamalıdır.
- **Parola**: en az 12 karakter. Bir parola cümlesi iyi çalışır, örn. `purple-horse-jumps-the-fence`.
- **Parolayı onayla**: yukarıdaki parolayla eşleşmelidir.

**Hesap oluştur ve oturum aç** düğmesine tıklayın. Panel, hesabı `/var/lib/mpn-web/account.json` dosyasına kaydeder (root yardımcısı olmadan doğrudan panel tarafından yönetilir) ve sizi doğrudan ana sayfaya götürür.

:::caution[Yalnızca tek hesap]
Mini Panel tek bir yönetici hesabını destekler ve kullanıcı bazlı rolleri yoktur. Hesabı [iki adımlı doğrulama](/tr/account-settings/) ile koruyun.
:::

## Hesabı oluşturduktan sonra

- Kurulum anahtarı silinir ve `/setup` artık açılmaz; bundan sonra normal [giriş sayfası](/tr/login/) üzerinden oturum açarsınız.
- [İki adımlı doğrulamayı (2FA)](/tr/account-settings/) hemen etkinleştirmelisiniz; özellikle panel, erişebilecek kişilere yönelik güvenlik duvarı kısıtlaması olmadan genel bir IP üzerinden erişilebilir durumdaysa.
