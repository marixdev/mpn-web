---
title: Bases de datos
description: Crea y elimina bases de datos, cambia contraseñas de bases de datos y abre phpMyAdmin o Adminer.
---

## Soporte y límites de 1.5.0

- SQLite opcional sin daemon. Instalar en Servicios; en perfil completo, Sitio → Bases de datos crea, elimina y gestiona archivos privados fuera de la raíz web. Editar filas/tablas e importar/exportar JSON, CSV y SQL INSERT literal (100 filas / 64 KiB por importación, exportación paginada). Sin SQL arbitrario ni dump completo; usar copias firmadas para restauración completa.
- Copias con instantáneas SQLite coherentes con WAL; restauración sin sobrescribir un ID existente. En Alpine, el agente DNS usa OpenRC por separado; DNS autoritativo necesita TCP y UDP 53.

La pestaña **Bases de datos** gestiona las bases de datos de un sitio web. Cada base de datos tiene su propio usuario, que solo puede acceder a esa base de datos.

## Lista

La tabla muestra cada **Base de datos y usuario** (comparten el mismo nombre) con las acciones **phpMyAdmin / Adminer**, **Cambiar contraseña** y **Eliminar**.

## Añadir una base de datos

El campo **Nombre (opcional)**:

- En blanco: usa el nombre del sitio web, cambiando `-` por `_`.
- Un sufijo como `shop`: se convierte en `<website-name>_shop`.
- Solo letras minúsculas de la a a la z, dígitos y guiones bajos. El nombre tiene como máximo 32 caracteres, incluido el prefijo del sitio web.

Haz clic en **Añadir base de datos**. La contraseña se muestra **una sola vez**, justo después de la creación. El sistema no la almacena, así que guárdala.

## Cambiar la contraseña

La contraseña actual deja de funcionar de inmediato. Hay que actualizar el archivo de configuración del sitio web (`wp-config.php`, `.env`...) con la nueva. La nueva contraseña también se muestra solo una vez.

## Eliminar

Esto elimina la base de datos con todos sus datos y su usuario, y **no se puede deshacer**. Haz primero una [copia de seguridad](/websites/backups/) si los datos son importantes.

## phpMyAdmin

Haz clic en **phpMyAdmin** para abrir una sesión de administración en una pestaña nueva. El inicio de sesión usa una cuenta temporal con permisos solo sobre esa base de datos, que caduca a los 30 minutos o cuando cierras sesión en phpMyAdmin. La contraseña real de la base de datos no se modifica y no se almacena en ningún sitio.

## PostgreSQL y gestión desde el navegador

Desde la versión 1.2.7, instala **PostgreSQL 17 o 18** desde **Servicios**. Proviene de los repositorios PGDG y puede coexistir con MariaDB o MySQL. PostgreSQL escucha solo en direcciones de loopback y usa autenticación por contraseña SCRAM.

Al añadir una base de datos, elige su servidor. La elección se guarda con esa base de datos y no se puede cambiar después; pasar de un motor a otro requiere una migración de datos aparte. La pestaña Bases de datos muestra el servidor de cada base de datos.

- **MariaDB / MySQL:** abre **phpMyAdmin**.
- **PostgreSQL:** abre **Adminer**, que se instala con PostgreSQL. El formulario de inicio de sesión independiente de Adminer está desactivado.

Ambos botones abren una pestaña nueva con una cuenta temporal restringida a la base de datos seleccionada. Caduca a los 30 minutos o al cerrar sesión. Usa las credenciales normales de la base de datos del sitio web en tu aplicación, no esta cuenta temporal del navegador.

El nuevo tema **Harbor** de phpMyAdmin y el estilo de panel a juego de Adminer ofrecen modos claro y oscuro. En un servidor existente, ejecuta `sudo mpn panel migrate -apply` para instalar o actualizar el tema de phpMyAdmin.

Las copias de seguridad de PostgreSQL usan `pg_dump`; las restauraciones usan `psql`. Consulta [Copias de seguridad](/websites/backups/).
