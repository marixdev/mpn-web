---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../assets/screenshots/en/cloudflare-dns.webp)

Use [Local DNS](/tools/local-dns/) when you want your own BIND9 nameservers to serve the zone.

## API token

As administrator, open **DNS → Cloudflare** in the main menu. Create a user API token in Cloudflare with Zone Read and DNS Edit permissions, limited to the zones you manage. Paste it into API token and connect. Keep the token secret.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Select a zone and open it. Add or edit A, AAAA, CNAME, MX, TXT or NS records using name, value and TTL (1 means Auto); MX also needs priority. Proxy is available for A, AAAA and CNAME. Use DNS only for mail host records. Review changes before saving or confirming deletion. Refresh to reload records; disconnect to remove the panel connection.
