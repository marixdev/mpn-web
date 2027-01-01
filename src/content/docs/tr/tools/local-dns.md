---
title: Yerel DNS
description: BIND9 ile yetkili DNS bölgelerini yönetin ve ikincil VPS bağlayın.
---

## 1.5.0 desteği ve sınırları

- Yedekler WAL ile tutarlı SQLite anlık görüntüleri içerir; mevcut ID üzerine yazılmaz. Alpine DNS Agent ayrı OpenRC hizmetidir; yetkili DNS TCP ve UDP 53 gerektirir.

Yerel DNS, Mini Panel **1.4.0** sürümünden itibaren kullanılabilir ve varsayılan olarak kapalıdır. Yönetici olarak **DNS → Local DNS** bölümünü açıp VPS’nizde BIND9 ile yetkili DNS hizmeti sunabilirsiniz. Cloudflare’da barındırılmaya devam eden bölgeler için **DNS → Cloudflare** bölümünü kullanın. [Cloudflare DNS](/tr/tools/cloudflare-dns/).

## Birincil sunucuyu yapılandırma

**Sistem gereksinimleri (v1.4.1 ve sonrası):** Birincil DNS sunucusu Debian ve Ubuntu (APT) ile AlmaLinux, Rocky Linux, CentOS Stream ve RHEL (DNF) sistemlerini destekler. Mini Panel yerel BIND9 paketlerini kurar ve RPM sistemlerinde hizmetin SELinux etiketlerini yapılandırır. v1.4.0 sürümünde RPM sistemleri yalnızca ikincil DNS Agent olarak desteklenir; birincil olarak kullanmadan önce güncelleyin.

![Yerel DNS](../../../../assets/screenshots/tr/local-dns.webp)

1. **Yerel DNS’yi başlat** düğmesini seçin. Mini Panel gerektiğinde desteklenen APT ve DNF sistemlerine BIND9’u kurar. Başka bir hizmet 53 numaralı bağlantı noktasını kullanıyorsa Yerel DNS’i etkinleştirmeden önce bu hizmeti taşıyın.
2. **Bölge oluştur → Birincil bölge** seçeneğini seçin, alan adını ve ad sunucusunu girin, kayıt eklemek için **Yönet** bölümünü açın. Alan adının kendisi için `@`, alt alan adı için `www` gibi bir ad kullanın.
3. Sunucunun ve VPS sağlayıcısının güvenlik duvarlarında gelen UDP ve TCP 53 bağlantı noktasına izin verin.

## DNS Agent’ı ayrı bir ikincil VPS’ye kurma

![Yerel DNS — DNS Agent](../../../../assets/screenshots/tr/local-dns-agents.webp)

1. Birincil sunucuda **DNS → Local DNS → İkincil sunucular** bölümünü açın. İkincil VPS’nin IP adresini, root SSH hesabını ve parolasını girip **Install and connect** (Kur ve bağlan) seçeneğini seçin.
2. Gösterilen SSH parmak izini ikincil VPS konsolundan bağımsız olarak aldığınız değerle karşılaştırın. Yalnızca eşleşiyorsa onaylayın ve ilerlemeyi izlemek için sayfayı açık tutun.
3. Birincil, ikincil VPS’nin TCP 22 bağlantı noktasına erişebilmelidir. Root SSH hesabı parolalı girişe izin vermelidir. Birincilin giden SSH IP’si bölge aktarımı için uygun değilse **Birincil sunucu IP’si** bölümünü açıp ikincilin erişebildiği adresi girin.
4. Agent çalışmaya başlayınca birincil bölgeyi açın ve **Ad sunucuları ve bölge aktarımı** bölümüne gidin. İkincil ad sunucusunu belirtin, kayıtlı IP’sini seçin, kaydedin ve **Eşitlemeyi doğrula** seçeneğini seçin. Eşleşen SOA seri numaraları aynı bölge sürümünün sunulduğunu gösterir.

İkincil VPS’ye yalnızca bağımsız DNS Agent gerekir; Mini Panel web arayüzüne gerek yoktur. Debian, Ubuntu ve DNF kullanan Enterprise Linux sistemleri desteklenir. **Bölge oluştur → İkincil bölge** mevcut Mini Panel sunucusunu bölge alacak şekilde yapılandırır; başka bir VPS için **İkincil sunucular** bölümünü kullanın.

SSH anahtarı kullanıyorsanız veya root parolalı girişi kapalıysa **Manual setup** (Elle kurulum) bölümünü açın. Agent’ı [1.4.1 sürümünden](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1) indirin, sağlama toplamını imzalı manifestle doğrulayın ve [elle kayıt kılavuzunu](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent) izleyin.

## Alan adını delege etme

Kayıt kuruluşunda delegasyonu değiştirmeden önce iki ad sunucusunu da doğrudan UDP ve TCP ile test edin. Ad sunucuları delege edilen alan adının içindeyse kayıt kuruluşunda glue kayıtları oluşturun. Mini Panel’de kaydedilen kayıtlar Yerel DNS’i günceller; genel DNS mevcut delege edilmiş ad sunucularını kullanır.
