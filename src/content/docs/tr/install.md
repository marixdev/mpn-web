---
title: Kurulum
description: "Mini Panel'i bir Debian, Ubuntu, AlmaLinux veya Rocky Linux VPS'e tek komutla kurun, ardından yerinde güncelleyin."
---

:::note
Alpine 3.25: curl yoksa `apk add curl` çalıştırın. Siteler varsayılan olarak IPv4 ve IPv6 (80/443) üzerinden herkese açıktır; sağlayıcı güvenlik duvarında bu portları açın. Panel portu 2610 sabittir. Güncellemeden önce yedek alın; ikili dosya geri dönüşü tüm verileri geri yüklemez. Alpine, güncelleme sayfasından veya `mpn uninstall` ile Mini Panel'i kaldırmayı ve önceden site yedeği almayı destekler. Kaldırmadan önce e-posta ve DNS verilerini ayrı dışa aktarın.
:::

## 1.5.0 desteği ve sınırları

- En az 256 MiB RAM; 512 MiB önerilir. 256 MiB'de statik site, ters proxy, PHP ve SQLite CLI vardır; veritabanı yönetimi, ağır hizmetler ve arka plan uygulamaları gizlenir. 128 MiB resmen desteklenmez.
- Alpine Linux 3.25 (amd64/arm64) OpenRC ve yerel musl paketlerini kullanır. HTTPS paneli 2610'a sabit; web yayını (80/443) varsayılan olarak açık, SSH/SFTP ayrı. Alpine'da MySQL yok; tam profilde MariaDB, PostgreSQL ve Valkey (Redis protokolü) var.
- systemd RAM algılama düzeltildi: işlem başına sınırlar artık özellikleri yanlışlıkla gizlemiyor.
- Tüm ailelerde Nginx 1.30.9. Debian/Ubuntu, EL ve tam bellek profilindeki (nominal 512 MiB ve üzeri) Alpine amd64/arm64'te PageSpeed; OWASP CRS ile ModSecurity üç sistem ailesinde de var; Alpine tam bellek profilinde etkinleştirilince otomatik kurulur. SELinux enforcing bırakılmalı.

## Gereksinimler

- Debian 12/13, Ubuntu 22.04/24.04/26.04 veya AlmaLinux, Rocky Linux, CentOS Stream 9/10 çalıştıran bir VPS; x86_64 veya arm64 (aarch64) mimarisi. Alpine Linux 3.25 (OpenRC, amd64/arm64).
- En az 256 MiB RAM.
- Root erişimi (veya `sudo`).
- Genel bir IP adresi; alan adı isteğe bağlıdır ve daha sonra eklenebilir.

## Kurulum

VPS'e root olarak SSH ile bağlanın, ardından şunu çalıştırın:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

Kurulum programı şunları yapar:

