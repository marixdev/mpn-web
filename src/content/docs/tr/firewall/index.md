---
title: Güvenlik Duvarı
description: Gelen trafiği denetleyin ve tek tek IP adreslerini veya ağları engelleyin.
---

![Güvenlik Duvarı sayfası](../../../../assets/screenshots/tr/firewall.png)

**Güvenlik Duvarı** sayfası, izin verdikleriniz dışında sunucuya gelen tüm bağlantıları engeller. Panel nftables kullanır.

## Her zaman açık

**SSH** bağlantı noktası ile **panel** bağlantı noktası (phpMyAdmin ile birlikte) her zaman açıktır ve silinemez; böylece kendinizi dışarıda bırakamazsınız. Bu bağlantı noktaları, kurallar her yüklendiğinde sshd ve nginx yapılandırmasından okunur. Bu nedenle sağlayıcınızın ayarladığı 22 dışındaki bir SSH bağlantı noktası baştan açıktır.

## Hizmet bağlantı noktaları

**Hizmet bağlantı noktaları** kartı; SSH, panel, phpMyAdmin veya webmail hizmetini başka bir bağlantı noktasına taşır. Hizmetin yanına yeni bağlantı noktasını yazın ve **Değiştir**'e tıklayın. Güvenlik duvarı kuralları ve fail2ban jail'leri bu değişikliği takip eder.

SSH ve panel iki adımda değişir, böylece yanlış bir bağlantı noktası sizi dışarıda bırakmaz:

1. Yeni bağlantı noktası eskisinin yanında açılır. İkisi de çalışır.
2. Yeni bağlantı noktasını kontrol edin. SSH için bu bağlantı noktasından yeni bir SSH oturumu açın; açık oturumlar açık kalır. Panel için **Paneli … bağlantı noktasında aç**'a tıklayın.
3. Eski bağlantı noktasını kapatın: SSH için **Çalışıyor, … bağlantı noktasını kapat**, panel için yeni bağlantı noktasında açılan panel sayfasındaki **… bağlantı noktasını kapat**. **İptal et, eski bağlantı noktasını koru** işlemi geri alır.

10 dakika boyunca hiçbir işlem yapılmazsa yalnızca eski bağlantı noktası geri yüklenir.

phpMyAdmin ve webmail tek adımda değişir. Paneli taşımak bunların bağlantı noktalarını korur. Webmail kapalıyken ayarlanan bir webmail bağlantı noktası, webmail açıldığında kullanılır. Panelin alan adı üzerinden (`/pma/`, `/webmail/`) erişirken bağlantı noktasının önemi yoktur.

| Hizmet | İzin verilen bağlantı noktaları |
|---|---|
| SSH | 1 – 65535 |
| Panel, phpMyAdmin, webmail | 1024 – 65535 |

Web siteleri (80, 443), posta, MySQL, PHP-FPM, başka bir hizmet, bir Node.js veya Python sitesi ya da başka herhangi bir program tarafından kullanılan bağlantı noktaları reddedilir.

:::caution
Sağlayıcınızın kendi güvenlik duvarı varsa (güvenlik grubu, bulut güvenlik duvarı), değişiklikten önce yeni bağlantı noktasını orada açın. Panel o güvenlik duvarını değiştiremez.
:::

Aynı işlem SSH üzerinden de yapılabilir; panele ulaşılamadığında işe yarar:

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # or: mpn port cancel -service ssh -apply
```

SSH bağlantı noktası `/etc/ssh/sshd_config.d/00-mpn-port.conf` dosyasında değiştirilir. Diğer dosyalardaki `Port` satırları yorum satırına çevrilir ve özgün dosyalar `/var/backups/mpn-ssh-port` içinde saklanır. `sshd -t` sonucu reddederse tüm dosyalar eski haline getirilir. `ListenAddress` satırı kendi bağlantı noktasını belirten bir yapılandırma değiştirilmez; onu elle değiştirin.

## Açma

**Güvenlik duvarını etkinleştir**'e tıklayın. İlk seferde panel, eksikse nftables'ı kurar ve 80 ile 443 (web siteleri) bağlantı noktalarını, ayrıca SSH ve panel bağlantı noktalarını açar. Sunucu İnternet'e normal şekilde erişmeye devam eder.

**Güvenlik duvarını devre dışı bırak** kuralları saklar, yalnızca uygulamayı durdurur. Makinede ufw çalışıyorsa önce onu kapatın: iki güvenlik duvarı birlikte çalışırsa kuralların sonucu öngörülemez olur. AlmaLinux, Rocky Linux ve CentOS Stream'de yükleyici firewalld'yi zaten kapatmıştır.

## Kural ekleme

| Alan | Anlamı |
|---|---|
| **Eylem** | İzin ver veya Engelle |
| **Protokol** | TCP, UDP veya her ikisi |
| **Bağlantı noktası** | Bir bağlantı noktası (`443`), bir aralık (`8000-8100`) veya tüm bağlantı noktaları için boş |
| **Kaynak adres** | Tek bir IP (`203.0.113.7`) veya bir ağ (`203.0.113.0/24`); tüm adresler için boş |
| **Not** | İsteğe bağlı |

Ekle düğmesinin yanında gösterilen bir en fazla kural sayısı vardır.

## Adres engelleme

**Adres engelle** bölümü, bir IP'yi veya ağı tüm sunucudan engeller; örneğin parola tahmin etmeye çalışan bir adres.

:::note
Sayfa, mevcut IP adresinizi gösterir. Bu adresi SSH'den veya panelden engelleyecek bir kural reddedilir.
:::
