---
title: Usuarios
description: Crea cuentas del panel para otras personas y elige qué sitios web puede ver, gestionar o controlar por completo cada una.
---

![The Users page](../../../../assets/screenshots/en/users.png)

La página **Usuarios** crea las cuentas que otras personas usan para iniciar sesión en el panel. Cada usuario ve solo los sitios web que se le han asignado y, en cada sitio, solo hace lo que permite su rol. La cuenta de administrador que creaste en la [configuración inicial](/es/setup/) no aparece en esta lista y siempre tiene acceso total.

## Roles

Cada sitio web asignado a un usuario tiene uno de tres roles. Cada rol incluye todo lo que puede hacer el rol anterior.

| Rol | Qué puede hacer el usuario en ese sitio web |
|---|---|
| **Ver** | Ve las páginas, los archivos, las copias de seguridad, los registros y la actividad del sitio web. No cambia nada. |
| **Gestionar** | Además, modifica archivos, bases de datos, tareas cron, [servicios en segundo plano](/es/websites/background/), WordPress y el correo. |
| **Completo** | Además, modifica SSL, el vHost y SSH, abre el terminal y restaura copias de seguridad. |

Las páginas de todo el servidor, como Cortafuegos, Servicios, Seguridad, Usuarios y Actualización, quedan reservadas al administrador.

## Añadir un usuario

1. Abre **Añadir un usuario**.
2. Introduce un **Nombre de usuario**: letras minúsculas, números, `-` y `_`, empezando por una letra.
3. Introduce la **Contraseña** dos veces. Debe tener al menos 12 caracteres.
4. Haz clic en **Añadir usuario**.

La insignia de la esquina superior derecha muestra cuántos usuarios existen y el máximo permitido.

## Modificar un usuario

Haz clic en **Ajustes** en la fila del usuario.

- **Sitios web y roles**: elige **Sin acceso**, **Ver**, **Gestionar** o **Completo** para cada sitio web y haz clic en **Guardar sitios web**.
- **Inicio de sesión**: **Establecer nueva contraseña** asigna al usuario una contraseña nueva.
- **Acceso**: **Desactivar** impide que el usuario inicie sesión sin eliminar la cuenta. **Permitir el explorador de bases de datos** permite al usuario abrir el explorador de bases de datos de sus sitios web. Al desactivarlo se cierran las sesiones del usuario en el panel. Una ventana del explorador de bases de datos que ya esté abierta sigue funcionando hasta que caduque su acceso temporal a la base de datos, 30 minutos después de abrirla.
- **Eliminar usuario**: escribe el nombre de usuario para confirmar y haz clic en **Eliminar usuario**.

Lo que hace cada usuario se registra en el [registro de actividad](/es/activity/) con su nombre.