1. İşletim sistemini ve mimariyi denetler, desteklenmiyorlarsa durur.
2. `mpn` programını [en son GitHub sürümünden](https://github.com/marixdev/mini-panel/releases/latest) indirir ve doğrular. `SHA256SUMS` dosyasına yalnızca minisign imzası sürüm anahtarıyla doğrulandıktan sonra güvenilir (`openssl` kullanılır, ek bir şey indirilmez), ardından programın SHA-256 değeri eşleşmelidir. İmzanın eksik veya yanlış olması ya da bir uyuşmazlık, kurulum programını durdurur ve hiçbir şey kurulmaz.
3. Tüm ailelerde Nginx 1.30.9. Debian/Ubuntu, EL ve tam bellek profilindeki (nominal 512 MiB ve üzeri) Alpine amd64/arm64'te PageSpeed; OWASP CRS ile ModSecurity üç sistem ailesinde de var; Alpine tam bellek profilinde etkinleştirilince otomatik kurulur. SELinux enforcing bırakılmalı.
4. Paneli iki servis olarak kurar: `mpn-web` (yetkisiz, yalnızca Nginx'in açabildiği bir Unix soketini dinler) ve `mpn-root` (yetkili yardımcı). Panel, kendinden imzalı bir TLS sertifikasıyla baştan HTTPS sunar.
5. Yönergeleri ve **kurulum bağlantısını** yazdırır. Bağlantı `https://<your-ip>:2610/setup?t=…` biçimindedir. Bağlantı, yönetici hesabını oluşturmak için tek kullanımlık bir anahtar taşır.

Kurulum, ağ hızına bağlı olarak birkaç dakika sürer.

Kurulum programı SHA256SUMS minisign imzasını ve sağlama toplamını doğrular. PHP, Node.js ve veritabanları isteğe bağlıdır. PHP 5.6, 7.0–7.4, 8.0–8.5 ve Node.js 18/20/22/24/26; eski sürümler yalnız uyumluluk için. Site Genel Bakış → PHP uzantıları: site bazında aç/kapat; uyumlu ionCube hazırlanır ve etkinleştirilene kadar kapalıdır. Yerleşik veya kullanılamayan modüller değiştirilemez.

<span id="installation-statistics"></span>

## Kurulum istatistikleri

**Yeni bir kurulum başarılı olduktan** sonra `install.sh`, açılış sayfasında Mini Panel'in kaç kez kurulduğunu gösterebilmek için `https://mpanel.biz/api/installations` adresine tek bir HTTPS raporu gönderir. Kurulum programı göndermeden önce bir bildirim yazdırır. Güncellemeler, yeniden çalıştırmalar ve başarısız kurulumlar sayılmaz.

- **Gönderilenler:** tek yönlü bir tanımlayıcı, kaynağı (`hardware`, `machine` veya `random`), panel sürümü ve algılanan VPS platformu (veya `unknown`).
- **Gönderilmeyenler:** kurulum bağlantısı, kimlik bilgileri, ana makine adı, alan adları, web sitesi dosyaları, veritabanı içeriği, ham donanım UUID'si veya `/etc/machine-id`.
- **Bir kez sayılır:** tanımlayıcı `/var/lib/mpn/install-statistics/` içine kaydedilir (yalnızca root erişebilir), bu nedenle IP'si değişse bile bir sunucu bir kez sayılır.
- **Gizlilik:** ham IP'ler saklanmaz veya günlüğe yazılmaz. Hız sınırlaması için anahtarlı bir özet (hash) tutulur ve 48 saat sonra silinir.
- **Kurulum üzerinde etkisi yoktur:** istek en fazla üç saniye bekler. Başarısız olursa kurulum yine de tamamlanır. Yinelenen telemetri veya arka plan servisi yoktur.

Toplam sayı, benzersiz kullanıcıların veya sunucuların değil, kaydedilen kurulumların bir tahminidir: bir işletim sistemini yeniden kurmak veya klonlamak tanımlayıcıyı değiştirebilir ya da çoğaltabilir.

### Seçenekler

| Değişken | Anlamı |
|---|---|
| `MPN_VERSION` | `1.0.0` gibi sabit bir sürümü kurar. Varsayılan en son sürümdür. |
| `MPN_PANEL_PORT` | Panelin HTTPS portu. Varsayılan `2610`'dur. Alpine: 2610. |

Örnek:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

Kurulum programını çalıştırmadan önce okumak için:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

Kurulum programı doğrulayamadığı bir programı kurmaz. İmzayı kendiniz denetlemek için sürümden `SHA256SUMS` ve `SHA256SUMS.minisig` dosyalarını indirin ve sürüm anahtarıyla [minisign](https://jedisct1.github.io/minisign/) çalıştırın:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

Geçerli bir imzanın güvenilir yorumu `mpn <version>` şeklindedir. Bu anahtar, `mpn update` komutunun kullandığı anahtarla aynıdır.

## AlmaLinux, Rocky Linux ve CentOS Stream

Bu sistemlerde Mini Panel, Debian ve Ubuntu'dan birkaç noktada farklı çalışır:

- Nginx 1.30.9, nginx.org deposundan gelir ve `dnf versionlock` ile kilitlenir, böylece `dnf upgrade` ona dokunmaz.
- PHP 7.4 ve üzeri Remi deposundan gelir (EPEL gerekir, kurulum programı bunu etkinleştirir). PHP 7.0 - 7.3 ve ModSecurity modülü proje tarafından derlenir ve SHA-256 ile doğrulanır.
- MariaDB rpm.mariadb.org'dan, MySQL ise repo.mysql.com'dan gelir. repo.mysql.com sürüm 10 için MySQL 8.0 yayımlamadığından, sürüm 10'da yalnızca MySQL 8.4 bulunur.
- **SELinux açık kalır.** Panel, web sitesi klasörlerini, günlükleri, PHP-FPM soketlerini ve kendi portlarını etiketler, bu nedenle SELinux'u kapatmaya gerek yoktur.
- **firewalld kapatılır.** Panel güvenlik duvarını [Güvenlik Duvarı](/firewall/) sayfasında nftables ile yönetir.
- Sürüm 10'da PHP 7.0 - 7.3 için `intl` eklentisi yoktur.

## Kurulumdan sonra

1. Kurulum programının yazdırdığı kurulum bağlantısını açın ve yönetici hesabını oluşturun. Bkz. [İlk çalıştırma kurulumu](/setup/).
2. PHP, Node.js ve bir veritabanını ihtiyacınıza göre kurmak için [Servisler](/services/) sayfasına gidin.
3. [Bir web sitesi ekleyin](/websites/add/), alan adını sunucunun IP'sine yönlendirin, ardından [SSL](/websites/ssl/) özelliğini açın.

VPS sağlayıcınızın kendi güvenlik duvarı varsa TCP 80 ve 443 portlarını ve panel portunu (varsayılan 2610) açın.

:::caution
Kurulum programı yönetici hesabı **oluşturmaz**. Kurulum sayfası yalnızca anahtarı taşıyan bağlantıyla açılır, bu nedenle panel adresini bilen biri hesabı yine de oluşturamaz. Bağlantıyı kendinize saklayın ve hesabı hemen oluşturun. Bağlantıyı kaybederseniz SSH ile giriş yapın ve `mpn web setup-link` komutunu çalıştırın.
:::

## Güncelleme

1.2.0 sürümünden itibaren güncellemeyi panelin içinden yaparsınız: ana menüde **Güncelle**'ye, ardından **Güncellemeleri denetle**'ye ve sonra **Güncelle**'ye tıklayın. Terminalden şunu çalıştırın:

```bash
mpn update -apply
```

Panel, bir sürümü yalnızca imzası programa gömülü anahtarla eşleştiğinde kurar, böylece yolda değiştirilmiş bir dosya reddedilir. Çalışan program `/usr/local/bin/mpn.prev` olarak saklanır ve güncellemeden sonra panel yanıt vermezse geri konur. Panel güncelleme sırasında yeniden başlar; yaklaşık bir dakika sonra sayfayı yeniden yükleyin.

1.1.x veya daha eski bir sürümdeki sunucuda bu komut henüz yoktur: kurulum komutunu bir kez daha çalıştırın. Kurulum programı en son sürümü indirir, `mpn` ve `mpn-cloud` programlarını değiştirir ve yapılandırmayı güncellemek için `mpn panel migrate` komutunu çalıştırır. Web siteleri, veritabanları ve yönetici hesabı korunur.

## Kaldırma

1.2.7 sürümünden itibaren **Güncelle** sayfasını açın ve **Kaldır**'ı seçin. Bir mod seçin ve onaylamak için sunucunun ana makine adını yazın:

- **Önce yedekle:** paneli ve yönettiği bileşenleri kaldırmadan önce her web sitesini yedekleme imzalama anahtarıyla birlikte `/root/mpn-backups-<time>` içine yedekler. Yedekleme başarısız olursa kaldırma, silme işleminden önce durur.
- **Her şeyi sil:** paneli ve yönettiği bileşenleri bu yedekleri oluşturmadan kaldırır.

Bu, tek bir web sitesinin veya servisin kaldırılması değil, sunucu genelinde bir kaldırmadır. Önemli yedekleri önceden VPS'in dışına kopyalayın. Kaldırma sırasında panel kullanılamaz hale gelir.

Hiçbir şeyi değiştirmeden planı SSH üzerinden incelemek için:

```sh
sudo mpn uninstall -mode backup
```

Planı yalnızca gözden geçirdikten sonra, `-confirm YOUR_HOSTNAME -apply` ekleyerek çalıştırın ve `YOUR_HOSTNAME` yerine sunucunun gerçek ana makine adını yazın. `all` modu yedekleme adımını atlar.
