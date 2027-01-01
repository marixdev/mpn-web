---
title: Mga serbisyo sa background
description: Panatilihing tumatakbo sa ilalim ng systemd ang pangmatagalang program ng isang website, gaya ng queue worker o scheduler, bilang sariling account ng website.
---

:::note
Ang systemd background services, raw vHost at mga gabay sa systemd logs ay para sa Debian/Ubuntu at EL, hindi Alpine. Gamitin ang available website logs sa Alpine. Global administrator lang ang maaaring mag-edit ng raw vHost.
:::

![Ang tab na Background](../../../../assets/screenshots/fil/site-background.png)

Ang tab na **Background** ay nagdaragdag ng mga program na pinananatiling tumatakbo ng systemd para sa website, gaya ng queue worker (`php artisan queue:work`), scheduler o maliit na Node.js server. Gamitin ang [Cron](/websites/cron/) para sa mga trabahong tumatakbo ayon sa iskedyul at pagkatapos ay humihinto.

Tumatakbo ang program bilang sariling account ng website, hindi kailanman bilang root. Kapag huminto ito, muli itong sinisimulan ng systemd.

## Pagdaragdag ng serbisyo

1. Maglagay ng **Name** para sa serbisyo.
2. Itakda ang **Memory limit**: `0` para sa default ng server na ito (tingnan ang [Memory share](#memory-share)), o sa pagitan ng 32 at 4096 MB.
3. Ilagay ang **Arguments**. Ang unang argument ay ang script, kaugnay ng folder ng website. Idinaragdag ng panel ang runtime sa unahan: PHP, Node.js o ang python ng website. Halimbawa, sa isang Laravel site, ang `artisan queue:work --tries=3` ay nagpapatakbo ng `php artisan queue:work --tries=3`.
4. Iwanang naka-tick ang **Start it now and keep it running** para simulan ito agad.
5. I-click ang **Add**.

Lagyan ng panipi ang argument na may espasyo. Hindi pinapayagan ang mga shell character gaya ng `` ; | & $ ` ( ) { } < > ``, dahil direktang ipinapasa ang mga argument sa program nang walang shell.

Ang mga user na may role na **Manage** o **Full** sa website ay maaaring magdagdag at magbago ng mga background service nito. Tingnan ang [Users](/users/).

## Memory share

Lahat ng background service ng lahat ng website ay nagbabahagi ng iisang systemd slice, ang `mpn-bg.slice`. Bilang default, ang pinagsamang memory limit nito ay 40% ng RAM ng server. Ito ay iisang limitasyon para sa buong server, hindi 40% bawat website o bawat serbisyo.

**Tumatakbo sa labas ng slice na ito ang MariaDB/MySQL, PHP-FPM, nginx, ang panel at ang mga pangunahing Node.js/Python web process.** Ang 40% ay ppinakamataas na limitasyon, hindi memoryang inilaan nang maaga. Ang natitirang 60% ay hindi nakareserba o garantisado para sa ibang mga serbisyo. Maaari pa ring maubusan ng memory ang 1 GB na server kung mas malaki ang kailangan ng pinagsamang workload kaysa sa mayroon ito.

Ang serbisyong may **Memory limit** na nakatakda sa `0` ay gumagamit ng default ng server: isang-kapat ng ibinabahaging limitasyon, na may minimum na 32 MB. Ipinapakita ito ng tab bilang "(default)". Hindi nilalampasan ng tahasang limitasyon bawat serbisyo ang pinagsamang limitasyon. Bago maabot ang pinagsamang hard limit, nagpapataw ng memory pressure ang `MemoryHigh`; kung hindi mabawi ang memory sa hard limit, maaaring tapusin ng kernel ang mga process sa loob ng slice. Maaaring i-restart ng systemd ang mga ito ayon sa restart policy ng serbisyo.

Hiwalay na kino-configure ang mga setting ng database buffer at koneksyon, ang on-demand na mga worker ng PHP-FPM at ang maximum na bilang ng child nito. Ang mga setting na ito ay hindi hard limit sa kabuuang memoryang ginagamit ng database at PHP. Nag-uulat ng mga problema ang mga alerto ng Telegram; hindi sila nagpapatupad ng memory limit at hindi nila pinipigilan ang out-of-memory na pangyayari.

### Pagsilip at pagbabago ng limitasyon

Sa pamamagitan ng SSH, bilang root, ipakita ang kasalukuyang share:

```sh
mpn bg limit
```

Halimbawa, para ibaba ang pinagsamang limitasyon sa 20% ng RAM ng server:

```sh
mpn bg limit -percent 20 -apply
```

Ang tinatanggap na saklaw ay 10–90%. Ang halimbawa ay hindi napatunayang rekomendasyon para sa bawat 1 GB na server. Piliin ang limitasyon batay sa memoryang kailangan ng operating system, mga website, database at iba pang serbisyo sa ilalim ng kinatawang workload; maaaring pahintuin ng mas mababang limitasyon ang worker na nangangailangan ng mas maraming memory.

### Pag-update ng mga umiiral na serbisyo

Pagkatapos mag-update sa 1.2.6, muling buuin ang mga serbisyong isinulat ng mas lumang bersyon para sumali ang mga ito sa slice at matanggap ang mga naaangkop na limitasyon:

```sh
mpn bg sync -all -apply
```

Kung walang `-apply`, ipi-print lang ng command ang plano at walang babaguhin. Ang mga serbisyong may tahasang memory limit ay pinananatili ang setting na iyon at sakop din ng ibinabahaging limitasyon.

Simula sa 1.2.7, kasama rin sa pool na ito ang mga Redis at Memcached instance bawat site. Ang memorya nila ay binibilang sa iisang pinagsamang cap; ang PostgreSQL, tulad ng MariaDB/MySQL at PHP-FPM, ay nasa labas nito.
