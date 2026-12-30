---
title: Genel Bakış sekmesi
description: Bir web sitesi için durum, PHP/Node.js/Python/Go ayarları ve seçenekler.
---

Web sitesi ayrıntı sayfasının varsayılan sekmesi olan **Genel Bakış** sekmesine ulaşmak için [Web siteleri](/websites/) sayfasından bir web sitesi açın.

## Site türünü değiştirme

Mini Panel 1.3.9 ve sonrasında yöneticiler **Genel Bakış → Site türünü değiştir** bölümünden PHP, Node.js, Python, Go, Statik ve Ters proxy arasında geçiş yapabilir. Hedef türü seçin, **Yapılandır** düğmesine basın, alanları doldurun ve onaylayın.

Çalışma ortamını kurup uygulama dosyalarını hazırlayın. Özel Nginx yapılandırmasını kopyalayıp sıfırlayın. Alan adı, TLS, hesap, dosyalar, veritabanları ve yedekler korunur. Hata durumunda panel önceki yapılandırmayı geri yüklemeyi dener. Statik türden geçerken otomatik dağıtım duraklatılır.

## Durum bilgisi

- **Durum**: Çalışıyor / Durduruldu (Node.js, Python ve Go için. PHP ve statik siteler paylaşımlı nginx/PHP-FPM tarafından sunulduğu için her zaman "çalışıyor" durumundadır).
- **Disk kullanımı**: web sitesinin ana dizininin toplam boyutu. Çok büyük dizinlerde sayfa donmasın diye panel "hızlı ölçülemeyecek kadar büyük" mesajını gösterir.
- **SSL sertifikası**: kalan gün sayısı veya "Sertifika yok".
- **Son yedek**: en son başarılı yedeğin zamanı.

## Web sitesi türüne göre ayarlar

### PHP

- **PHP sürümü**: yüklü sürümler arasında hızlıca geçiş yapın.
- **Yaygın ayarlar**: `memory_limit`, `max_execution_time`, `upload_max_filesize` ve benzerleri. Panel, her web sitesini desteklenen PHP ayarlarıyla sınırlar.
- **Diğer ayarlar**: daha az kullanılan php.ini seçenekleri, varsayılan olarak gizlidir.

### Node.js

- **Node.js sürümü**
- **Giriş dosyası**: belge köküne göre göreli yol, örneğin `server.js` veya `dist/index.js`.
- **Uygulama bağlantı noktası**: boş bırakırsanız uygulama, yalnızca Nginx'in erişebildiği `/run/mpn-app/<website>/app.sock` Unix soketini dinler (1.2.0 sürümünden itibaren yeni web siteleri için varsayılandır). Yol `SOCKET` ortam değişkenindedir ve `PORT` da aynı yolu içerir; bu sayede Node.js'in `server.listen(process.env.PORT)` çağrısı çalışmaya devam eder. Bir bağlantı noktası numarası girerseniz uygulama `127.0.0.1` üzerinde `PORT` değerini dinler. AlmaLinux, Rocky Linux ve CentOS Stream üzerinde uygulamalar her zaman bir bağlantı noktası kullanır.
- **Maksimum RAM**: bu sınırı aşan bir uygulama durdurulur ve otomatik olarak yeniden başlatılır.

### Python

- **Python sürümü**
- **Giriş dosyası**: bir yol veya `-m module_name`. Uygulama, web sitesinin kendi sanal ortamında (`~/venv`) çalışır.
- **Uygulama bağlantı noktası**: Node.js'teki gibi, boş bırakmak Unix soketi anlamına gelir. Python uygulaması yolu `SOCKET` değişkeninden okur, örneğin `gunicorn --bind unix:$SOCKET app:app`.

### Go / Linux ikili dosyası

- Site köküne göre yürütülebilir dosyanın yolu, örneğin `app`. Uygulama `PORT` ortam değişkenindeki bağlantı noktasında `127.0.0.1` adresini dinlemelidir; `HOST` da `127.0.0.1` olarak ayarlanır.
- Panel dosyayı site hesabıyla, site kökünde ve komut satırı argümanı olmadan systemd altında çalıştırır. Nginx HTTP’yi otomatik atanan TCP bağlantı noktasına iletir (Unix soketi değil).
- Geçerli bağlantı noktası Genel Bakış’ta gösterilir. Dosya yolu ve azami RAM değiştirilebilir; site hesabının yeni dosyayı çalıştırabildiğinden emin olun.

