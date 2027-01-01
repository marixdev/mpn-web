---
title: SSH/SFTP
description: Activa el acceso por SSH/SFTP, restablece la contraseña y restaura la clave del panel.
---

:::note
En Alpine, el perfil de memoria completo (512 MiB nominales o más) admite el gestor WordPress y aplicaciones PHP con un clic (WordPress, Laravel, CodeIgniter, CakePHP, Yii, phpBB) con PHP nativo 8.3–8.5 y Nginx. Se recomienda 1 GiB para aplicaciones con Composer. Estos instaladores no admiten PHP antiguo compilado desde código fuente ni Apache híbrido. SSH/SFTP se habilita por sitio.
:::

SSH/SFTP es una tarjeta de la pestaña [Resumen](/websites/overview-tab/), no una pestaña independiente. La dirección antigua `/sites/<name>/ssh` sigue funcionando y redirige al Resumen.

Úsala para subir archivos y administrar el sitio web desde la línea de comandos o con software SFTP.

## Datos de conexión

La tarjeta muestra **Host**, **Port**, **Account** y **State** (On / Off). Haz clic en un campo para copiar su valor.

## Activar el acceso

Haz clic en **Enable login**. El panel genera una contraseña aleatoria y la muestra **una sola vez** en la página de resultado. El panel no la guarda en ningún sitio, así que cópiala de inmediato.

## Restablecer la contraseña

**Reset password** hace que la contraseña anterior deje de funcionar de inmediato. El software SFTP y cualquier persona que use la cuenta deben introducir la nueva, que también se muestra una sola vez.

## Desactivar el acceso

**Disable login** bloquea la contraseña: la cuenta ya no puede iniciar sesión por SSH ni SFTP. El sitio web sigue funcionando. Al volver a activar el acceso se crea una contraseña nueva.

Mientras el acceso está desactivado, el [Terminal](/websites/terminal/) y el administrador de archivos del panel tampoco están disponibles.

## La clave del panel

El terminal y el administrador de archivos inician sesión con una clave distinta, por lo que no necesitan la contraseña anterior. La clave muestra uno de tres estados:

- **Can sign in**: normal.
- **Cannot sign in, restore it**: haz clic en **Restore key** y el panel vuelve a instalar la clave.
- **Not checked**.
