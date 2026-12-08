---
title: SSL
description: Mag-isyu ng Let's Encrypt, mag-install ng sarili mong certificate, gumawa ng CSR at i-enable ang HTTPS redirect.
---

Ipinapakita ng **SSL** tab ng isang website ang status ng certificate at hinahayaan kang mag-isyu, magpalit o mag-alis ng certificate.

## Kasalukuyang status

Kapag may HTTPS na ang website, ipinapakita ng itaas ng tab ang:

- **Source**: Let's Encrypt o isang custom na certificate.
- **Issuer** at **Names** (ang mga domain na sakop ng certificate).
- **Expiry date** at ang natitirang araw. Kapag wala pang 30 araw, lalabas ang badge na "Expiring soon".
- Isang babala kung ang certificate ay **hindi sumasaklaw** sa primary domain, o kung ang certificate chain ay **hindi pinagkakatiwalaan ng mga browser**.

Awtomatikong nire-renew ang mga Let's Encrypt certificate. Ang mga custom na certificate ay hindi, kaya mag-paste ng bago bago mag-expire ang luma.

## Kumuha ng Let's Encrypt certificate

1. Ituro ang **A** record ng domain sa IP address ng server (ipinapakita ng tab ang domain at IP na gagamitin).
2. I-click ang **Issue Let's Encrypt**.

Tinitingnan muna ng panel ang DNS. Kung mali ang record, iuulat nito ang problema sa halip na magpadala ng request na tatanggihan (na iniiwasan ang pag-abot sa retry limits ng Let's Encrypt).

## I-paste ang sarili mong certificate

Gamitin ito kapag bumili ka ng certificate sa ibang lugar. Punan ang tatlong field:

- **Certificate**: nagsisimula sa `-----BEGIN CERTIFICATE-----`.
- **Private key**: nagsisimula sa `-----BEGIN PRIVATE KEY-----`. Iwanang blangko kung ang certificate ay pinirmahan mula sa CSR na ginawa ng panel.
- **Intermediate chain** (opsyonal).

Tinatanggihan ng panel ang certificate kung hindi tugma ang key o hindi pinagkakatiwalaan ang chain. Para sa Cloudflare origin certificate o private CA, lagyan ng tsek ang **Install even if the chain is not trusted by browsers**.

## Gumawa ng CSR para bumili ng certificate

Buksan ang **No certificate yet? Generate a request (CSR) to buy one**, piliin ang algorithm (ECDSA o RSA) at i-generate. Ginagawa ng panel ang private key at itinatago ito sa server, kaya hindi ito kailanman umaalis doon. Ibigay ang CSR sa nagbebenta ng certificate. Kapag nasa iyo na ang certificate, i-paste ito sa field na **Certificate** at iwanang blangko ang **Private key**.

## I-redirect ang HTTP sa HTTPS

Kapag naka-install na ang certificate, maaaring i-redirect ng seksyong **Redirect** ang mga bisitang `http://` papunta sa `https://`. Inirerekomenda. Kapag naka-off, bubukas pa rin ang website sa `http://`.

## Pag-alis ng SSL

Ibinabalik ng **Remove SSL** ang website sa HTTP at binubura ang certificate at private key mula sa server. Ang na-paste na custom na certificate ay kailangang i-paste muli kung nais mo itong gamitin ulit.

:::note
Kung gumagamit ang website ng [custom vHost](/fil/websites/vhost/), tatanggihan ng panel ang pag-enable o pag-alis ng SSL hanggang ma-reset mo ang vHost sa default.
:::
