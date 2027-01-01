---
title: Yedekler
description: Gecelik ve manuel yedekler, kaç kopyanın saklandığı, geri yükleme ve yedekleri sunucudan Google Drive, S3, B2, SFTP ve 50 diğer depolama sağlayıcısına kopyalama.
---

## 1.5.0 desteği ve sınırları

- Yedekler WAL ile tutarlı SQLite anlık görüntüleri içerir; mevcut ID üzerine yazılmaz. Alpine DNS Agent ayrı OpenRC hizmetidir; yetkili DNS TCP ve UDP 53 gerektirir.

**Yedekler** sekmesi, bir web sitesinin dosyalarının ve veritabanlarının yedeklerini yönetir.

## Otomatik yedekler

Her gece yaklaşık 03:30'da her web sitesinin yedeği alınır. Yedekler bu sunucuda (`/var/backups/mpn`) bulunur, bu yüzden **sunucu kaybedilirse sizi korumaz**. Aşağıdaki [sunucu dışı yedeklemeyi](#off-site-backup) açın.

## Saklanacak yedekler

**Saklanacak yedekler** kartı, web sitesinin en yeni yedeklerinden kaç tanesinin saklanacağını belirler (1 ile 365 arasında). Siz değiştirene kadar değer 7'dir.

- Gecelik yedek, **Yedekle** ile alınan yedek ve sunucu dışı depolamaya yapılan kopya, bu sayı kadar yedek saklar.
- Daha küçük bir sayı, web sitesinin eski yedeklerini hemen siler.
- Her web sitesinin kendi sayısı vardır.

SSH üzerinden: `mpn backup keep -site NAME -n 3 -apply` (`-n` olmadan mevcut sayıyı gösterir).

## Bu sunucuda saklananlar

