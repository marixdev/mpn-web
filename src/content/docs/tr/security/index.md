---
title: Güvenlik
description: Panelin kendi SSL sertifikası, OWASP kurallarıyla ModSecurity web uygulaması güvenlik duvarı, fail2ban ve Cloudflare arkasındaki ziyaretçi adresleri.
---

![Güvenlik sayfası](../../../../assets/screenshots/tr/security.png)

**Güvenlik** sayfası şunları kapsar: panelin kendi SSL sertifikası, web sitelerine yönelik saldırıların engellenmesi (OWASP kurallarıyla ModSecurity), parola tahmin eden adreslerin otomatik olarak yasaklanması (fail2ban) ve isteğe bağlı YARA kötü amaçlı yazılım taraması.

## Panel SSL sertifikası

İlk kart, panelin hangi sertifikayı kullandığını gösterir. Yeni bir kurulum **kendinden imzalı** sertifika kullanır. Bu nedenle panele IP adresiyle girdiğinizde tarayıcılar bağlantının güvenli olmadığı uyarısını verir. Uyarıyı kaldırmak için bir alan adı için sertifika alın.

Panel (2610 numaralı bağlantı noktası) ve phpMyAdmin (2611 numaralı bağlantı noktası) aynı sertifikayı paylaşır. Sertifikayı bir kez almak her iki bağlantı noktasındaki uyarıyı da kaldırır.

| Kaynak | Anlamı |
|---|---|
| **Kendinden imzalı** | Varsayılandır. Tarayıcılar uyarı verir; yalnızca bir alan adınız olana kadar kullanın |
| **Let's Encrypt** | Ücretsizdir, süresi dolmadan 30 gün önce otomatik olarak yenilenir (web sitesi sertifikalarıyla aynı zamanlayıcıyla) |
| **Özel sertifika** | Satın aldığınız veya başka bir yerden edindiğiniz sertifika. Otomatik olarak yenilenmez |

Bir sertifika kurulduktan sonra kart; alan adını, kaynağı ve erişim adreslerini gösterir. Sertifika kullanılan alan adını **kapsamıyorsa** bir uyarı görünür.

### Let's Encrypt ile sertifika alma

1. Panel için ayrı bir alan adı seçin, örneğin `panel.example.com`. Bir web sitesinin adını kullanmayın, panel bunu reddeder.
2. Alan adının **A** kaydını sunucunun IP adresine yönlendirin. Kullanılacak IP adresini kart gösterir.
3. 80 numaralı bağlantı noktasını İnternet'e açın; VPS sağlayıcınızın güvenlik duvarında da açın.
4. Alan adını girin ve **Sertifika al**'a tıklayın.

Panel önce DNS'i denetler. Alan adı henüz sunucuya yönlendirilmemişse, reddedilecek bir istek göndermek yerine sorunu bildirir. Doğrulama için panel, yalnızca panelin alan adı için 80 numaralı bağlantı noktasında bir Nginx sunucu bloğu açar. Bu blok Let's Encrypt doğrulama isteğini yanıtlar ve diğer istekleri panelin bağlantı noktasına yönlendirir. Bu panel iş akışı yalnızca alan adları için sertifika verir.

### Özel sertifika yapıştırma

Alan adını girin, ardından **Sertifika**, **Özel anahtar** ve isteğe bağlı **Ara zincir** alanlarını doldurun; [bir web sitesinin SSL sekmesindeki](/websites/ssl/) alanlarla aynıdır. Sertifika yukarıdaki alan adını kapsamalıdır. Cloudflare kaynak sertifikası veya özel bir CA için, tarayıcılar zincire güvenmese de kurulum yapmaya izin veren seçeneği işaretleyin.

:::caution
Özel sertifika otomatik olarak yenilenmez. Süresi dolmadan önce yenisini yapıştırın.
:::

### Erişim adresleri

Bir sertifika alan adıyla eşleştiğinde kart, çalışan adresleri listeler:

- Panel: `https://domain:2610`, phpMyAdmin: `https://domain:2611`.
- Ada uyan bir Let's Encrypt veya özel sertifikayla Nginx, alan adını 443 numaralı bağlantı noktasında da sunar: panel `https://domain` adresinde, phpMyAdmin `https://domain/pma/` adresinde. Panele IP ile erişim yine yukarıdaki iki bağlantı noktasını kullanır.

:::note
Oturum, oluşturulduğu adrese bağlıdır. Sertifikayı değiştirdikten sonra paneli yeni alan adıyla açın ve yeniden oturum açın.
:::

### Kendinden imzalıya dönme

**Kendinden imzalı sertifikaya dön** bölümünü açın ve **Kendinden imzalı sertifikayı kullan**'a tıklayın. Panel o alan adında yanıt vermeyi bırakır ve yalnızca IP adresiyle, kendinden imzalı sertifikayla erişilebilir olur.

