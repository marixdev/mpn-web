---
title: Alertas de Telegram
description: Recibe un mensaje de Telegram cuando un servidor o un sitio web tiene un problema, ya sea una sola máquina o varias.
---

![La página de Telegram](../../../../assets/screenshots/en/notify.png)

Mini Panel puede enviar un mensaje de Telegram cuando algo va mal: un servicio se detiene, un sitio web no responde, el disco se llena o alguien inicia sesión desde una dirección nueva. Un panel actúa como **hub** (centro). Contiene el bot, recoge los informes de tus otros servidores (los **agentes**) y envía los mensajes de todos ellos a un único chat.

Las alertas se ejecutan en su propio servicio, `mpn-notify`, de modo que siguen funcionando mientras el panel se reinicia o se actualiza.

## Configurar el hub

1. En Telegram, envía `/newbot` a [@BotFather](https://t.me/BotFather) y sigue sus pasos. Te dará un token.
2. Abre **Telegram** en el menú del panel. En **Esta máquina es el hub**, pega el token, ponle un nombre a la máquina y elige el idioma de los mensajes.
3. Envía `/start` a tu bot. Si quieres usar un grupo, añade el bot al grupo y envía `/start` allí.
4. Recarga la página, elige el chat y haz clic en **Enviar las alertas a este chat**. Llegará un mensaje de prueba.

Con un solo servidor, esto es todo lo que necesitas.

## Añadir más servidores

1. En el hub, en **Añadir una máquina**, escribe un nombre para el nuevo servidor y la dirección del panel del hub tal como la alcanza el otro servidor (por ejemplo `https://203.0.113.10:2610`). Haz clic en **Crear un código de emparejamiento**.
2. Copia el código. Solo se muestra una vez, funciona una sola vez y caduca después de 1 hora.
3. En el otro servidor, abre **Telegram**, pega el código en **Esta máquina informa a un hub** y haz clic en **Conectar**.

El agente informa cada minuto. El código contiene la huella del certificado del hub, así que un certificado autofirmado funciona y ningún otro servidor puede hacerse pasar por el hub. El otro servidor debe poder llegar al puerto del panel del hub por HTTPS.

La página del hub enumera cada máquina con su CPU, memoria, disco, versión y último informe. **Eliminar la máquina** revoca su clave.

## Qué se informa

| Tipo | Cuándo |
| --- | --- |
| Recursos | CPU o memoria por encima del límite durante varios minutos seguidos (por defecto 90 % durante 5 minutos), disco por encima del límite (por defecto 90 %) |
| Servicios | se detiene nginx, PHP-FPM, la base de datos, el correo o fail2ban |
| Sitios web | un sitio web no responde a través de nginx, comprobado cada 2 minutos |
| Seguridad | un inicio de sesión desde una dirección IP nueva, muchos inicios de sesión fallidos, fail2ban bloquea una dirección |
| Operaciones | una copia de seguridad falla o se completa, un certificado caduca pronto o no se renueva, una nueva versión de Mini Panel |
| Cambios importantes | las entradas marcadas como Importantes en el [registro de actividad](/es/activity/) |

Un problema debe detectarse en dos comprobaciones seguidas antes de enviarse, de modo que un fallo breve no se notifica. Recibes un mensaje cuando empieza, un recordatorio cada 30 minutos mientras dura y un mensaje cuando termina.

Los límites y los tipos se configuran una sola vez en el hub, en **Qué se informa**. Cada máquina puede tener sus propias reglas: haz clic en **Editar** junto a ella.

## Cuando una máquina deja de responder

- Un agente que no ha informado durante **3 minutos** se notifica como perdido, y de nuevo cuando vuelve.
- Cuando el propio hub está caído, cada agente lo detecta después de 3 minutos y envía sus alertas directamente a Telegram, con el bot que el hub compartió. Cuando el hub vuelve a responder, el agente lo avisa una vez.

## Comandos del bot

Envía `/status` al bot en el chat elegido para obtener un resumen de cada máquina. El bot responde solo en ese chat.

## Desactivar las alertas

En **Desactivar las alertas**, escribe `off` y confirma. En el hub, el bot deja de enviar y los informes de los agentes fallan; la lista de agentes se conserva. En un agente, deja de informar; elimínalo en el hub.

El token se guarda únicamente en `/etc/mpn/notify.json`, legible por root. Los agentes conservan una copia para enviar directamente cuando el hub está caído.