Bir web sitesi için [sunucu dışı yedekleme](#off-site-backup) açıkken, kartta ayrıca **Bu sunucuda saklananlar** bulunur; değeri 0 ile yukarıdaki sayı arasındadır. Bunu aşan yedekler sunucudan silinir, ancak yalnızca her birinin depolamadaki kopyası tamamen doğrulandıktan sonra; doğrulanamayan yedek kalır. Depolama yine de tam sayıyı saklar.

- Sayıyı kaydetmek hemen bir kopyalama başlatır, bu nedenle eski yedekler bir sonraki geceyi beklemeden birkaç dakika içinde silinir. Sayfa kendiliğinden yenilenmez: sayfayı yeniden yükleyin.
- 0, sunucuda bir kopyalamanın sürdüğü süreden daha uzun hiçbir yedek tutmaz. Kopyalaması başarısız olan yedek sunucuda kalır.
- Bir kopyalama zaten çalışıyorsa sayı kaydedilir ve eski yedekler bir sonraki kopyalamadan sonra silinir.

SSH üzerinden: `mpn backup local -site NAME -n 2 -apply` (`-n` olmadan mevcut sayıyı gösterir). Yalnızca sunucu dışı kopyalaması açık olan web sitesi için çalışır.

## Yedek listesi

Her satır **Zaman**, **Durum** (Tamamlandı / Eksik / Okunamıyor), **İçerik** (Dosyalar, Veritabanı) ve **Boyut** bilgilerini gösterir.

## Şimdi yedekle

Örneğin WordPress'i güncellemeden önce elle kopya oluşturmak için **Şimdi yedekle** bölümünde **Yedekle**'ye tıklayın.

## Geri yükleme

İstediğiniz kopyada **Geri yükle**'ye tıklayın, ardından dosyaları, veritabanını veya her ikisini seçin.

:::caution
Geri yükleme, sunucudaki eşleşen dosyaları ve veritabanı tablolarını yedeklenmiş sürümlerle değiştirir. Yedekten sonra oluşturulan dosyalar ve tablolar kalır. Mevcut durum önemliyse önce yeni bir yedek alın.
:::

## Sunucu dışı yedekleme

Her gecelik yedekten sonra yeni kopya seçtiğiniz depolamaya gönderilir; böylece yedekler sunucu arızasından kurtulur. Bağlantı tüm web siteleri tarafından paylaşılır; her web sitesi kopyalamayı ayrı ayrı açar veya kapatır.

### Depolama sağlayıcıları

**Depolamayı seçin** listesinde bir arama kutusu vardır. Şunları sunar:

| Depolama | Gerekenler |
|---|---|
| **Google Drive** | Google Cloud Console'dan bir Client ID ve Client secret. Bkz. [Google Drive](#google-drive). |
| **Google Drive (rclone token)** | Bilgisayarınızda `rclone authorize "drive"` ile alınan bir token. Bkz. [Token alma](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, diğer S3) | Access key ID, secret access key, bucket; endpoint ve bölge sağlayıcıya bağlıdır. Cloudflare R2 için endpoint `https://<account id>.r2.cloudflarestorage.com` biçimindedir. |
| **Backblaze B2** | Key ID ve application key, ideal olarak tek bir bucket ile sınırlı. Bucket mevcut olmalıdır. |
| **SFTP** | Sunucu, port, kullanıcı, parola veya parolasız özel anahtar ve `ssh-ed25519 AAAA…` biçiminde **ana bilgisayar anahtarı** (güvenilir bir makinede `ssh-keyscan -t ed25519 <host>` ile alın). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | WebDAV adresi ve bir hesap. Nextcloud için adres `https://<host>/remote.php/dav/files/<user>/` biçimindedir; uygulama parolası kullanın. |
| **FTP** | Sunucu, port, kullanıcı, parola. TLS (FTPS) varsayılan olarak açıktır; yalnızca FTP sunucusu desteklemiyorsa kapatın, çünkü parola ve veriler ağ üzerinden şifresiz geçer. |

Listede ayrıca rclone'un desteklediği diğer depolamalar bulunur. Alanları rclone'un kendi seçenekleridir ve İngilizcedir.

- **Tarayıcı üzerinden oturum açma** ([Bir depolamada oturum açma](#signing-in-to-a-storage) bölümüne bakın): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Anahtarlar, hesap veya adres**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (ve Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (Windows paylaşımı, NAS), Hadoop HDFS.

### Bağlanma

1. **Yedekler** sekmesinde, **Sunucu dışı yedekleme** kartında, **Depolamayı seçin** altından bir tür seçin ve alanları doldurun. **Depolamadaki klasör** isteğe bağlıdır; yedekleri `server1` gibi kendilerine ait bir klasöre koyar.
2. **Bağlan ve test et**'e tıklayın. Panel küçük bir dosya yazar, geri okur ve siler; bağlantı yalnızca üç adım da çalışırsa kaydedilir. Aksi halde hangi adımın başarısız olduğunu söyler ve hiçbir şey kaydetmez.
3. Her web sitesi için **Kopyalamayı etkinleştir**'e tıklayın. Ayrıca arka planda bir kopyalama çalıştırmak için **Şimdi kopyala**'ya da tıklayabilirsiniz.

Yedekler `mpn-backups/<website>/<time>/` altında saklanır. Depolama, web sitesinin [Saklanacak yedekler](#backups-to-keep) ayarı kadar kopya tutar ve daha eskilerini siler. Yarıda kesilen bir kopyalama, bir sonraki sefer eksik kalanlarla devam eder.

### Bir depolamada oturum açma

Tarayıcı üzerinden oturum açan depolamalar için (Google Drive, OneDrive, Dropbox, Box, pCloud ve yukarıdaki listedeki diğerleri), depolamayı seçin ve **… için oturum aç**'a tıklayın. Bilgisayarınıza hiçbir şey yüklemeniz gerekmez.

1. Panelin gösterdiği bağlantıya tıklayın ve erişime izin verin.
2. Depolama ardından bir kod gösterir veya tarayıcı ulaşılamayan bir sayfa gösterir (`localhost:53682`). Bu beklenen bir durumdur. Kodu veya adres çubuğundaki adresin tamamını kopyalayın.
3. Panele yapıştırın ve **Bağlan**'a tıklayın. Panel depolamayı küçük bir dosyayla test eder.

Oturum açma işlemi panelin gösterdiği zamana kadar tamamlanabilir ve iptal edilebilir. **Kendi uygulamanızı kullanın** seçeneği kendi client ID ve secret değerlerinizi alır. Bu olmadan oturum açma, tüm rclone kullanıcılarının paylaştığı ve sağlayıcının yavaşlatabileceği rclone uygulamasını kullanır.

Bu bir depolama için çalışmazsa, aşağıda anlatıldığı gibi kendi bilgisayarınızda bir token oluşturun ve yapıştırın.

### rclone authorize ile token alma

Çoğu kişi için yukarıdaki oturum açma yeterlidir. Tercih ederseniz veya oturum açma çalışmazsa token kullanın. Tarayıcı üzerinden oturum açan depolamalar (token'lı Google Drive, OneDrive, Dropbox, Box, pCloud…), [rclone](https://rclone.org/downloads/) ile kendi bilgisayarınızda oluşturulan bir token gerektirir. Sunucuya hiçbir şey yüklemeniz gerekmez.

Aşağıdaki komutlar `drive` (Google Drive) kullanır. Diğer depolamalar için onun türünü yazın:

| Depolama | Tür |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. Bilgisayarınız için rclone'u indirin ve açın.**

| Sistem | İndirme |
|---|---|
| Windows (64 bit) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64 bit) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64 bit) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Açılan klasörde bir terminal açın ve rclone authorize komutunu çalıştırın.**

- **Windows**: `rclone.exe` dosyasının bulunduğu klasörü açın, adres çubuğuna tıklayın, `cmd` yazın ve Enter'a basın. Bu klasörde bir Komut İstemi açılır. Şunu çalıştırın:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: Terminal'de klasöre gidin (`cd ` yazın, klasörü pencereye sürükleyin, Enter'a basın). İlk seferde indirme karantinasını kaldırın, ardından rclone'u çalıştırın:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: Bir terminalde, açılan klasörde:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Homebrew (macOS) veya bir paket yöneticisiyle rclone'u bunun yerine kurabilir (`brew install rclone` veya `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) ve `rclone authorize "drive"` komutunu herhangi bir yerde çalıştırabilirsiniz.

**3. Tarayıcıda erişime izin verin.**

rclone tarayıcınızı açar. Yedekleri tutacak hesapta oturum açın ve **Allow**'a tıklayın. Tarayıcı ardından `http://127.0.0.1:53682/` adresinde *Success!* gösterir. Tarayıcı açılmazsa, terminaldeki `http://127.0.0.1:53682/auth?state=[REDACTED_PARAM] bağlantısını aynı bilgisayardaki bir tarayıcıya kopyalayın. Token yazdırılana kadar terminali açık tutun.

**4. Token'ı kopyalayın.**

Terminal şunu yazdırır:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

`{` ile `}` arasındaki JSON'u kopyalayın. Ok içeren satırlarla birlikte kopyalamak da işe yarar: panel onları kaldırır.

**5. Panele yapıştırın.**

**Depolamayı seçin** içinde **Google Drive (rclone token)** seçeneğini açın, JSON'u **OAuth Access Token as a JSON blob** (`token` alanı) içine yapıştırın, diğer alanları boş bırakın ve **Bağlan ve test et**'e tıklayın.

:::note
- **Google Application Client Id** ve **Client Secret** alanlarını boş bırakmak rclone'un paylaşılan anahtarını kullanır. Çalışır, ancak Google tüm rclone kullanıcılarının toplam hızını sınırlar, bu yüzden büyük yedekler yavaş olabilir. Tam hız için [kendi client ID'nizi oluşturun](https://rclone.org/drive/#making-your-own-client-id) ve `rclone authorize "drive" "<client id>" "<client secret>"` komutunu çalıştırın, ardından aynı ID ve secret değerlerini panele girin.
- `rclone authorize "drive"` ile alınan token tüm Drive'a erişim verir. Panelin yalnızca kendi dosyalarını görmesini istiyorsanız bunun yerine [kendi OAuth istemcinizi](#google-drive) kullanın.
- Token, hesabın anahtarıdır. Kimseye göndermeyin; panel onu yalnızca root'un okuyabildiği bir dosyada saklar.
:::

### Google Drive

Google Drive'ı bağlamanın iki yolu vardır:

- **Token ile** (yukarıda): en hızlısı, Google tarafında kurulum gerektirmez.
- **Kendi OAuth istemcinizle**: panel yalnızca `drive.file` kapsamını ister, bu yüzden yalnızca kendi oluşturduğu dosyaları görür.

Kendi OAuth istemciniz için:

1. [Google Cloud Console](https://console.cloud.google.com/) içinde bir proje oluşturun (veya birini seçin).
2. **APIs & Services → Library**: **Google Drive API**'yi arayın ve **Enable**'a tıklayın.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): **External**'ı seçin, uygulama adını ve e-postanızı girin, **Audience** altında Google hesabınızı **Test user** olarak ekleyin (veya **Publish app**'e tıklayın).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, tür **TVs and Limited Input devices**. **Client ID** ve **Client secret** değerlerini kopyalayın.
5. Panelde **Google Drive**'ı açın ("rclone token" olanı değil), ikisini de girin ve **Google Drive'ı bağla**'ya tıklayın.
6. Gösterilen adresi açın, Google'da oturum açın ve kodu girin, ardından geri dönüp **Erişime izin verdim**'e tıklayın.

:::note
Uygulama **Testing** durumundayken Google oturumu 7 gün sonra sonlandırır ve kopyalama, yeniden bağlanmanızı isteyen bir mesajla durur. Bunu önlemek için uygulamayı yayınlayın (3. adım); yalnızca sizin kullandığınız bir uygulamayı Google'ın doğrulaması gerekmez.
:::

### Sunucu dışı depolamadan geri yükleme

Web sitesinin kopyalarını listelemek için **Depolamadaki yedekleri görüntüle**'ye tıklayın, ardından ihtiyacınız olanda **Sunucuya indir**'e tıklayın. İndirme arka planda çalışır. Panel her dosyayı kontrol eder ve yalnızca bu makine tarafından imzalanmış bir yedeği kabul eder (aşağıya bakın). İndirildikten sonra, sekmenin üstündeki listeden diğer yedekler gibi geri yükleyin.

### Yedek imzaları

1.2.0 sürümünden itibaren her yedeğin MANIFEST dosyası her dosyanın SHA-256 değerini ve makinenin kendi anahtarıyla (`/etc/mpn/backup.key`, yalnızca root okuyabilir) oluşturulmuş bir HMAC imzasını kaydeder. Depolamayı değiştirebilen biri yine de sunucunuza sahte bir yedek yerleştiremez.

:::caution
1.1.x veya daha eski sürümlerle alınan yedekler imzalı değildir, bu nedenle sunucu dışı depolamadan indirilemez. Sunucudaki kopyalar eskisi gibi geri yüklenir. Yeni bir sunucuya taşınırken, eski kopyaları orada indirmek istiyorsanız `/etc/mpn/backup.key` dosyasını da kopyalayın.
:::

:::note
Yedekler hem veritabanını hem de dosyaları içerir, bu yüzden onları yalnızca güvendiğiniz depolamaya kopyalayın. Depolama kimlik bilgilerini yalnızca root okuyabilir.
:::

**Bağlantıyı kes**, depolama kimlik bilgilerini sunucudan siler (kendi OAuth istemcinizle kullanılan Google Drive için ayrıca Google'daki erişimi iptal eder). Depolamadaki mevcut kopyalar orada kalır. Bu, tüm web siteleri için geçerlidir.

## PostgreSQL veritabanları

1.2.7 sürümünden itibaren site yedekleri PostgreSQL veritabanlarını da `pg_dump` ile dışa aktarır ve `psql` ile geri yükler. Hangi aracın kullanılacağını veritabanının kayıtlı motoru belirler. İlgili veritabanı motorunun kurulu olduğu bir sunucuya geri yükleyin; bu işlem PostgreSQL verilerini MySQL'e veya tersine dönüştürmez.
