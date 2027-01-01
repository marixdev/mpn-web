---
title: WordPress ve PHP uygulamaları
description: WordPress veya bir PHP çatısı kurun; eklentileri, temaları ve güncellemeleri yönetin.
---

:::note
Alpine tam bellek profili (nominal 512 MiB veya üzeri), Nginx veya Apache hibrit üzerinde yerel ya da kaynaktan derlenmiş PHP ile WordPress yöneticisini ve tek tıklamalı PHP uygulamalarını destekler (minimum: WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.1; phpBB ≥7.2). PHP 8.1/8.2 gerektiğinde doğrulanmış intl modülünü kullanır. Composer için 1 GiB önerilir. Eski PHP sadece uyumluluk içindir; güvenlik denetimleri atlanmaz. SSH/SFTP site bazında açılır.
:::

## Bir uygulama kurma

Bir PHP web sitesi için, ister oluştururken ([Web sitesi ekleme](/websites/add/)) ister daha sonra Genel Bakış sekmesinden, panelin indirip yapılandıracağı bir uygulama seçebilirsiniz:

| Kod | Belge kökü | Notlar |
|---|---|---|
| **WordPress** | `htdocs` | Yönetim için bir **WordPress** sekmesi ekler |
| **Laravel** | `public` | `.env` dosyası ve bir veritabanı oluşturur |
| **CodeIgniter 4** | `public` | `.env` dosyası ve bir veritabanı oluşturur |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Üretim modunda çalışır |
| **phpBB** | `htdocs` | Forum. Bir veritabanı oluşturur; kurulumu phpBB'nin kendi yükleyicisinde tamamlarsınız (aşağıya bakın) |

Her biri için en düşük bir PHP sürümü gerekir. Web sitesi daha eski bir PHP kullanıyorsa panel bunu belirtir ve sürümü Genel Bakış sekmesinden değiştirirsiniz.

- Web dizini **boş** olmalıdır. Panel dosyalarınızın üzerine asla yazmaz.
- Kod resmî kaynağından indirilir ve sağlama toplamıyla doğrulanır.
- WordPress için başlığı, yönetici adını, e-postayı ve dili girin. Yönetici parolası rastgele oluşturulur ve sonuç sayfasında **yalnızca bir kez** gösterilir. Kurulum bir ile birkaç dakika sürer.
- Kurulum başarısız olursa panel indirdiklerini temizler, web sitesi kalır ve Genel Bakış sekmesinden yeniden deneyebilirsiniz.

Kodu SFTP veya Dosyalar sekmesi üzerinden kendiniz yüklemek için "Boş, kendi kodumu yükleyeceğim" seçeneğini seçin.

## phpBB

Panel, phpBB 3.3.19 sürümünü phpbb.com adresinden indirir, SHA-256 değerini denetler, bir veritabanı oluşturur ve phpBB için hazırlanmış bir nginx yapılandırması yazar: `app.php` üzerinden güzel URL'ler, PATH_INFO ve ziyaretçilere kapatılan `config`, `cache`, `files`, `includes`, `store` ve `vendor` klasörleri.

phpBB kendini kendi yükleyicisinde kurar, bu yüzden panel WordPress'e göre bir adım önce durur:

1. Sonuç sayfasında veritabanı adı, kullanıcısı ve parolası gösterilir. Bunları kaydedin.
2. `http://your-domain/install/` adresini açın. Veritabanı adımında **MySQL with MySQLi** seçin, sunucu olarak `localhost` girin, bağlantı noktasını boş bırakın ve sonuç sayfasındaki adı, kullanıcıyı ve parolayı girin.
3. Yükleyiciyi tamamlayın ve yöneticiyi oluşturun.

Yönetici oluşturulduktan sonraki bir dakika içinde panel, `/install/` konumunu nginx'ten kaldırır ve `install` klasörünü siler. O zamana kadar Genel Bakış sekmesinde yükleyiciye giden bir bağlantı görünür.

## WordPress sekmesi

Yalnızca WordPress'in panel tarafından kurulduğu web siteleri için kullanılabilir. Panel, WP-CLI'yi web sitesinin kendi hesabıyla çalıştırır; böylece dosyalar her zaman doğru sahipliği korur. Güncellemeden önce [yedek alın](/websites/backups/).

- **Sürüm**, adres ve bir **wp-admin'i aç** bağlantısı. Daha yeni bir sürüm olduğunda **x.y.z sürümüne güncelle** düğmesi görünür.
- **Eklenti veya tema kurma**: wordpress.org'da arayın ve **Kur**'a tıklayın ya da `contact-form-7` gibi bir paket adı (slug) girin. Yalnızca wordpress.org'dan kurar.
- Kurulu **Eklentiler** ve **Temalar**: sürümü ve durumu görün, ayrıca **Etkinleştir / Devre dışı bırak / Güncelle / Sil** işlemlerini yapın. Silme, öğenin dosyalarını da kaldırır.
