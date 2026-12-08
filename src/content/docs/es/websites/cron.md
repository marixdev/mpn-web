---
title: Cron
description: "Programa comandos recurrentes para un sitio web con tareas cron que se ejecutan bajo la propia cuenta de Linux del sitio."
---

La pestaña **Cron** gestiona las tareas programadas de un sitio web. Cada tarea se ejecuta con la cuenta de sistema del propio sitio web, por lo que no puede acceder a los archivos de otro sitio.

## Lista de tareas

La tabla muestra cada tarea con cuatro columnas:

- **Runs**: la programación en formato legible, junto con la expresión cron original cuando es distinta.
- **Command**: el comando que se ejecutará.
- **State**: On u Off.
- **Actions**: **Pause** / **Resume** y **Delete**.

Pausar conserva la tarea pero impide que se ejecute, lo cual resulta útil para una desactivación temporal.

## Añadir una tarea

1. En **Runs**, elige una programación predefinida (por defecto, todos los días a las 3 AM).
2. Para una programación personalizada, rellena **Or a custom schedule** con cinco campos separados por espacios: `minute hour day month weekday`, por ejemplo `*/10 8-18 * * 1-5`. Cuando este campo tiene contenido, sustituye a la programación predefinida de la izquierda.
3. Introduce el **Command** y haz clic en **Add**.

Cada sitio web tiene un número máximo de tareas, que se muestra junto al botón Add.

## Escribir el comando

- El comando se ejecuta mediante `/bin/sh`, con el directorio personal del sitio web como directorio de trabajo.
- Usa rutas completas, por ejemplo `php8.4 /home/<website-name>/htdocs/cron.php`.
- La salida se descarta. Para conservarla, añade `>> ~/cron.log 2>&1` al final del comando.

:::tip
En WordPress, desactiva el `WP_CRON` integrado y llama a `wp-cron.php` desde aquí con una programación fija, para que las tareas programadas no dependan del tráfico de visitantes.
:::
