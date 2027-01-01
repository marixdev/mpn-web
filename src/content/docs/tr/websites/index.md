---
title: Web siteleri genel bakış
description: Web sitelerinizi görüntüleyin ve Mini Panel'in hangi site türlerini desteklediğini öğrenin.
---

## 1.5.0 desteği ve sınırları

- En az 256 MiB RAM; 512 MiB önerilir. 256 MiB'de statik site, ters proxy, PHP ve SQLite CLI vardır; veritabanı yönetimi, ağır hizmetler ve arka plan uygulamaları gizlenir. 128 MiB resmen desteklenmez.
- Alpine Linux 3.25 (amd64/arm64) OpenRC ve yerel musl paketlerini kullanır. HTTPS paneli 2610'a sabit; web yayını (80/443) varsayılan olarak açık, SSH/SFTP ayrı. Alpine'da MySQL ve PageSpeed yok; tam profilde MariaDB, PostgreSQL ve Valkey (Redis protokolü) var.
- PHP 5.6, 7.0–7.4, 8.0–8.5 ve Node.js 18/20/22/24/26; eski sürümler yalnız uyumluluk için. Site Genel Bakış → PHP uzantıları: site bazında aç/kapat; uyumlu ionCube hazırlanır ve etkinleştirilene kadar kapalıdır. Yerleşik veya kullanılamayan modüller değiştirilemez.

Panelin ana sayfası **Web Siteleri** sayfasıdır — sunucuda şu anda çalışan tüm web sitelerini listeler.

![Çalışan tek bir PHP web sitesi (demo-com) bulunan web siteleri listesi sayfası](../../../../assets/screenshots/tr/websites.png)

## Her web sitesi için gösterilen bilgiler

- **Ad**: web sitesinin sistem adı (SSH/SFTP hesap adı ve ana dizin adı olarak kullanılır).
- **Tür**: PHP, Node.js, Python, Go / Linux ikili dosyası, Statik veya Ters proxy.
- **Alan adı**: birincil alan adı; ek alan adları "+N diğer alan adı" şeklinde daraltılır.
- **Ayrıntılar**: çalışma zamanı sürümü (PHP 8.4, Node 22...) veya yukarı akış adresi (ters proxy için).
- **SSL**: bir TLS sertifikasının kurulu olup olmadığı.

## Web sitesi türleri

| Tür | Kullanım amacı | Varsayılan belge kök dizini |
|---|---|---|
| **PHP** | WordPress, Laravel, özel PHP kodu | `htdocs` (bir PHP framework'ü kullanılıyorsa `public`) |
| **Node.js** | Uzun süre çalışan Node uygulamaları (Express, Next.js...) | oluşturma sırasında seçilen dizin |
| **Python** | Kendi sanal ortamında (virtualenv) çalışan Flask, Django, FastAPI | oluşturma sırasında seçilen dizin |
| **Go / Linux ikili dosyası** | Go veya başka bir dilde derlenmiş Linux HTTP uygulamasını site hizmeti olarak çalıştırın. | oluşturma sırasında seçilen dizin |
| **Statik** | Düz HTML/CSS/JS, sunucu tarafı işlem yok | `htdocs` |
| **Ters proxy** | İstekleri başka bir adrese iletir (farklı bir ana makinede/bağlantı noktasında çalışan bir uygulama) | geçerli değil |

Bir web sitesinin ayrıntı sayfasını açtığınızda her türün farklı ayar sekmeleri vardır — bkz. [Web sitesi ekleme](/websites/add/) ve [Genel bakış sekmesi](/websites/overview-tab/).

## Buradan neler yapabilirsiniz

- [Yeni web sitesi ekleme](/websites/add/)
- Ayrıntı sayfasını açmak için bir web sitesinin adına tıklayın; sekmeler: Genel bakış, Veritabanları, Yedeklemeler ve daha fazlası. SSH/SFTP ayarları Genel bakış sekmesindedir.
- **Uygula**: web sitesinin Nginx yapılandırmasını yeniden yükler (elle yapılan bir düzenlemeden sonra veya çalışan yapılandırma kaydedilmiş ayarlarla uyumsuz görünüyorsa kullanışlıdır).
- **Kaldır**: web sitesini sunucudan siler (işlem gerçekleşmeden önce bir onay adımı vardır).

## Mevcut Node.js süreçlerini PM2 ile yönetme

Bir Node.js web sitesinde **PM2**'yi açın. PM2 çalıştırılabilir dosyasının mutlak yolunu girin ve özel bir dizin kullanıyorsanız web sitesinin Linux kullanıcısına ait `PM2_HOME` değerini girin. **Süreçleri listele**'ye tıklayın. Panel, çalışma dizinleri site içinde olan süreçleri gösterir ve her birini başlatmanıza, durdurmanıza veya yeniden başlatmanıza olanak tanır.

Bir uygulamayı devralırken mevcut Nginx yukarı akışını koruyun. Uygulamayı zaten systemd başlatıyorsa, yalnızca bir süreç yöneticisinin onu başlatması için devri planlayın.

## Statik bir web sitesini CI'dan dağıtma

Debian veya Ubuntu'da, herkese açık HTTPS'ye ve panel tarafından oluşturulmuş bir Nginx yapılandırmasına sahip statik bir sitede **Dağıtım**'ı açın. Dağıtımları etkinleştirin, ardından görüntülenen URL'yi ve tek kullanımlık belirteci `DEPLOY_URL` ve `DEPLOY_TOKEN` olarak CI yapılandırmanıza kopyalayın. Belirteci bir gizli değer (secret) olarak saklayın.

Derlemeden sonra, çıktı dizininin içeriğini `index.html` kök dizinde olacak şekilde ZIP'leyin. Sınırlar, sıkıştırılmış 64 MiB ve açılmış 256 MiB'dir.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Önceki derlemeye geri dönmek veya belirteci yenilemek için aynı sekmeyi kullanın.

## Web sitesi araçları

- Cloudflare DNS sayfasında yönetilecek bölgeler için Zone Read ve DNS Edit yetkileri olan bir API belirteci bağlayın.
- Website Speed Test, panel sunucusundan HTTP yanıtını ölçer. Alan adını ve cihazı seçin. CheckHost ek konumları, Google API anahtarıyla PageSpeed Insights ise Lighthouse sonuçlarını sağlar. Raporu CSV veya HTML olarak dışa aktarın.
