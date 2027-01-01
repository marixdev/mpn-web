---
title: SSH/SFTP
description: Activa el acceso por SSH/SFTP, restablece la contraseña y restaura la clave del panel.
---

:::note
El perfil completo de Alpine (512 MiB nominales o más) admite el gestor WordPress y aplicaciones PHP con un clic con Nginx o Apache híbrido y PHP nativo o compilado, según el mínimo de cada aplicación (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2). PHP 8.1/8.2 usan intl verificado cuando es necesario. Se recomienda 1 GiB para Composer. PHP antiguo solo se ofrece por compatibilidad; no se omiten las comprobaciones de seguridad. SSH/SFTP se habilita por sitio.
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
