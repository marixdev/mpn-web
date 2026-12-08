---
title: E-posta
description: Postfix, Dovecot ve OpenDKIM ile kendi posta sunucunuz; alan adları, posta kutuları ve takma adlar.
---

![The panel's Email page](../../../../assets/screenshots/en/email.png)

**E-posta** sayfası, sunucu genelindeki posta sunucusunu yönetir: web sitelerinizin alan adları için posta alır ve gönderir, posta kutularına ise IMAP üzerinden erişilir. Posta sunucusu yalnızca siz açtığınızda kurulur.

## Posta sunucusunu açma

Etkinleştirildiğinde panel Postfix (alma ve gönderme), Dovecot (posta kutuları, IMAP) ve OpenDKIM (imzalama) bileşenlerini kurar. Bu üç hizmet yaklaşık 40 ila 80 MB RAM kullanır. Kapatmak hizmetleri durdurur ve posta kutularını ile DKIM anahtarlarını korur.

1. **Posta sunucusu adını** girin, örneğin `mail.example.com`.
2. **A** kaydını sunucu IP'sine yönlendirin ve barındırma sağlayıcınızda IP'nin **PTR** (ters DNS) kaydını aynı ada ayarlayın.
3. **Enable mail server** düğmesine tıklayın.

Panel güvenlik duvarı açıksa posta bağlantı noktalarını güvenlik duvarında açar. Birçok VPS sağlayıcısı giden 25 numaralı bağlantı noktasını engeller. Posta dışarı gitmiyorsa bu bağlantı noktasını açmalarını isteyin.

Makinede 25 numaralı bağlantı noktasını Exim, Sendmail veya OpenSMTPD kullanıyorsa önce bunu kaldırın.

## TLS sertifikası

İlk sertifika kendinden imzalıdır, bu nedenle posta uygulamaları uyarı verir. Gerçek kullanımdan önce posta sunucusu adı için **Get Let's Encrypt certificate** düğmesine tıklayın. A kaydının doğru olması ve Nginx'in 80 numaralı bağlantı noktasında çalışıyor olması gerekir. Panel sertifikayı otomatik olarak yeniler.

## Posta alan adları

**Mail domains** bölümünden bir alan adı ekleyin. Panel bir DKIM anahtarı oluşturur ve eklenecek DNS kayıtlarını (MX, SPF, DKIM, DMARC) gösterir. DMARC izleme modunda (`p=none`) başlar.

Alan adı Cloudflare kullanıyorsa [Adding DNS through Cloudflare](/tr/email/cloudflare/) sayfasına bakın.

## Posta kutuları ve takma adlar

Posta kutularını ve takma adları her web sitesinin **Email** sekmesinden de yönetebilirsiniz.

- **Posta kutuları**: ad, 10 ila 128 karakterlik bir parola (panel yalnızca bir karma değer saklar) ve isteğe bağlı bir en büyük boyut.
- **Takma adlar**: bir takma ada gönderilen posta, başka alan adlarındakiler dahil en fazla 20 hedef adrese yönlendirilir.
- Bir alan adını silmek, tüm posta kutularını ve takma adlarını panelden kaldırır. Diskte saklanan postaları da silmek için ek kutucuğu işaretleyin.

### Dosyadan posta kutusu oluşturma

Web sitesinin **Email** sekmesinde, yeni posta kutusu formu düzenlenebilir rastgele bir parolayla başlar. Toplu oluşturma için en fazla 50 posta kutusu içeren ve en büyük boyutu 256 KiB olan tek bir UTF-8 CSV, Excel `.xlsx` veya UTF-8 TXT dosyası yükleyin. CSV'de veya Excel'in ilk sayfasında `address,password,quota_mb` biçimini, TXT'de ise her satıra bir adres yazın. Web sitesinin posta alan adındaki yerel adları veya tam adresleri kullanın. Parolaları otomatik oluşturmak için boş bırakın ve sayfadan ayrılmadan önce oluşturulan parolaları sonuçlardan kopyalayın.

## Posta istemcisi ayarları

- **Gelen (IMAP)**: posta sunucusu adınız, 993 numaralı bağlantı noktası (SSL/TLS).
- **Giden (SMTP)**: 465 (SSL/TLS) veya 587 (STARTTLS) numaralı bağlantı noktası.
- Kullanıcı adı, tam e-posta adresidir.

Sonraki: [Webmail](/tr/email/webmail/).
