---
title: Проверка скорости сайта
description: Проверка скорости сайта · Mini Panel v1.3.6
---

![Проверка скорости сайта](../../../../assets/screenshots/ru/website-speed-test.webp)

Откройте Website Speed Test в главном меню, выберите домен и мобильный или настольный режим, запустите тест. Отображаются HTTP-статус, время DNS, TTFB (до первого байта), общее время и байты ответа. Это не полная загрузка в браузере. CheckHost показывает результаты из других регионов.

## PageSpeed Insights

Администратор включает PageSpeed Insights API в Google Cloud Console, создаёт ключ в Credentials, ограничивает его этим API и сохраняет в панели. PageSpeed Insights показывает оценки Lighthouse производительности, доступности, лучших практик и SEO, доступные LCP, CLS, TBT, INP, FCP и Speed Index. Отсутствие значения не означает ноль. Экспорт CSV или HTML.

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
