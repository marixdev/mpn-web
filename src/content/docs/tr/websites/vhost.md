---
title: Özel vHost
description: Bir web sitesinin Nginx yapılandırmasını elle görüntüleyin ve düzenleyin.
---

:::note
Systemd arka plan hizmetleri, ham vHost ve systemd günlük talimatları Debian/Ubuntu ve EL içindir, Alpine için değildir. Alpine'da mevcut site günlüklerini kullanın. Ham vHost'u yalnızca genel yöneticiler düzenleyebilir.
:::

**vHost** sekmesi, web sitesinin tam Nginx yapılandırmasını gösterir ve yeniden yazma kuralları, üstbilgiler (header) veya özel konumlar (location) gerektiğinde bunu yeniden yazmanıza olanak tanır.

## Varsayılan ve özel

Sekmenin üstündeki rozet durumu gösterir:

- **Varsayılan**: Panel tarafından oluşturulan yapılandırma. [Genel Bakış](/websites/overview-tab/) ve [SSL](/websites/ssl/) sekmelerinde yaptığınız değişiklikler bunu otomatik olarak günceller.
- **Özel**: Panelin oluşturduğundan farklı bir içeriği kaydettikten sonra.

## Yapılandırmayı düzenleme

1. **Yapılandırma** alanındaki metni düzenleyin.
2. Kaydet'e tıklayın.

Panel, uygulamadan önce `nginx -t` ile doğrulama yapar. Nginx bir hata bildirirse **çalışan yapılandırma korunur** ve ayrıntılı hata sayfada görüntülenir. Azami boyut, alanın altında gösterilir.

:::caution
Web sitesinde SSL varsa, Let's Encrypt sertifikasının yenilenebilmesi için `location /.well-known/acme-challenge/` bloğunu koruyun.
:::

## Elle yazılmış yapılandırmanın sınırları

Nginx, çalışan (worker) hesaba geçmeden önce günlük dosyalarını root olarak açar; bu nedenle panel elle yazılmış yapılandırmayı daha ayrıntılı denetler (1.2.0 sürümünden itibaren):

- `access_log` ve `error_log` yalnızca `/var/log/mpn/sites/<website>/` içindeki bir dosyaya yazabilir (veya `off`, `stderr`, `syslog:` olabilir).
- Başka dosyaları okuyan veya tüm makineyi etkileyen yönergeler reddedilir: `include` (Nginx'in ve panelin parametre dosyaları hariç), `load_module`, web sitesinin sertifika klasörleri dışındaki `ssl_certificate`, `*_temp_path`, `*_cache_path`, `user`, `pid` ve benzerleri.

Panel, reddettiği satırı belirtir. Mevcut elle yazılmış yapılandırması bu sınırları aşan bir web sitesi, siz o satırı düzeltene kadar bir sonraki uygulamasında hata bildirir.

## Özel yapılandırma etkinken

Bu değişiklikler elle yazılmış bir yapılandırmaya **otomatik olarak uygulanmaz** ve panel, varsayılana dönene kadar bunları reddeder:

- alan adını değiştirme,
- SSL'i etkinleştirme veya kaldırma,
- HTTPS yönlendirmesini değiştirme.

Let's Encrypt yenilemesi çalışmaya devam eder.

## Varsayılana sıfırlama

vHost özel olduğu sürece, sekmenin altında **Varsayılan yapılandırmaya sıfırla** bölümü görünür. Bu bölümdeki düğme, elle yazılmış yapılandırmayı siler ve panelin yeniden oluşturmasını sağlar. Özel metniniz kaybolur; bu nedenle hâlâ ihtiyacınız varsa önce başka bir yere kopyalayın.
