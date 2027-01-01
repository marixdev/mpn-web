---
title: SSH/SFTP
description: SSH/SFTP girişini etkinleştirin, parolayı sıfırlayın ve panelin anahtarını geri yükleyin.
---

:::note
Alpine tam bellek profili (nominal 512 MiB veya üzeri), yerel PHP 8.3–8.5 ve Nginx ile WordPress yöneticisini ve tek tıklamayla PHP uygulamalarını (WordPress, Laravel, CodeIgniter, CakePHP, Yii, phpBB) destekler. Composer tabanlı uygulamalar için 1 GiB önerilir. Bu yükleyiciler kaynaktan derlenmiş eski PHP ve Apache hibrit modunu desteklemez. SSH/SFTP site bazında ayrı açılır.
:::

SSH/SFTP, [Overview](/websites/overview-tab/) sekmesindeki bir karttır; kendi başına bir sekme değildir. Eski adres `/sites/<name>/ssh` hâlâ çalışır ve Overview sayfasına yönlendirir.

Dosya yüklemek ve web sitesini komut satırından ya da SFTP yazılımıyla yönetmek için kullanın.

## Bağlantı bilgileri

Kart **Host**, **Port**, **Account** ve **State** (On / Off) bilgilerini gösterir. Değerini kopyalamak için bir alana tıklayın.

## Girişi etkinleştirme

**Enable login** düğmesine tıklayın. Panel rastgele bir parola oluşturur ve bunu sonuç sayfasında **yalnızca bir kez** gösterir. Panel parolayı hiçbir yerde saklamaz, bu yüzden hemen kopyalayın.

## Parolayı sıfırlama

**Reset password**, eski parolanın çalışmasını hemen durdurur. SFTP yazılımı ve hesabı kullanan herkes yeni parolayı girmelidir; yeni parola da yalnızca bir kez gösterilir.

## Girişi devre dışı bırakma

**Disable login** parolayı=[REDACTED_PASSWORD] kilitler; hesap artık SSH veya SFTP üzerinden oturum açamaz. Web sitesi çalışmaya devam eder. Girişi yeniden etkinleştirmek yeni bir parola oluşturur.

Giriş kapalıyken [Terminal](/websites/terminal/) ve panelin dosya yöneticisi de kullanılamaz.

## Panelin anahtarı

Terminal ve dosya yöneticisi ayrı bir anahtarla oturum açar, bu nedenle yukarıdaki parolaya ihtiyaç duymaz. Anahtar üç durumdan birini gösterir:

- **Can sign in**: normal durum.
- **Cannot sign in, restore it**: **Restore key** düğmesine tıklayın, panel anahtarı yeniden yükler.
- **Not checked**.
