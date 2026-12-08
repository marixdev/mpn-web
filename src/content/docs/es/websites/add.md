---
title: Añadir un sitio web
description: Crea un nuevo sitio web, elige su tipo y la configuración básica.
---

Desde la página de [Sitios web](/es/websites/), desplázate hasta el formulario **Añadir sitio web** al final de la página, o ve directamente a `/sites/new`.

![Formulario para añadir un sitio web con los campos de nombre, tipo y dominio](../../../../assets/screenshots/en/sites-new.png)

## Campos que debes rellenar

- **Nombre**: letras minúsculas, números y guiones, hasta 31 caracteres. También se convierte en el nombre de la cuenta del sistema (SSH/SFTP) y en el nombre del directorio personal.
- **Tipo**: PHP, Node.js, Python, Estático o Proxy inverso. Consulta los detalles de cada tipo en [Descripción general de los sitios web](/es/websites/).
- **Dominio**: un dominio, por ejemplo `example.com`. Configura `www` y los dominios adicionales después, en la pestaña Resumen.
- Campos específicos de cada tipo:
  - **PHP**: versión de PHP (solo aparecen las versiones ya instaladas desde [Servicios](/es/services/)).
  - **Node.js**: versión de Node.js y archivo de entrada (por ejemplo, `server.js`).
  - **Python**: versión de Python y archivo o módulo de entrada (`-m myapp`).
  - **Proxy inverso**: dirección upstream (HTTP o HTTPS) a la que se reenviarán las solicitudes.

## Cuenta SSH/SFTP

Cada sitio web tiene su propia cuenta del sistema. Deja la contraseña en blanco para que el panel genere una aleatoria, o escribe la tuya (de 12 a 64 caracteres, sin espacios en blanco, comillas ni acentos graves).

:::caution
La contraseña se muestra **una sola vez**, en la página de resultados justo después de la creación. El panel no la guarda en ningún sitio: cópiala y guárdala de inmediato.
:::

## Después de la creación

Haz clic en **Crear y aplicar**. El panel hará lo siguiente:

1. Creará la cuenta del sistema (si aún no existe).
2. Creará el directorio personal y el directorio web (`htdocs`, o el directorio que hayas indicado).
3. Generará la configuración de Nginx y la aplicará de inmediato (`nginx -t` se ejecuta antes de recargar).
4. Para PHP: aprovisionará un pool de PHP-FPM dedicado para el sitio web.
5. Para Node.js/Python: creará un servicio de systemd dedicado que se inicia automáticamente con el servidor.

Si algo falla (por ejemplo, el nombre ya está en uso o la versión de PHP no está instalada), el panel muestra el error en el propio formulario y no crea nada.

## Siguientes pasos

- Abre el nuevo sitio web para ver su [pestaña Resumen](/es/websites/overview-tab/).
- En los sitios web PHP, puedes instalar WordPress o un framework de PHP directamente desde la pestaña Resumen. Consulta [WordPress](/es/websites/wordpress/).
- Añade [SSL](/es/websites/ssl/) cuando el DNS del dominio apunte a este servidor.
