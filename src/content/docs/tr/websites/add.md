---
title: Web sitesi ekleme
description: Yeni bir web sitesi oluşturun, türünü ve temel ayarlarını seçin.
---

## 1.5.0 desteği ve sınırları

- En az 256 MiB RAM; 512 MiB önerilir. 256 MiB'de statik site, ters proxy, PHP ve SQLite CLI vardır; veritabanı yönetimi, ağır hizmetler ve arka plan uygulamaları gizlenir. 128 MiB resmen desteklenmez.
- Alpine Linux 3.25 (amd64/arm64) OpenRC ve yerel musl paketlerini kullanır. HTTPS paneli 2610'a sabit; web yayını (80/443) varsayılan olarak açık, SSH/SFTP ayrı. Alpine'da MySQL ve PageSpeed yok; tam profilde MariaDB, PostgreSQL ve Valkey (Redis protokolü) var.
- PHP 5.6, 7.0–7.4, 8.0–8.5 ve Node.js 18/20/22/24/26; eski sürümler yalnız uyumluluk için. Site Genel Bakış → PHP uzantıları: site bazında aç/kapat; uyumlu ionCube hazırlanır ve etkinleştirilene kadar kapalıdır. Yerleşik veya kullanılamayan modüller değiştirilemez.

[Web siteleri](/websites/) sayfasında en alttaki **Web sitesi ekle** formuna kaydırın veya doğrudan `/sites/new` adresine gidin.

![Web sitesi ekleme — PHP, Node.js, Python, Go, Statik, Ters proxy](../../../../assets/screenshots/tr/sites-new.png)

## Doldurulacak alanlar

- **Ad**: küçük harfler, rakamlar ve tire; en fazla 31 karakter. Bu aynı zamanda sistem hesabı adı (SSH/SFTP) ve ana dizin adı olur.
- **Tür**: PHP, Node.js, Python, Go / Linux ikili dosyası, Statik veya Ters proxy — her türün ayrıntıları için [Web siteleri genel bakış](/websites/) sayfasına bakın.
- **Alan adı**: tek bir alan adı, ör. `example.com`. `www` ve ek alan adlarını daha sonra Genel Bakış sekmesinde yapılandırın.
- Türe özgü alanlar:
  - **PHP**: PHP sürümü (yalnızca [Hizmetler](/services/) üzerinden önceden kurulmuş sürümler listelenir).
  - **Node.js**: Node.js sürümü, giriş dosyası (ör. `server.js`).
  - **Python**: Python sürümü, giriş dosyası veya modül (`-m myapp`).
  - **Go / Linux ikili dosyası**: Site köküne göre yürütülebilir dosyanın yolu, örneğin `app`. Uygulama `PORT` ortam değişkenindeki bağlantı noktasında `127.0.0.1` adresini dinlemelidir; `HOST` da `127.0.0.1` olarak ayarlanır.
  - **Ters proxy**: isteklerin yönlendirileceği upstream adresi (HTTP veya HTTPS).

## SSH/SFTP hesabı

Her web sitesi kendi sistem hesabını alır. Panelin rastgele bir parola oluşturması için parolayı boş bırakın veya kendi parolanızı yazın (12–64 karakter; boşluk, tırnak işareti veya ters tırnak içermemelidir).

:::caution
Parola **yalnızca bir kez**, oluşturma işleminden hemen sonraki sonuç sayfasında görünür. Panel parolayı hiçbir yerde saklamaz — hemen kopyalayıp kaydedin.
:::

## Oluşturduktan sonra

**Create and apply** düğmesine tıklayın. Panel şunları yapar:

1. Sistem hesabını oluşturur (henüz yoksa).
2. Ana dizini ve web dizinini (`htdocs` veya belirttiğiniz dizin) oluşturur.
3. Nginx yapılandırmasını üretir ve hemen uygular (yeniden yüklemeden önce `nginx -t` çalıştırılır).
4. PHP için: web sitesine özel bir PHP-FPM havuzu hazırlar.
5. Node.js/Python/Go için: sunucuyla birlikte otomatik başlayan özel bir systemd hizmeti oluşturur.

Bir sorun varsa (ör. ad zaten alınmışsa veya PHP sürümü kurulu değilse), panel hatayı doğrudan formda bildirir ve hiçbir şey oluşturmaz.

## Go veya Linux yürütülebilir dosyasını dağıtma

Mini Panel 1.3.8’den itibaren derlenmiş HTTP uygulamaları için bu türü seçin; panel kaynak kodunu derlemez.

1. Dosyayı sunucunun Linux mimarisi için derleyin (x86-64 için amd64, ARM64 için arm64). Dosya yöneticisiyle site köküne yükleyin ve site hesabına çalıştırma izni verin, örneğin `0700`.
2. Genel Bakış sekmesini açıp hizmeti başlatmak için Uygula’ya tıklayın. Başlamazsa Günlükler → Uygulama bölümünü kontrol edin. Alan adını sunucuya yönlendirin ve SSL sekmesinden sertifika alın.

Panel dosyayı site hesabıyla, site kökünde ve komut satırı argümanı olmadan systemd altında çalıştırır. Nginx HTTP’yi otomatik atanan TCP bağlantı noktasına iletir (Unix soketi değil).

## Sonraki adımlar

- [Genel Bakış sekmesini](/websites/overview-tab/) görmek için yeni web sitesini açın.
- PHP web siteleri için WordPress veya bir PHP çatısını doğrudan Genel Bakış sekmesinden kurabilirsiniz — bkz. [WordPress](/websites/wordpress/).
- Alan adının DNS kaydı bu sunucuyu gösterdiğinde [SSL](/websites/ssl/) ekleyin.
