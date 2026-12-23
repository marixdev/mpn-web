---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/es/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [DNS local](/es/tools/local-dns/)

## API token

Como administrador, abra **DNS → Cloudflare**. Cree un token API de usuario en Cloudflare con Zone Read y DNS Edit, limitado a las zonas necesarias. Péguelo en el panel y conecte. Mantenga el token en secreto.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Seleccione y abra una zona. Añada o edite A, AAAA, CNAME, MX, TXT o NS con nombre, valor y TTL (1 significa Auto); MX requiere prioridad. El proxy está disponible para A, AAAA y CNAME; use DNS only para hosts de correo. Revise antes de guardar o confirmar el borrado. Actualice la lista o desconecte el panel.
