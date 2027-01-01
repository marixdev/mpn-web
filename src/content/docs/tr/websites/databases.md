---
title: Veritabanları
description: Veritabanlarını oluşturun ve silin, veritabanı parolalarını değiştirin, phpMyAdmin veya Adminer'ı açın.
---

## 1.5.0 desteği ve sınırları

- SQLite isteğe bağlı, daemon yok. Hizmetler'den kurun; tam profilde Site → Veritabanları, web kökü dışındaki özel dosyaları oluşturur, siler ve yönetir. Satır/tablo düzenleme, JSON, CSV ve SQL literal INSERT içe/dışa aktarma (100 satır / 64 KiB, sayfalı dışa aktarma). Serbest SQL veya tam dump yok; tam kurtarma için imzalı yedek kullanın.
- Yedekler WAL ile tutarlı SQLite anlık görüntüleri içerir; mevcut ID üzerine yazılmaz. Alpine DNS Agent ayrı OpenRC hizmetidir; yetkili DNS TCP ve UDP 53 gerektirir.

**Veritabanları** sekmesi bir web sitesinin veritabanlarını yönetir. Her veritabanının yalnızca o veritabanına erişebilen kendi kullanıcısı vardır.

## Liste

Tablo, her **Veritabanı ve kullanıcı** (ikisi aynı adı paylaşır) için **phpMyAdmin / Adminer**, **Parolayı değiştir** ve **Sil** eylemlerini listeler.

## Veritabanı ekleme

**Ad (isteğe bağlı)** alanı:

- Boş: web sitesinin adını kullanır, `-` karakteri `_` olarak değiştirilir.
- `shop` gibi bir sonek: `<website-name>_shop` olur.
- Yalnızca küçük harfli a-z, rakamlar ve alt çizgiler kullanılabilir. Ad, web sitesi öneki dahil en fazla 32 karakterdir.

**Veritabanı ekle**'ye tıklayın. Parola, oluşturulduktan hemen sonra **yalnızca bir kez** gösterilir. Sistem parolayı saklamaz, bu yüzden kaydedin.

## Parolayı değiştirme

Mevcut parola hemen çalışmaz hale gelir. Web sitesinin yapılandırma dosyası (`wp-config.php`, `.env`...) yeni parolayla güncellenmelidir. Yeni parola da yalnızca bir kez gösterilir.

## Silme

Bu işlem veritabanını tüm verileri ve kullanıcısıyla birlikte siler ve **geri alınamaz**. Veriler önemliyse önce [yedekleyin](/websites/backups/).

## phpMyAdmin

Yeni bir sekmede yönetici oturumu açmak için **phpMyAdmin**'e tıklayın. Oturum açma, yalnızca o veritabanı üzerinde yetkisi olan geçici bir hesap kullanır; bu hesabın süresi 30 dakika sonra veya phpMyAdmin'den çıkış yaptığınızda dolar. Veritabanının gerçek parolasına dokunulmaz ve hiçbir yerde saklanmaz.

## PostgreSQL ve tarayıcıdan yönetim

1.2.7 sürümünden itibaren **Hizmetler**'den **PostgreSQL 17 veya 18** kurabilirsiniz. PGDG depolarından gelir ve MariaDB veya MySQL ile birlikte bulunabilir. PostgreSQL yalnızca loopback adreslerini dinler ve SCRAM parola kimlik doğrulaması kullanır.

Veritabanı eklerken sunucusunu seçin. Seçim o veritabanıyla birlikte saklanır ve sonradan değiştirilemez; motorlar arasında geçiş ayrı bir veri taşıma işlemi gerektirir. Veritabanları sekmesi her veritabanı için sunucuyu gösterir.

- **MariaDB / MySQL:** **phpMyAdmin**'i açın.
- **PostgreSQL:** PostgreSQL ile birlikte kurulan **Adminer**'ı açın. Adminer'ın bağımsız oturum açma formu devre dışıdır.

Her iki düğme de seçili veritabanıyla sınırlı geçici bir hesap kullanarak yeni bir sekme açar. Hesabın süresi 30 dakika sonra veya oturum kapatıldığında dolar. Uygulamanızda bu geçici tarayıcı hesabını değil, web sitesinin normal veritabanı kimlik bilgilerini kullanın.

phpMyAdmin'in yeni **Harbor** teması ve Adminer'ın eşleşen panel stili açık/koyu modlar sunar. Mevcut bir sunucuda phpMyAdmin temasını kurmak veya yenilemek için `sudo mpn panel migrate -apply` komutunu çalıştırın.

PostgreSQL yedeklemeleri `pg_dump`, geri yüklemeler `psql` kullanır. Bkz. [Yedeklemeler](/websites/backups/).
