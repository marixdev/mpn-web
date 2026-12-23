---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/fil/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [Lokal na DNS](/fil/tools/local-dns/)

## API token

Bilang administrator, buksan ang **DNS → Cloudflare**. Gumawa ng user API token sa Cloudflare na may Zone Read at DNS Edit, limitado sa kinakailangang zones. I-paste sa panel at kumonekta. Panatilihing lihim ang token.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Pumili at magbukas ng zone. Magdagdag o mag-edit ng A, AAAA, CNAME, MX, TXT o NS gamit ang pangalan, value at TTL (1 ay Auto); kailangan ng MX ang priority. Proxy para sa A, AAAA at CNAME; DNS only para sa mail hosts. Suriin bago mag-save o magkumpirma ng deletion. I-refresh ang listahan o idiskonekta ang panel.
