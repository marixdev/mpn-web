---
title: Webmail
description: Lee y envía correo en el navegador, desde la página Correo electrónico o en la ruta /webmail/ del propio sitio web.
---

Webmail te permite leer y enviar correo en el navegador. Inicia sesión con la dirección de correo electrónico completa y la contraseña del buzón.

## Webmail del servidor

En la página [Correo electrónico](/es/email/), la sección **Web mail** activa o desactiva webmail para toda la máquina. Es un pequeño programa independiente en Go que escucha en un puerto junto al puerto del panel y comparte el certificado del panel.

- El programa se cierra después de 15 minutos sin que nadie lo use y se reinicia cuando alguien lo abre, por lo que no consume RAM mientras está inactivo.
- La primera vez, el panel descarga el programa y verifica su suma de comprobación antes de instalarlo.
- El panel añade una regla de cortafuegos para el puerto de webmail cuando el cortafuegos del panel está activado.
- El panel debe estar instalado en esta máquina, porque webmail usa su puerto y su certificado.

## Webmail en el dominio de un sitio web

La tarjeta **Webmail on this domain** en la pestaña Resumen del sitio web activa webmail en la ruta `/webmail/` del propio sitio web, sin dominio ni certificado adicionales. También funciona con dominios adicionales.

Requisitos:

- El servidor de correo y webmail están activados en la página Correo electrónico.
- El sitio web tiene [SSL](/es/websites/ssl/), porque las contraseñas no deben escribirse en una conexión sin cifrar.
- Si el sitio web usa un [vHost personalizado](/es/websites/vhost/), el panel no puede añadirlo por ti. Añade el bloque `/webmail/` al vHost manualmente.

:::caution
Webmail comparte su origen con el sitio web. Si el sitio web tiene una vulnerabilidad de ejecución de código, alguien que tenga webmail abierto allí podría ver su correo leído. Actívalo solo en sitios web de confianza.
:::

## Idioma

Webmail es un programa independiente, por lo que todavía no sigue el cambio de idioma del panel.
