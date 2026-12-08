---
title: Web sitesi ekleme
description: Yeni bir web sitesi oluşturun, türünü ve temel ayarlarını seçin.
---

[Web siteleri](/tr/websites/) sayfasında en alttaki **Web sitesi ekle** formuna kaydırın veya doğrudan `/sites/new` adresine gidin.

![Ad, tür ve alan adı alanlarını içeren web sitesi ekleme formu](../../../../assets/screenshots/en/sites-new.png)

## Doldurulacak alanlar

- **Ad**: küçük harfler, rakamlar ve tire; en fazla 31 karakter. Bu aynı zamanda sistem hesabı adı (SSH/SFTP) ve ana dizin adı olur.
- **Tür**: PHP, Node.js, Python, Statik veya Ters proxy — her türün ayrıntıları için [Web siteleri genel bakış](/tr/websites/) sayfasına bakın.
- **Alan adı**: tek bir alan adı, ör. `example.com`. `www` ve ek alan adlarını daha sonra Genel Bakış sekmesinde yapılandırın.
- Türe özgü alanlar:
  - **PHP**: PHP sürümü (yalnızca [Hizmetler](/tr/services/) üzerinden önceden kurulmuş sürümler listelenir).
  - **Node.js**: Node.js sürümü, giriş dosyası (ör. `server.js`).
  - **Python**: Python sürümü, giriş dosyası veya modül (`-m myapp`).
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
5. Node.js/Python için: sunucuyla birlikte otomatik başlayan özel bir systemd hizmeti oluşturur.

Bir sorun varsa (ör. ad zaten alınmışsa veya PHP sürümü kurulu değilse), panel hatayı doğrudan formda bildirir ve hiçbir şey oluşturmaz.

## Sonraki adımlar

- [Genel Bakış sekmesini](/tr/websites/overview-tab/) görmek için yeni web sitesini açın.
- PHP web siteleri için WordPress veya bir PHP çatısını doğrudan Genel Bakış sekmesinden kurabilirsiniz — bkz. [WordPress](/tr/websites/wordpress/).
- Alan adının DNS kaydı bu sunucuyu gösterdiğinde [SSL](/tr/websites/ssl/) ekleyin.
