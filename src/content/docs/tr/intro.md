---
title: Giriş
description: "Mini Panel nedir: web siteleri, veritabanları, e-posta, SSL ve yedeklemeler için tek bir Go ikili dosyasından oluşan, hafif bir VPS kontrol paneli."
---

## 1.5.0 desteği ve sınırları

- En az 256 MiB RAM; 512 MiB önerilir. 256 MiB'de statik site, ters proxy, PHP ve SQLite CLI vardır; veritabanı yönetimi, ağır hizmetler ve arka plan uygulamaları gizlenir. 128 MiB resmen desteklenmez.
- Alpine Linux 3.25 (amd64/arm64) OpenRC ve yerel musl paketlerini kullanır. HTTPS paneli 2610'a sabit; web yayını (80/443) varsayılan olarak açık, SSH/SFTP ayrı. Alpine'da MySQL ve PageSpeed yok; tam profilde MariaDB, PostgreSQL ve Valkey (Redis protokolü) var.

Mini Panel (`mpn`), Go ile yazılmış ve tek bir ikili dosya olarak dağıtılan bir web sunucusu yönetim panelidir. Düşük donanımlı VPS makineleri (256 MiB RAM'den başlayarak) için tasarlanmıştır ve konteyner ya da ayrı bir Go çalışma zamanı gerektirmez.

## Mini Panel neleri yönetir

- **Web siteleri**: PHP, Node.js, Python, Go / Linux ikili dosyası, statik siteler ve ters vekil sunucu (reverse proxy). Her türün kendi ayar sekmesi vardır.
- **Veritabanları**: MariaDB, MySQL veya PostgreSQL. Her veritabanı için ayrı bir hesap bulunur ve phpMyAdmin ya da Adminer ile tarayıcıdan erişilebilir.
- **Redis / Memcached**: Özel soketler, ayrı site kullanıcıları ve yapılandırılabilir bellek sınırlarıyla Redis ve Memcached.
- **E-posta**: Postfix + Dovecot + OpenDKIM ve alan adı başına web posta.
- **SSL**: Otomatik yenilemeli Let's Encrypt veya kendi sertifikanız.
- **Yedeklemeler**: Her gece otomatik yedekleme, son 7 yedek saklanır ve Google Drive, S3, Backblaze B2, SFTP, WebDAV veya FTP'ye sunucu dışına kopyalanır.
- **Güvenlik duvarı**: nftables kullanır ve varsayılan kurallarında SSH ile panel portlarını açık tutar.
- **Güvenlik**: ModSecurity ve fail2ban. Ayrıca şüpheli PHP ve JavaScript dosyalarını silmeden raporlayan isteğe bağlı YARA taramaları.
- **İzleme**: CPU, bellek, disk ve ağ kullanımı gerçek zamanlı izlenir.

## Mini Panel kimler için

Mini Panel, kendi bir veya birkaç küçük VPS makinesini yöneten ve her işlem için komut yazmadan bu makinelerde web siteleri, veritabanları ve e-posta barındırmak isteyen kişiler içindir. Panel günlük işleri üstlenir: web sitesi oluşturma, SSL sertifikası alma, yedekleme, güvenlik duvarı portlarını açma ve günlükleri okuma.

Mini Panel az bellek kullanacak şekilde tasarlanmıştır. Panelin kendisi için MySQL ya da PHP gerekmez. Kurulum için en az 256 MiB RAM'e sahip bir VPS gerekir. Gerçek bellek ihtiyacı, çalıştırdığınız web sitelerine ve hizmetlere bağlıdır.

## Mimariye genel bakış

Panel iki ayrı parçaya bölünmüştür:

1. **`mpn-web`**: root yetkisi olmadan çalışır ve yalnızca HTTP(S) arayüzünü sunar.
2. **`mpn-root`** (yardımcı): root olarak çalışır ve gerçek sistem komutlarını yürütür (web sitesi oluşturma, hizmet kurma vb.).

Ayrıcalıklı sistem işlemleri için web arayüzü, root yardımcısına bir `ctl.Request` gönderir. Yetkilerin ayrılması, web işleminin saldırı yüzeyini azaltır.

## Sonraki adımlar

- VPS'inize [kurulum yapın](/install/).
- Yönetici hesabını oluşturmak için [ilk çalıştırma kurulumunu](/setup/) yapın.