### Ters proxy

- **Yukarı akış adresi**: Nginx'in istekleri ilettiği HTTP/HTTPS adresi.

## Belge kökü

Varsayılan değer `htdocs`'tur. Bir alt dizine geçebilirsiniz, örneğin Laravel için `public`. Dizin yoksa panel onu oluşturur.

## Değişiklikleri uygulama

**Ayarları kaydet** düğmesine tıklayın. Panel yapılandırmayı yeniden oluşturur ve yüklemeden önce doğrular. Doğrulama başarısız olursa (örneğin `nginx -t` bir hata bildirirse) panel **çalışan yapılandırmayı korur** ve ayrıntılı hatayı gösterir; böylece web sitesi kesintiye uğramaz.

## Web sitesini silme

**Web sitesini sil** bölümü sekmenin altında yer alır ve onaylamak için web sitesi adının yazılmasını gerektirir. Varsayılan olarak yalnızca yapılandırmayı kaldırır ve siteyi panelden kaydını siler. Her şeyi kaldırmak için "Sistem hesabını, ana dizini ve tüm dosyaları da sil" seçeneğini işaretleyin.

## Web sitesi başına Redis ve Memcached

1.2.7 sürümünden itibaren önce **Hizmetler** sayfasından **Redis** veya **Memcached** yükleyin. Ardından bir web sitesinin **Genel Bakış** sekmesini açın ve ihtiyaç duyduğu önbelleği etkinleştirin. **16 ile 2048 MB** arasında bir bellek değeri seçin; form varsayılan olarak **64 MB** kullanır. Panel, uygulamanın kullanacağı soket yolunu gösterir. Uygulamanız veya eklentiniz bu sokete bağlanacak şekilde yapılandırılmalıdır; bir önbelleği etkinleştirmek uygulamanın önbelleklemesini otomatik olarak yapılandırmaz.

Her web sitesi, kendi sistem hesabı altında, özel bir Unix soketi üzerinde kendi örneğini çalıştırır. Bunlar ayrı örneklerdir; herkese açık bir TCP bağlantı noktasında sunulan paylaşımlı bir önbellek değildir.

Önbellek işlemleri, web sitesi arka plan işçileriyle aynı `mpn-bg.slice` içinde yer alır. Bu nedenle bellekleri ek bir pay sağlamak yerine birleşik arka plan hizmeti bütçesine (varsayılan olarak sunucu RAM'inin %40'ı) sayılır. MariaDB/MySQL, PostgreSQL ve PHP-FPM bu havuzun dışında kalır. Küçük bir VPS'te önbellek boyutlandırmadan önce [Arka plan hizmetleri](/websites/background/) sayfasına bakın.

Site artık ihtiyaç duymadığında önbelleği aynı Genel Bakış sekmesinden kapatın.

## WHOIS ve alan adı süresi

Siteyi aç düğmesinin yanındaki WHOIS seçeneğini açın. Kayıt kuruluşunun verisinde bitiş tarihi varsa panel kalan günleri gösterir ve 30 gün veya daha az kaldığında uyarıyı sabitler. Telegram’da web sitesi uyarılarını açarak 30, 7 ve 1 gün kala ve süre dolduğunda bildirim alın.

## ionCube uyumluluğu (1.5.0)

Mini Panel 1.5.0, PHP seçiminde ve site genel bakışındaki PHP uzantılarında kullanılabilirliği gösterir. Etkinleştirme uyumluluk denetiminden sonra mümkündür. Tablo sürüm adayının doğrulamasıdır, üretici garantisi değildir. SELinux enforcing açık kalmalıdır; Alpine deneyseldir.

PHP, ionCube olmadan kullanılabilir. Uygulamanız gerektiriyorsa uyumlu bir sürüm seçin. Uyumlu yükleyici eksik veya çalışma zamanı denetimini geçemedi.

| İşletim sistemi | Mimari | Doğrulandı (PHP) | Koşullu / doğrulama bekliyor (PHP) | Kullanılamıyor (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- Uyumlu PHP 8.0 yükleyicisi pakete dahil değil.
- Uyumlu Alpine ARM64 (musl) yükleyicisi pakete dahil değil.
- PHP 5.6 veya 7.0 için uyumlu Alpine yükleyicisi dahil değil.
- Eski ARM64 yükleyicisi EL9/10 üzerinde SELinux enforcing ile uyumsuz.

