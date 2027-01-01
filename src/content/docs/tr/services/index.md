---
title: Hizmetler
description: Mini Panel'in yönettiği bileşenleri başlatın, durdurun, yeniden yükleyin ve kurun.
---

## 1.5.0 desteği ve sınırları

- En az 256 MiB RAM; 512 MiB önerilir. 256 MiB'de statik site, ters proxy, PHP ve SQLite CLI vardır; veritabanı yönetimi, ağır hizmetler ve arka plan uygulamaları gizlenir. 128 MiB resmen desteklenmez.
- Alpine Linux 3.25 (amd64/arm64) OpenRC ve yerel musl paketlerini kullanır. HTTPS paneli 2610'a sabit; web yayını (80/443) varsayılan olarak açık, SSH/SFTP ayrı. Alpine'da MySQL yok; tam profilde MariaDB, PostgreSQL ve Valkey (Redis protokolü) var.
- Tüm ailelerde Nginx 1.30.9. Debian/Ubuntu, EL ve tam bellek profilindeki (nominal 512 MiB ve üzeri) Alpine amd64/arm64'te PageSpeed; ModSecurity isteğe bağlı. SELinux enforcing bırakılmalı.
- PHP 5.6, 7.0–7.4, 8.0–8.5 ve Node.js 18/20/22/24/26; eski sürümler yalnız uyumluluk için. Site Genel Bakış → PHP uzantıları: site bazında aç/kapat; uyumlu ionCube hazırlanır ve etkinleştirilene kadar kapalıdır. Yerleşik veya kullanılamayan modüller değiştirilemez.
- SQLite isteğe bağlı, daemon yok. Hizmetler'den kurun; tam profilde Site → Veritabanları, web kökü dışındaki özel dosyaları oluşturur, siler ve yönetir. Satır/tablo düzenleme, JSON, CSV ve SQL literal INSERT içe/dışa aktarma (100 satır / 64 KiB, sayfalı dışa aktarma). Serbest SQL veya tam dump yok; tam kurtarma için imzalı yedek kullanın.

![Hizmetler sayfası](../../../../assets/screenshots/tr/services.png)

**Hizmetler** sayfası, Mini Panel'in sunucuda yönettiği bileşenleri listeler. Kurulu bileşenler doğrudan buradan başlatılabilir, durdurulabilir veya yeniden yüklenebilir. Kurulu olmayan bileşenler tek bir düğmeyle kurulabilir.

## Hizmet grupları

- **Arka plan hizmetleri**: web sunucusu, güvenlik ve e-posta sunucusu programları. E-posta paketi ve fail2ban kendi sayfalarından kurulur.
- **Veritabanı sunucuları**: MariaDB veya MySQL (bunlardan biri), yanlarında isteğe bağlı olarak PostgreSQL. Kurulumdan önce sürümü seçin.
- **PHP sürümleri**: bir web sitesinin ihtiyacı olduğunda daha fazlasını kurun. Bir sürüm yalnızca bir web sitesi onu kullandığında çalışır, bu yüzden yeni kurulan bir sürüm durdurulmuş görünür.
- **Node.js sürümleri**: `/opt/node` dizinine kurulur. Bir Node web sitesi sürümünü oluşturulurken veya ayarlarında seçer.
- **Araçlar**: phpMyAdmin, her web sitesinin [Veritabanları](/websites/databases/) sekmesindeki düğmeden açılır. 1.2.0 sürümünden itibaren MariaDB veya MySQL kurulumu phpMyAdmin'i de kurar.

## Durumlar ve eylemler

Durumlar: **Kurulu değil**, **Kurulu**, **Çalışıyor**, **Durduruldu**, **Başarısız**.

- **Yeniden yükle**: mevcut bağlantıları kesmeden yapılandırmayı yeniden okur.
- **Yeniden başlat**: durdurur, ardından tekrar başlatır.
- **Durdur**: hizmeti kullanan web siteleri, hizmet yeniden başlatılana kadar düzgün çalışmaz. Panel onay ister.
- **Kur**: birkaç dakika sürebilir, bu yüzden sayfayı kapatmayın.
- **Kaldır**: aşağıya bakın.

Panel, SSH ve güvenlik duvarı bu listede yer almaz, çünkü bunları durdurmak erişiminizi keserdi.

## PostgreSQL ve önbellekleme (1.2.7)

MariaDB veya MySQL'in yanında PGDG depolarından PostgreSQL 17 veya 18 kurun. Adminer PostgreSQL ile birlikte kurulur; phpMyAdmin ise MariaDB/MySQL ile birlikte kurulur. İkisini de web sitesinin [Veritabanları](/websites/databases/) sekmesinden açın.

Redis veya Memcached'i burada kurun, ardından her web sitesinin [Genel Bakış](/websites/overview-tab/) sekmesinde o site için ayrı bir örnek etkinleştirin. Paketlerin kendisi her web sitesi için önbelleklemeyi etkinleştirmez.

### MySQL 8 ile eski PHP

PHP 7.3 veya daha eski bir sürümü kurmak, MySQL'in eski parola eklentisini `99-mpn_legacy.cnf` dosyasında etkinleştirir ve MySQL'i yeniden başlatır. Başlatma başarısız olursa panel bu dosyayı kaldırır ve MySQL'i yeniden başlatır. Mevcut veritabanı kullanıcıları, parolaları Veritabanları sekmesinden veya `mpn db passwd` ile sıfırlanana kadar daha güçlü kimlik doğrulamalarını korur; bu sıfırlama onları eski eklentiye geçirir. Bu uyumluluk yolunu yalnızca buna ihtiyaç duyan uygulamalar için kullanın.

## Hizmetleri kaldırma

PHP ve Node.js sürümleri, fail2ban, Redis, Memcached ve PostgreSQL, kullanılmadıklarında bu sayfadan kaldırılabilir. Onaylamak için adı yazın. İlgili bileşeni kaldırmadan önce web sitelerini kullanımdaki çalışma zamanından taşıyın, önbellek örneklerini devre dışı bırakın veya PostgreSQL veritabanlarını kaldırın.

phpMyAdmin ve Adminer için ayrı bir Kaldır düğmesi yoktur; bunlar kendi veritabanı sunucularına aittir. MariaDB, MySQL ve e-posta hizmetleri buradan kaldırılamaz. Panelin tamamını kaldırmak ayrı bir işlemdir: bkz. [Kaldırma](/install/#uninstalling). Kaldırma işlemleri [etkinlik günlüğüne](/activity/) kaydedilir.
