---
title: vHost personalizado
description: Consulta y edita a mano la configuración de Nginx de un sitio web.
---

:::note
Los servicios en segundo plano de systemd, vHosts sin procesar e instrucciones de registros systemd se aplican a Debian/Ubuntu y EL, no Alpine. Use los registros disponibles del sitio en Alpine. Solo administradores globales pueden editar vHosts sin procesar.
:::

La pestaña **vHost** muestra la configuración completa de Nginx del sitio web y permite reescribirla cuando necesitas reglas de reescritura, cabeceras o ubicaciones especiales.

## Predeterminada y personalizada

La insignia en la parte superior de la pestaña muestra el estado:

- **Default**: configuración generada por el panel. Los cambios en las pestañas [Overview](/websites/overview-tab/) y [SSL](/websites/ssl/) la actualizan automáticamente.
- **Custom**: tras guardar un contenido que difiere del que genera el panel.

## Editar la configuración

1. Edita el texto en el campo **Configuration**.
2. Haz clic en guardar.

El panel valida con `nginx -t` antes de aplicar los cambios. Si Nginx informa de un error, **se conserva la configuración en ejecución** y el error detallado aparece en la página. El tamaño máximo se muestra debajo del campo.

:::caution
Si el sitio web tiene SSL, conserva el bloque `location /.well-known/acme-challenge/` para que el certificado de Let's Encrypt pueda renovarse.
:::

## Límites de una configuración escrita a mano

Nginx abre los archivos de registro como root antes de cambiar a la cuenta de los procesos worker, por lo que el panel comprueba con más rigor una configuración escrita a mano (desde la 1.2.0):

- `access_log` y `error_log` solo pueden escribir en un archivo dentro de `/var/log/mpn/sites/<website>/` (o en `off`, `stderr`, `syslog:`).
- Se rechazan las directivas que leen otros archivos o que afectan a toda la máquina: `include` (excepto los archivos de parámetros de Nginx y del panel), `load_module`, `ssl_certificate` fuera de las carpetas de certificados del sitio web, `*_temp_path`, `*_cache_path`, `user`, `pid` y similares.

El panel indica la línea que rechaza. Un sitio web cuya configuración escrita a mano ya existente incumple estos límites muestra un error en su siguiente aplicación hasta que corrijas esa línea.

## Mientras hay una configuración personalizada activa

Estos cambios **no se aplican automáticamente** a una configuración escrita a mano, y el panel los rechaza hasta que vuelvas a la configuración predeterminada:

- cambiar el dominio,
- activar o eliminar SSL,
- cambiar la redirección a HTTPS.

La renovación de Let's Encrypt sigue funcionando.

## Restablecer la configuración predeterminada

Mientras el vHost es personalizado, aparece al final de la pestaña una sección **Reset to default configuration**. Su botón descarta la configuración escrita a mano y deja que el panel la regenere. Tu texto personalizado se pierde, así que cópialo antes en otro lugar si todavía lo necesitas.
