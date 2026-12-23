---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/pt-BR/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [DNS local](/pt-br/tools/local-dns/)

## API token

Como administrador, abra **DNS → Cloudflare**. Crie um token de API de usuário no Cloudflare com Zone Read e DNS Edit, limitado às zonas necessárias. Cole no painel e conecte. Mantenha o token em segredo.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Selecione e abra uma zona. Adicione ou edite A, AAAA, CNAME, MX, TXT ou NS com nome, valor e TTL (1 significa Auto); MX exige prioridade. Proxy disponível para A, AAAA e CNAME; use DNS only para hosts de e-mail. Revise antes de salvar ou confirmar exclusão. Atualize a lista ou desconecte o painel.
