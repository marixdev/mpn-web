---
title: Telegram uyarıları
description: Bir sunucuda veya web sitesinde sorun olduğunda Telegram mesajı alın; tek makine için de çok makine için de.
---

![The Telegram page](../../../../assets/screenshots/en/notify.png)

Mini Panel, bir şeyler ters gittiğinde Telegram mesajı gönderebilir: bir servis durur, bir web sitesi yanıt vermez, disk dolar veya biri yeni bir adresten oturum açar. Panellerden biri **merkez**dir (hub). Bot merkezde bulunur, diğer sunucularınızın (**ajanlar**) raporlarını toplar ve hepsinin mesajlarını tek bir sohbete gönderir.

Uyarılar kendi servisi olan `mpn-notify` içinde çalışır, bu yüzden panel yeniden başlarken veya güncellenirken de çalışmaya devam eder.

## Merkezi kurun

1. Telegram'da [@BotFather](https://t.me/BotFather)'a `/newbot` gönderin ve adımlarını izleyin. Size bir token verir.
2. Panel menüsünde **Telegram**'ı açın. **Bu makine merkezdir** bölümünde token'ı yapıştırın, makineye bir ad verin ve mesajların dilini seçin.
3. Botunuza `/start` gönderin. Bir grup için botu gruba ekleyin ve orada `/start` gönderin.
4. Sayfayı yenileyin, sohbeti seçin ve **Uyarıları bu sohbete gönder**'e tıklayın. Bir test mesajı gelir.

Tek sunucunuz varsa ihtiyacınız olan tek şey budur.

## Daha fazla sunucu ekleyin

1. Merkezde, **Makine ekle** bölümünde yeni sunucu için bir ad ve diğer sunucunun merkezin paneline eriştiği adresi yazın (örneğin `https://203.0.113.10:2610`). **Eşleştirme kodu oluştur**'a tıklayın.
2. Kodu kopyalayın. Yalnızca bir kez gösterilir, bir kez çalışır ve 1 saat sonra sona erer.
3. Diğer sunucuda **Telegram**'ı açın, kodu **Bu makine bir merkeze rapor verir** altına yapıştırın ve **Bağlan**'a tıklayın.

Ajan her dakika rapor verir. Kod, merkezin sertifikasının parmak izini içerir; bu nedenle kendinden imzalı bir sertifika çalışır ve başka hiçbir sunucu merkezmiş gibi davranamaz. Diğer sunucu, merkezin panel portuna HTTPS üzerinden erişebilmelidir.

Merkezin sayfası her makineyi CPU, bellek, disk, sürüm ve son rapor bilgisiyle listeler. **Makineyi kaldır** anahtarını iptal eder.

## Neler raporlanır

| Tür | Ne zaman |
| --- | --- |
| Kaynaklar | CPU veya belleğin art arda birkaç dakika sınırın üzerinde olması (varsayılan 5 dakika boyunca %90), diskin sınırın üzerinde olması (varsayılan %90) |
| Servisler | nginx, PHP-FPM, veritabanı, posta veya fail2ban durur |
| Web siteleri | bir web sitesi nginx üzerinden yanıt vermez, her 2 dakikada bir kontrol edilir |
| Güvenlik | yeni bir IP adresinden oturum açma, çok sayıda başarısız oturum açma, fail2ban bir adresi yasaklar |
| İşlemler | bir yedekleme başarısız olur veya başarılı olur, bir sertifikanın süresi yakında dolacaktır veya yenilenemez, yeni bir Mini Panel sürümü |
| Önemli değişiklikler | [etkinlik günlüğünde](/tr/activity/) Önemli olarak işaretlenen kayıtlar |

Bir sorun, gönderilmeden önce art arda iki kontrolde görülmelidir; bu yüzden kısa süreli bir aksama raporlanmaz. Sorun başladığında bir mesaj, sürdüğü sürece her 30 dakikada bir hatırlatma ve sona erdiğinde bir mesaj alırsınız.

Sınırlar ve türler merkezde **Neler raporlanır** altında bir kez ayarlanır. Her makinenin kendi kuralları olabilir: yanındaki **Düzenle**'ye tıklayın.

## Bir makine sustuğunda

- **3 dakika** boyunca rapor vermeyen bir ajan kayıp olarak bildirilir ve geri döndüğünde yeniden bildirilir.
- Merkezin kendisi çöktüğünde, her ajan bunu 3 dakika sonra fark eder ve uyarılarını merkezin paylaştığı botla doğrudan Telegram'a gönderir. Merkez yeniden yanıt verdiğinde ajan bunu bir kez bildirir.

## Bot komutları

Seçilen sohbette bota `/status` gönderin; her makinenin özetini alırsınız. Bot yalnızca o sohbete yanıt verir.

## Uyarıları kapatma

**Uyarıları kapat** altında `off` yazın ve onaylayın. Merkezde bot göndermeyi durdurur ve ajanların raporları başarısız olur; ajan listesi korunur. Bir ajanda ise raporlama durur; ajanı merkezde kaldırın.

Token yalnızca root tarafından okunabilen `/etc/mpn/notify.json` dosyasında saklanır. Ajanlar, merkez çöktüğünde doğrudan göndermek için bir kopya tutar.
