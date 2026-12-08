---
title: Mga alerto sa Telegram
description: Makatanggap ng mensahe sa Telegram kapag may problema ang isang server o website, para sa isang makina o marami.
---

![Ang pahina ng Telegram](../../../../assets/screenshots/en/notify.png)

Maaaring magpadala ang Mini Panel ng mensahe sa Telegram kapag may nangyaring mali: huminto ang isang serbisyo, hindi sumasagot ang isang website, napuno ang disk, o may nag-sign in mula sa bagong address. Ang isang panel ang **hub**. Hawak nito ang bot, kinokolekta nito ang mga ulat ng iba mong server (ang mga **agent**), at ipinapadala nito ang mga mensahe para sa lahat ng mga ito sa iisang chat.

Tumatakbo ang mga alerto sa sarili nilang serbisyo, ang `mpn-notify`, kaya patuloy silang gumagana habang nagre-restart o nag-a-update ang panel.

## I-set up ang hub

1. Sa Telegram, ipadala ang `/newbot` kay [@BotFather](https://t.me/BotFather) at sundin ang mga hakbang nito. Bibigyan ka nito ng token.
2. Buksan ang **Telegram** sa menu ng panel. Sa ilalim ng **This machine is the hub**, i-paste ang token, bigyan ng pangalan ang makina at piliin ang wika ng mga mensahe.
3. Ipadala ang `/start` sa iyong bot. Para sa isang grupo, idagdag ang bot sa grupo at ipadala ang `/start` doon.
4. I-reload ang pahina, piliin ang chat at i-click ang **Send the alerts to this chat**. Darating ang isang test message.

Kung isang server lang ang mayroon ka, ito na ang lahat ng kailangan mo.

## Magdagdag ng iba pang server

1. Sa hub, sa ilalim ng **Add a machine**, i-type ang pangalan ng bagong server at ang address ng panel ng hub kung paano ito naaabot ng ibang server (halimbawa `https://203.0.113.10:2610`). I-click ang **Make a pairing code**.
2. Kopyahin ang code. Isang beses lang itong ipinapakita, isang beses lang gumagana at mag-e-expire pagkalipas ng 1 oras.
3. Sa kabilang server, buksan ang **Telegram**, i-paste ang code sa ilalim ng **This machine reports to a hub** at i-click ang **Connect**.

Nag-uulat ang agent bawat minuto. Taglay ng code ang fingerprint ng certificate ng hub, kaya gumagana ang self-signed na certificate at walang ibang server ang makakapagpanggap bilang hub. Dapat maabot ng kabilang server ang port ng panel ng hub sa pamamagitan ng HTTPS.

Inililista ng pahina ng hub ang bawat makina kasama ang CPU, memory, disk, bersyon at huling ulat nito. Binabawbi ng **Remove the machine** ang key nito.

## Ano ang iniuulat

| Uri | Kailan |
| --- | --- |
| Resources | Lampas sa limitasyon ang CPU o memory sa loob ng ilang magkakasunod na minuto (default na 90% sa loob ng 5 minuto), lampas sa limitasyon ang disk (default na 90%) |
| Services | huminto ang nginx, PHP-FPM, ang database, mail o fail2ban |
| Websites | hindi sumasagot ang isang website sa pamamagitan ng nginx, sinusuri tuwing 2 minuto |
| Security | pag-sign in mula sa bagong IP address, maraming bigong pag-sign in, nag-ban ng address ang fail2ban |
| Operations | pumalya o nagtagumpay ang isang backup, malapit nang mag-expire o pumalya sa pag-renew ang isang certificate, may bagong release ng Mini Panel |
| Important changes | ang mga entry na may markang Important sa [activity log](/fil/activity/) |

Dapat makita ang isang problema sa dalawang magkasunod na pagsusuri bago ito ipadala, kaya hindi iniuulat ang maikling pagkagambala. Makakatanggap ka ng isang mensahe kapag nagsimula ito, paalala bawat 30 minuto habang tumatagal ito, at isang mensahe kapag natapos ito.

Itinatakda nang minsanan ang mga limitasyon at uri sa hub sa ilalim ng **What is reported**. Maaaring magkaroon ang bawat makina ng sarili nitong mga patakaran: i-click ang **Edit** sa tabi nito.

## Kapag natahimik ang isang makina

- Ang agent na hindi nag-ulat sa loob ng **3 minuto** ay iuulat bilang nawala, at iuulat muli kapag bumalik ito.
- Kapag ang hub mismo ang down, mapapansin ito ng bawat agent pagkalipas ng 3 minuto at direktang ipapadala ang mga alerto nito sa Telegram, gamit ang bot na ibinahagi ng hub. Kapag sumagot muli ang hub, sasabihin ito ng agent nang isang beses.

## Mga utos ng bot

Ipadala ang `/status` sa bot sa napiling chat para sa buod ng bawat makina. Sa chat na iyon lang sumasagot ang bot.

## Pag-off ng mga alerto

Sa ilalim ng **Turn alerts off**, i-type ang `off` at kumpirmahin. Sa hub, titigil ang bot sa pagpapadala at mabibigo ang mga ulat ng mga agent; mananatili ang listahan ng mga agent. Sa isang agent, titigil ito sa pag-uulat; alisin ito sa hub.

Sa `/etc/mpn/notify.json` lang iniimbak ang token, na mababasa ng root. Nag-iingat ang mga agent ng kopya para sa direktang pagpapadala kapag down ang hub.
