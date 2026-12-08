---
title: Kullanıcılar
description: Başka kişiler için panel hesapları oluşturun ve her birinin hangi web sitelerini görüntüleyebileceğini, yönetebileceğini veya tam olarak denetleyebileceğini seçin.
---

![Kullanıcılar sayfası](../../../../assets/screenshots/en/users.png)

**Kullanıcılar** sayfası, diğer kişilerin panele giriş yapmak için kullandığı hesapları oluşturur. Bir kullanıcı yalnızca kendisine verilen web sitelerini görür ve her web sitesinde yalnızca rolünün izin verdiği işlemleri yapar. [İlk çalıştırma kurulumunda](/tr/setup/) oluşturduğunuz yönetici hesabı bu listede yer almaz ve her zaman tam erişime sahiptir.

## Roller

Bir kullanıcıya verilen her web sitesinin üç rolden biri vardır. Her rol, kendisinden önceki rolün yapabildiği her şeyi içerir.

| Rol | Kullanıcının o web sitesinde yapabilecekleri |
|---|---|
| **Görüntüleme** | Web sitesinin sayfalarını, dosyalarını, yedeklerini, günlüklerini ve etkinliğini görür. Hiçbir şeyi değiştirmez. |
| **Yönetme** | Ayrıca dosyaları, veritabanlarını, cron işlerini, [arka plan hizmetlerini](/tr/websites/background/), WordPress'i ve e-postayı değiştirir. |
| **Tam** | Ayrıca SSL'yi, vHost'u ve SSH'yi değiştirir, terminali açar ve yedekleri geri yükler. |

Güvenlik Duvarı, Hizmetler, Güvenlik, Kullanıcılar ve Güncelleme gibi sunucu genelindeki sayfalar yöneticide kalır.

## Kullanıcı ekleme

1. **Kullanıcı ekle** bölümünü açın.
2. Bir **Kullanıcı adı** girin: küçük harfler, rakamlar, `-` ve `_`; bir harfle başlamalıdır.
3. **Parola**'yı iki kez girin. En az 12 karakter olmalıdır.
4. **Kullanıcı ekle**'ye tıklayın.

Sağ üstteki rozet, mevcut kullanıcı sayısını ve izin verilen en yüksek sayıyı gösterir.

## Kullanıcıyı değiştirme

Kullanıcının satırındaki **Ayarlar**'a tıklayın.

- **Web siteleri ve roller**: Her web sitesi için **Erişim yok**, **Görüntüleme**, **Yönetme** veya **Tam** seçeneğini belirleyin, ardından **Web sitelerini kaydet**'e tıklayın.
- **Oturum açma**: **Yeni parola belirle**, kullanıcıya yeni bir parola verir.
- **Erişim**: **Devre dışı bırak**, hesabı kaldırmadan kullanıcının oturum açmasını engeller. **Veritabanı tarayıcısına izin ver**, kullanıcının web siteleri için veritabanı tarayıcısını açmasına olanak tanır. Bunu kapatmak, kullanıcının panel oturumlarını sonlandırır. Zaten açık olan bir veritabanı tarayıcısı penceresi, geçici veritabanı girişinin süresi dolana kadar, yani açıldıktan 30 dakika sonrasına kadar çalışmaya devam eder.
- **Kullanıcıyı kaldır**: Onaylamak için kullanıcı adını yazın, ardından **Kullanıcıyı kaldır**'a tıklayın.

Her kullanıcının yaptıkları, [etkinlik günlüğünde](/tr/activity/) kendi adı altında kaydedilir.
