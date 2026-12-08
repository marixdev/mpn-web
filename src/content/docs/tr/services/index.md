---
title: Hizmetler
description: Mini Panel'in yönettiği bileşenleri başlatın, durdurun, yeniden yükleyin ve kurun.
---

![Hizmetler sayfası](../../../../assets/screenshots/en/services.png)

**Hizmetler** sayfası, Mini Panel'in sunucuda yönettiği bileşenleri listeler. Kurulu bileşenler doğrudan buradan başlatılabilir, durdurulabilir veya yeniden yüklenebilir. Kurulu olmayan bileşenler tek bir düğmeyle kurulabilir.

## Hizmet grupları

- **Arka plan hizmetleri**: web sunucusu, güvenlik ve e-posta sunucusu programları. E-posta paketi ve fail2ban kendi sayfalarından kurulur.
- **Veritabanı sunucuları**: MariaDB veya MySQL (bunlardan biri), yanlarında isteğe bağlı olarak PostgreSQL. Kurulumdan önce sürümü seçin.
- **PHP sürümleri**: bir web sitesinin ihtiyacı olduğunda daha fazlasını kurun. Bir sürüm yalnızca bir web sitesi onu kullandığında çalışır, bu yüzden yeni kurulan bir sürüm durdurulmuş görünür.
- **Node.js sürümleri**: `/opt/node` dizinine kurulur. Bir Node web sitesi sürümünü oluşturulurken veya ayarlarında seçer.
- **Araçlar**: phpMyAdmin, her web sitesinin [Veritabanları](/tr/websites/databases/) sekmesindeki düğmeden açılır. 1.2.0 sürümünden itibaren MariaDB veya MySQL kurulumu phpMyAdmin'i de kurar.

## Durumlar ve eylemler

Durumlar: **Kurulu değil**, **Kurulu**, **Çalışıyor**, **Durduruldu**, **Başarısız**.

- **Yeniden yükle**: mevcut bağlantıları kesmeden yapılandırmayı yeniden okur.
- **Yeniden başlat**: durdurur, ardından tekrar başlatır.
- **Durdur**: hizmeti kullanan web siteleri, hizmet yeniden başlatılana kadar düzgün çalışmaz. Panel onay ister.
- **Kur**: birkaç dakika sürebilir, bu yüzden sayfayı kapatmayın.
- **Kaldır**: aşağıya bakın.

Panel, SSH ve güvenlik duvarı bu listede yer almaz, çünkü bunları durdurmak erişiminizi keserdi.

## PostgreSQL ve önbellekleme (1.2.7)

MariaDB veya MySQL'in yanında PGDG depolarından PostgreSQL 17 veya 18 kurun. Adminer PostgreSQL ile birlikte kurulur; phpMyAdmin ise MariaDB/MySQL ile birlikte kurulur. İkisini de web sitesinin [Veritabanları](/tr/websites/databases/) sekmesinden açın.

Redis veya Memcached'i burada kurun, ardından her web sitesinin [Genel Bakış](/tr/websites/overview-tab/) sekmesinde o site için ayrı bir örnek etkinleştirin. Paketlerin kendisi her web sitesi için önbelleklemeyi etkinleştirmez.

### MySQL 8 ile eski PHP

PHP 7.3 veya daha eski bir sürümü kurmak, MySQL'in eski parola eklentisini `99-mpn_legacy.cnf` dosyasında etkinleştirir ve MySQL'i yeniden başlatır. Başlatma başarısız olursa panel bu dosyayı kaldırır ve MySQL'i yeniden başlatır. Mevcut veritabanı kullanıcıları, parolaları Veritabanları sekmesinden veya `mpn db passwd` ile sıfırlanana kadar daha güçlü kimlik doğrulamalarını korur; bu sıfırlama onları eski eklentiye geçirir. Bu uyumluluk yolunu yalnızca buna ihtiyaç duyan uygulamalar için kullanın.

## Hizmetleri kaldırma

PHP ve Node.js sürümleri, fail2ban, Redis, Memcached ve PostgreSQL, kullanılmadıklarında bu sayfadan kaldırılabilir. Onaylamak için adı yazın. İlgili bileşeni kaldırmadan önce web sitelerini kullanımdaki çalışma zamanından taşıyın, önbellek örneklerini devre dışı bırakın veya PostgreSQL veritabanlarını kaldırın.

phpMyAdmin ve Adminer için ayrı bir Kaldır düğmesi yoktur; bunlar kendi veritabanı sunucularına aittir. MariaDB, MySQL ve e-posta hizmetleri buradan kaldırılamaz. Panelin tamamını kaldırmak ayrı bir işlemdir: bkz. [Kaldırma](/install/#uninstalling). Kaldırma işlemleri [etkinlik günlüğüne](/tr/activity/) kaydedilir.
