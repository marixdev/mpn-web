---
title: Arka plan hizmetleri
description: Bir web sitesinin kuyruk işçisi veya zamanlayıcı gibi uzun süre çalışan programını, systemd altında web sitesinin kendi hesabıyla çalışır durumda tutun.
---

:::note
Systemd arka plan hizmetleri, ham vHost ve systemd günlük talimatları Debian/Ubuntu ve EL içindir, Alpine için değildir. Alpine'da mevcut site günlüklerini kullanın. Ham vHost'u yalnızca genel yöneticiler düzenleyebilir.
:::

![Arka Plan sekmesi](../../../../assets/screenshots/tr/site-background.png)

**Arka Plan** sekmesi, systemd'nin web sitesi için sürekli çalışır durumda tuttuğu programları ekler; örneğin bir kuyruk işçisi (`php artisan queue:work`), bir zamanlayıcı veya küçük bir Node.js sunucusu. Belirli bir zamanlamada çalışıp duran işler için [Cron](/websites/cron/) kullanın.

Program, web sitesinin kendi hesabıyla çalışır, asla root olarak çalışmaz. Durursa systemd onu yeniden başlatır.

## Hizmet ekleme

1. Hizmet için bir **Ad** girin.
2. **Bellek sınırını** ayarlayın: bu sunucunun varsayılanı için `0` (bkz. [Bellek payı](#memory-share)) veya 32 ile 4096 MB arası bir değer.
3. **Bağımsız değişkenleri** girin. İlk bağımsız değişken, web sitesinin klasörüne göre betiktir. Panel çalışma zamanını başa ekler: PHP, Node.js veya web sitesinin python'u. Örneğin bir Laravel sitesinde `artisan queue:work --tries=3`, `php artisan queue:work --tries=3` olarak çalışır.
4. Hemen başlatmak için **Şimdi başlat ve çalışır durumda tut** seçeneğini işaretli bırakın.
5. **Ekle**'ye tıklayın.

Boşluk içeren bir bağımsız değişkeni tırnak içine alın. `` ; | & $ ` ( ) { } < > `` gibi kabuk karakterlerine izin verilmez, çünkü bağımsız değişkenler kabuk olmadan doğrudan programa iletilir.

Web sitesinde **Yönet** veya **Tam** rolüne sahip kullanıcılar arka plan hizmetlerini ekleyebilir ve değiştirebilir. Bkz. [Kullanıcılar](/users/).

## Bellek payı

Tüm web sitelerinin tüm arka plan hizmetleri tek bir systemd dilimini paylaşır: `mpn-bg.slice`. Varsayılan olarak toplam bellek sınırı, sunucunun RAM'inin %40'ıdır. Bu, sunucu genelinde tek bir sınırdır; web sitesi başına veya hizmet başına %40 değildir.

**MariaDB/MySQL, PHP-FPM, nginx, panel ve ana Node.js/Python web süreçleri bu dilimin dışında çalışır.** %40 bir üst sınırdır, önceden ayrılmış bellek değildir. Kalan %60, diğer hizmetler için ayrılmış veya garanti edilmiş değildir. Birleşik iş yükü sahip olduğundan fazlasına ihtiyaç duyarsa 1 GB'lık bir sunucunun belleği yine de tükenebilir.

**Bellek sınırı** `0` olarak ayarlanan bir hizmet sunucu varsayılanını kullanır: paylaşılan sınırın dörtte biri, en az 32 MB. Sekme bunu "(varsayılan)" olarak gösterir. Hizmet başına açıkça belirtilen bir sınır, toplam sınırı geçersiz kılmaz. Toplam katı sınıra ulaşılmadan önce `MemoryHigh` bellek baskısı uygular; katı sınırda bellek geri kazanılamazsa çekirdek dilimdeki süreçleri sonlandırabilir. systemd bunları hizmetin yeniden başlatma politikasına göre yeniden başlatabilir.

Veritabanı arabelleği ve bağlantı ayarları, PHP-FPM'in isteğe bağlı işçileri ve en yüksek alt süreç sayısı ayrı olarak yapılandırılır. Bu ayarlar, veritabanı ve PHP'nin kullandığı toplam bellek için katı bir sınır değildir. Telegram uyarıları sorunları bildirir; bellek sınırı uygulamaz ve bellek yetersizliği olayını önlemez.

### Sınırı inceleme ve değiştirme

SSH üzerinden, root olarak, geçerli payı gösterin:

```sh
mpn bg limit
```

Örneğin toplam sınırı sunucunun RAM'inin %20'sine düşürmek için:

```sh
mpn bg limit -percent 20 -apply
```

Kabul edilen aralık %10–90'dır. Bu örnek, her 1 GB'lık sunucu için doğrulanmış bir öneri değildir. Sınırı; işletim sisteminin, web sitelerinin, veritabanının ve diğer hizmetlerin temsili bir iş yükü altında ihtiyaç duyduğu belleğe göre seçin; daha düşük bir sınır, daha fazla belleğe ihtiyaç duyan bir işçiyi durdurabilir.

### Mevcut hizmetleri güncelleme

1.2.6 sürümüne güncelledikten sonra, eski bir sürüm tarafından yazılmış hizmetleri dilime katılmaları ve geçerli sınırları almaları için yeniden oluşturun:

```sh
mpn bg sync -all -apply
```

`-apply` olmadan komut yalnızca planı yazdırır ve hiçbir şeyi değiştirmez. Açık bir bellek sınırı olan hizmetler bu ayarı korur ve ayrıca paylaşılan sınıra da tabidir.

1.2.7 sürümünden itibaren, web sitesi başına Redis ve Memcached örnekleri de bu havuza aittir. Bellekleri aynı toplam üst sınıra sayılır; PostgreSQL ise MariaDB/MySQL ve PHP-FPM gibi bunun dışındadır.
