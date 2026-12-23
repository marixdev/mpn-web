---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/ru/cloudflare-dns.webp)

**Mini Panel 1.4.0** · **DNS → Cloudflare** · [Локальный DNS](/ru/tools/local-dns/)

## API token

Откройте **DNS → Cloudflare** от имени администратора. Создайте пользовательский API-токен Cloudflare с Zone Read и DNS Edit только для нужных зон. Вставьте токен в панель и подключитесь. Храните токен в секрете.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Выберите и откройте зону. Добавляйте или изменяйте A, AAAA, CNAME, MX, TXT, NS с именем, значением и TTL (1 — Auto); для MX нужен приоритет. Прокси доступен для A, AAAA, CNAME; для почтовых хостов используйте DNS only. Проверьте изменения перед сохранением или удалением. Обновите список или отключите панель.
