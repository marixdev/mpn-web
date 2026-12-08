---
title: Cron
description: "Bir web sitesi için, sitenin kendi Linux hesabı altında çalışan cron işleriyle yinelenen komutları zamanlayın."
---

**Cron** sekmesi, bir web sitesinin zamanlanmış işlerini yönetir. Her iş, web sitesinin kendi sistem hesabı olarak çalışır, bu nedenle başka bir web sitesinin dosyalarına dokunamaz.

## İş listesi

Tablo, her işi dört sütunla listeler:

- **Runs**: Zamanlamanın okunabilir biçimi; farklıysa ham cron ifadesi de gösterilir.
- **Command**: Çalıştırılacak komut.
- **State**: On veya Off.
- **Actions**: **Pause** / **Resume** ve **Delete**.

Duraklatma, işi korur ancak çalışmasını durdurur; bu, geçici olarak kapatmak için kullanışlıdır.

## İş ekleme

1. **Runs** bölümünde hazır bir zamanlama seçin (varsayılan her gün saat 03:00'tür).
2. Özel bir zamanlama için **Or a custom schedule** alanını, boşluklarla ayrılmış beş alanla doldurun: `minute hour day month weekday`, örneğin `*/10 8-18 * * 1-5`. Bu alanda içerik olduğunda, soldaki hazır zamanlamanın yerine geçer.
3. **Command** alanını girin, ardından **Add** düğmesine tıklayın.

Her web sitesi için izin verilen en fazla iş sayısı vardır ve Add düğmesinin yanında gösterilir.

## Komutu yazma

- Komut, web sitesinin ana dizini çalışma dizini olacak şekilde `/bin/sh` üzerinden çalışır.
- Tam yollar kullanın, örneğin `php8.4 /home/<website-name>/htdocs/cron.php`.
- Çıktı atılır. Saklamak için komutun sonuna `>> ~/cron.log 2>&1` ekleyin.

:::tip
WordPress için yerleşik `WP_CRON` özelliğini devre dışı bırakın ve `wp-cron.php` dosyasını buradan sabit bir zamanlamayla çağırın; böylece zamanlanmış görevler ziyaretçi trafiğine bağlı kalmaz.
:::