## Web uygulaması güvenlik duvarı

Bir web sitesine gönderilen her isteği denetleyerek SQL enjeksiyonu, XSS, yetkisiz dosya okuma, uzaktan komut çalıştırma ve tarayıcıları engeller. Her web sitesi için geçerlidir. Panel ve phpMyAdmin muaftır.

| Mod | Anlamı |
|---|---|
| **Kapalı** | Denetim yok, paket kurulmaz |
| **Yalnızca algıla** | Kuralların engelleyeceği istekleri kaydeder, ancak geçmelerine izin verir |
| **Engelle** | Kuralları ihlal eden istekleri engeller ve 403 döndürür |

:::tip
**Engelle** moduna geçmeden önce birkaç gün **Yalnızca algıla** modunu çalıştırın; böylece herhangi bir eklentinin veya özel kodun yanlışlıkla engellenip engellenmediğini görebilirsiniz.
:::

Panel ilk seferde `libnginx-mod-http-modsecurity` ve `modsecurity-crs` paketlerini kurar. Kural kümesi yaklaşık 30 ila 60 MB RAM kullanır. Yakalanan istekler `/var/log/mpn/modsec_audit.log` dosyasına yazılır (7 gün saklanır). Gerçekten engellenen istekler ayrıca `/var/log/mpn/sites/<website>/error.log` dosyasına yazılır.

Alpine 3.25 (AMD64/ARM64) üzerinde ModSecurity ve OWASP CRS tam bellek profilinde (nominal 512 MiB ve üzeri) kullanılabilir. Güvenlik sayfasında algılama veya engellemeyi seçmek doğrulanmış yerel Nginx 1.30.9 modülünü otomatik kurar. Kapalı modülü kaldırır; 256 MiB'de gizlidir. Alpine denetim günlüğü: `/var/log/mpn-modsec/audit.log`.

## Cloudflare arkasındaki ziyaretçi adresleri

Web siteleri Cloudflare üzerinden proxy'lendiğinde Nginx yalnızca Cloudflare'in adreslerini görür. Günlüklerin, fail2ban'ın ve güvenlik duvarının ziyaretçinin gerçek adresini görmesi için **Cloudflare arkasındaki ziyaretçi adresleri** kartını açın. Terminalden: `mpn security cloudflare -on -apply`.

Nginx, adresi `CF-Connecting-IP` üstbilgisinden yalnızca Cloudflare'in yayımlanmış ağlarından gelen bağlantılarda alır; başkaları tarafından gönderilen üstbilgi yok sayılır. Varsayılan olarak kapalıdır.

## fail2ban

Hatalı SSH veya panel oturum açma denemelerinden ve OWASP kurallarınca engellenen çok sayıda istekten sonra bir IP adresini yasaklar. Yasak 1 saat sürer.

- **Hiç engellenmeyen adresler**: her satıra bir IP veya ağ. Özelliği açtığınızda mevcut IP adresiniz her zaman eklenir.
- **Jail'ler**: SSH, Panel oturum açma, OWASP kurallarınca engellenenler. Tablo başarısız denemeleri, şu anda yasaklı adresleri ve toplam yasaklı adresleri gösterir.
- **Yasağı kaldır**: bir adresin yasağını hemen kaldırır.

## YARA ile kötü amaçlı yazılım taraması

1.2.7 sürümünden itibaren **Güvenlik → Kötü amaçlı yazılım taraması**, web sitelerindeki PHP ve JavaScript dosyalarını webshell, arka kapı ve Node.js madencileriyle ilişkili desenler için tarayabilir. YARA'yı kurmak ve gece taramalarını etkinleştirmek için açın; **Şimdi tara** anında bir kontrol çalıştırır. Sayfa bulguları web sitesi bazında gösterir ve bir bulgu incelendikten sonra yok sayılabilir.

Gece görevi düşük CPU ve disk önceliğiyle çalışır ve bir CPU çekirdeğinin %25'iyle sınırlıdır. Normalde yalnızca yeni veya değişmiş dosyaları okur, `node_modules` ve `vendor` dizinlerini atlar, 2 MB'tan büyük dosyaları da atlar. Bu istisnalar, her dosyanın incelenmediği anlamına gelir. Bir bulgunun araştırılması gerekir; temiz bir sonuç, bir web sitesinin kötü amaçlı yazılımdan arınmış olduğunu kanıtlamaz. Tarayıcı yalnızca rapor verir: web sitesi dosyalarını karantinaya almaz, silmez veya değiştirmez.

SSH komutları (root olarak çalıştırın):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

İncelenmiş bir bulguyu yok saymak için `mpn scan ignore -site example-com -file path/to/file.php -apply` komutunu kullanın. Yol, o web sitesinin belge köküne göredir.
