---
title: Webmail
description: E-postaları tarayıcıda okuyun ve gönderin; Email sayfasından veya bir web sitesinin kendi /webmail/ adresinden.
---

Webmail, e-postaları tarayıcıda okumanızı ve göndermenizi sağlar. Tam e-posta adresiniz ve posta kutusu parolanızla oturum açın.

## Sunucu webmail'i

[Email](/tr/email/) sayfasında **Web mail** bölümü, webmail'i tüm makine için açar veya kapatır. Bu, panelin portunun yanında bir portu dinleyen ve panelin sertifikasını kullanan, ayrı ve küçük bir Go programıdır.

- Program, 15 dakika boyunca kimse kullanmazsa kapanır ve biri açtığında yeniden başlar; bu nedenle boştayken RAM kullanmaz.
- İlk seferde panel programı indirir ve kurmadan önce sağlama toplamını doğrular.
- Panel güvenlik duvarı açıkken webmail portu için bir güvenlik duvarı kuralı ekler.
- Webmail panelin portunu ve sertifikasını kullandığı için panelin bu makineye kurulu olması gerekir.

## Bir web sitesinin alan adında webmail

Web sitesinin Genel Bakış sekmesindeki **Bu alan adında webmail** kartı, ek bir alan adı veya sertifika gerekmeden webmail'i web sitesinin kendi `/webmail/` adresinde açar. Ek alan adlarıyla da çalışır.

Gereksinimler:

- Posta sunucusu ve webmail, Email sayfasında açık olmalıdır.
- Parolalar düz bir bağlantı üzerinden yazılmamalı olduğundan web sitesinde [SSL](/tr/websites/ssl/) bulunmalıdır.
- Web sitesi [özel bir vHost](/tr/websites/vhost/) kullanıyorsa panel bunu sizin için ekleyemez. `/webmail/` bloğunu vHost'a elle ekleyin.

:::caution
Webmail, web sitesiyle aynı kaynağı (origin) paylaşır. Web sitesinde bir kod yürütme açığı varsa, orada webmail açık olan birinin postaları okunabilir. Yalnızca güvendiğiniz web siteleri için açın.
:::

## Dil

Webmail ayrı bir programdır, bu nedenle henüz panelin dil değiştirmesini izlemez.
