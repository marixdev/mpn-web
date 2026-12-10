---
title: Dosyalar
description: Bir web sitesinin dosyalarını tarayıcıda yönetin; yükleme, düzenleme, sıkıştırma, izinler, kesme, kopyalama ve yapıştırma dahil.
---

**Dosyalar** sekmesi, web sitesinin dosya yöneticisidir. Her işlem, web sitesinin sistem hesabı olarak SFTP üzerinden çalışır; bu nedenle yalnızca o web sitesinin dosyalarına dokunabilir ve tam olarak o hesabın izinlerine sahiptir.

![htdocs dizinini gösteren Dosyalar sekmesi](../../../../assets/screenshots/tr/site-files.png)

## Gereksinimler

Dosyalar sekmesi, web sitesi için SSH/SFTP girişinin etkinleştirilmesini gerektirir, bkz. [SSH/SFTP](/websites/ssh/). Panel web sitesi hesabıyla oturum açamadığını söylerse SSH/SFTP kartını açın ve panel anahtarını kontrol edin.

## Gezinme

- Üstteki yol çubuğu açık dizini gösterir. Geri dönmek için yolun bir bölümüne tıklayın veya **Bir üst düzeye** seçeneğine tıklayın.
- Bir dizini açmak için adına tıklayın. Bir metin dosyasını düzenlemek için dosya adına tıklayın.
- **Ada göre filtrele**, yazdığınızla eşleşmeyen girdileri gizler.
- Sıralamak için **Ad**, **Boyut** veya **Değiştirilme** sütun başlığına tıklayın.

Her dizin en fazla 5.000 girdi gösterir. Daha fazlası varsa panel bunu belirtir; hepsini görmek için [Terminal](/websites/terminal/) veya SFTP kullanın.

## Oluşturma ve yükleme

- **Yeni dosya** ve **Yeni dizin**, açık dizinde bir girdi oluşturur.
- **Yükle** bir dosya seçici açar. Dosyaları sayfaya sürükleyip de bırakabilirsiniz. Yükleme sırasında bir ilerleme çubuğu görünür. Aynı ada sahip dosyaların üzerine yazmak için **Mevcut dosyaların üzerine yaz** seçeneğini işaretleyin.

Her yükleme en fazla 1 GB olabilir.

## Birden fazla girdi seçme

Her satırın solundaki kutuyu veya tümünü seçmek için tablo başlığındaki kutuyu işaretleyin. Girdiler seçildiğinde **Kes**, **Kopyala**, **Seçilenleri sıkıştır**, **İzinleri değiştir** ve **Sil** seçeneklerini içeren bir araç çubuğu görünür. İptal etmek için **Seçimi temizle**'ye tıklayın.

## Sağ tık menüsü

Menüsünü açmak için bir girdiye sağ tıklayın. Menü girdiye göre değişir: dosyalarda **İndir** bulunur (metin dosyalarında ayrıca **Düzenle**, ZIP dosyalarında ayrıca **Çıkar** bulunur), dizinlerde **Aç** bulunur. **Yükle**, **Yeni dosya**, **Yeni dizin**, **Yenile** ve **Yapıştır** için boş bir alana sağ tıklayın.

![index.html üzerinde sağ tık menüsü](../../../../assets/screenshots/en/site-files-menu.png)

## Kesme, kopyalama ve yapıştırma

1. Bir veya daha fazla girdi seçin, ardından **Kes** veya **Kopyala** seçeneğini seçin (araç çubuğundan, sağ tık menüsünden veya bir kısayoldan).
2. Hedef dizini açın. Tablonun üstündeki bir çubuk, yapıştırılmayı bekleyen girdi sayısını gösterir.
3. **N girdiyi buraya yapıştır**'a tıklayın veya bir dizine sağ tıklayıp içine yapıştırmak için **Yapıştır**'ı seçin.

![Yapıştırma çubuğu ve bir dizin üzerinde sağ tık menüsü](../../../../assets/screenshots/en/site-files-paste.png)

**Kes** girdileri taşır, **Kopyala** kopyalarını oluşturur. Bunları bırakmak için yapıştırma çubuğunda **İptal**'e tıklayın. Bekleme listesi yalnızca açık tarayıcı sekmesinde bulunur ve yalnızca aynı web sitesi içinde çalışır.

Bir dizin kendi içine veya alt dizinlerinden birine yapıştırılamaz. İşlemin ortasında bir hata oluşursa panel, hatadan önce kaç dosya ve dizin işlediğini bildirir.

## Dosyaları düzenleme

Dosyayı sözdizimi vurgulamalı bir düzenleyicide açmak için **Düzenle**'yi seçin. Kaydetmek için **Ctrl+S** tuşlarına basın. Panel yalnızca 2 MB'tan küçük metin dosyalarını açar.

Dosya, siz açtıktan sonra başka bir yerde değiştirilmişse panel dosyanın üzerine hemen yazmaz ve sizi bilgilendirir. Düzenlemeleriniz sayfada kalır; üzerine yazmak için yeniden kaydedin.

## Sıkıştırma ve çıkarma

- **Sıkıştır** (veya **Seçilenleri sıkıştır**) açık dizinde bir ZIP dosyası oluşturur. Adını siz seçersiniz.
- **Çıkar**, bir ZIP dosyasını açık dizine açar. Mevcut dosyaların üzerine yazmak için **Çıkarırken üzerine yaz** seçeneğini işaretleyin.

Panel, bir ZIP içindeki bağlantıları ve özel dosyaları atlar ve hedef dizinin dışına yazacak ZIP dosyalarını reddeder.

## İzinleri değiştirme

Bir veya daha fazla dosya ya da klasör seçip **F8** tuşuna basarak **İzinleri değiştir** (chmod) penceresini açın. Seçimi kontrol edin ve pencerede onaylayın.

**İzinleri değiştir**, dokuz kutu (sahip, grup ve diğerleri için okuma, yazma ve çalıştırma izinleri) veya `644` gibi sekizli bir alan içeren bir iletişim kutusu açar. Dizinler için değişikliği içeriklerine özyinelemeli olarak uygulayabilir; yalnızca dosyaları, yalnızca dizinleri veya her ikisini seçebilirsiniz. Yaygın değerler: dosyalar için `644`, dizinler için `755`.

Web sitesi hesabı bir dizinin grubunda değilse, izinler değiştiğinde sistem setgid bitini kaldırabilir. Bu olduğunda panel sizi bilgilendirir.

## Klavye kısayolları

Kısayollar yalnızca bir alana yazmadığınızda çalışır.

| Tuş | Eylem |
|---|---|
| **F2** | Seçili girdiyi yeniden adlandır |
| **F8** | Seçili öğelerin izin değiştirme (chmod) penceresini aç |
| **Delete** | Seçili girdileri sil |
| **Ctrl+X** | Kes |
| **Ctrl+C** | Kopyala (sayfada metin seçili değilken) |
| **Ctrl+V** | Açık dizine yapıştır |
| **Esc** | Menüyü kapat, seçimi temizle |

:::caution
Silme işlemi geri alınamaz. Silinen bir dizin, içindeki her şeyle birlikte gider. Önemli bir şeyi silmeden önce [yedek](/websites/backups/) alın.
:::
