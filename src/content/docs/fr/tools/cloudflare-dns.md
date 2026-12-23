---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/fr/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [DNS local](/fr/tools/local-dns/)

## API token

En tant qu’administrateur, ouvrez **DNS → Cloudflare**. Créez un jeton API utilisateur Cloudflare avec Zone Read et DNS Edit, limité aux zones nécessaires. Collez-le dans le panneau et connectez-vous. Gardez le jeton secret.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Sélectionnez et ouvrez une zone. Ajoutez ou modifiez A, AAAA, CNAME, MX, TXT ou NS avec nom, valeur et TTL (1 signifie Auto) ; MX nécessite une priorité. Le proxy est disponible pour A, AAAA et CNAME ; utilisez DNS only pour les hôtes mail. Vérifiez avant d’enregistrer ou de confirmer la suppression. Actualisez la liste ou déconnectez le panneau.
