---
title: Servicios en segundo plano
description: Mantén en ejecución el programa de larga duración de un sitio web, como un worker de colas o un planificador, bajo systemd con la cuenta propia del sitio web.
---

:::note
Los servicios en segundo plano de systemd, vHosts sin procesar e instrucciones de registros systemd se aplican a Debian/Ubuntu y EL, no Alpine. Use los registros disponibles del sitio en Alpine. Solo administradores globales pueden editar vHosts sin procesar.
:::

![The Background tab](../../../../assets/screenshots/es/site-background.png)

La pestaña **Background** añade programas que systemd mantiene en ejecución para el sitio web, como un worker de colas (`php artisan queue:work`), un planificador o un pequeño servidor Node.js. Usa [Cron](/websites/cron/) para las tareas que se ejecutan según un horario y después terminan.

El programa se ejecuta con la cuenta propia del sitio web, nunca como root. Si se detiene, systemd lo inicia de nuevo.

## Añadir un servicio

1. Introduce un **Name** para el servicio.
2. Define el **Memory limit**: `0` para el valor predeterminado de este servidor (consulta [Reparto de memoria](#memory-share)), o un valor entre 32 y 4096 MB.
3. Introduce los **Arguments**. El primer argumento es el script, relativo a la carpeta del sitio web. El panel añade el runtime por delante: PHP, Node.js o el python del sitio web. Por ejemplo, en un sitio Laravel, `artisan queue:work --tries=3` ejecuta `php artisan queue:work --tries=3`.
4. Deja marcada la casilla **Start it now and keep it running** para iniciarlo de inmediato.
5. Haz clic en **Add**.

Pon comillas alrededor de un argumento que contenga espacios. Los caracteres de shell como `` ; | & $ ` ( ) { } < > `` no están permitidos, porque los argumentos van directamente al programa sin pasar por una shell.

Los usuarios con el rol **Manage** o **Full** en el sitio web pueden añadir y modificar sus servicios en segundo plano. Consulta [Usuarios](/users/).

## Reparto de memoria

Todos los servicios en segundo plano de todos los sitios web comparten un único slice de systemd, `mpn-bg.slice`. De forma predeterminada, su límite de memoria combinado es el 40 % de la RAM del servidor. Es un único límite para todo el servidor, no un 40 % por sitio web ni por servicio.

**MariaDB/MySQL, PHP-FPM, nginx, el panel y los procesos web principales de Node.js/Python se ejecutan fuera de este slice.** El 40 % es un límite superior, no memoria asignada de antemano. El 60 % restante no está reservado ni garantizado para los demás servicios. Un servidor de 1 GB aún puede quedarse sin memoria si la carga de trabajo combinada necesita más de la que tiene.

Un servicio con **Memory limit** establecido en `0` usa el valor predeterminado del servidor: una cuarta parte del límite compartido, con un mínimo de 32 MB. La pestaña lo muestra como "(default)". Un límite explícito por servicio no anula el límite combinado. Antes de alcanzar el límite estricto combinado, `MemoryHigh` aplica presión de memoria; si no se puede recuperar memoria en el límite estricto, el kernel puede terminar procesos dentro del slice. systemd puede reiniciarlos según la política de reinicio del servicio.

Los ajustes de búfer y conexiones de la base de datos, los workers bajo demanda de PHP-FPM y su número máximo de procesos hijo se configuran por separado. Estos ajustes no son un límite estricto sobre la memoria total que usan la base de datos y PHP. Las alertas de Telegram informan de problemas; no imponen un límite de memoria ni evitan un evento de falta de memoria.

### Consultar y cambiar el límite

Por SSH, como root, muestra el reparto actual:

```sh
mpn bg limit
```

Por ejemplo, para reducir el límite combinado al 20 % de la RAM del servidor:

```sh
mpn bg limit -percent 20 -apply
```

El rango admitido es 10–90 %. El ejemplo no es una recomendación validada para todos los servidores de 1 GB. Elige el límite según la memoria que necesiten el sistema operativo, los sitios web, la base de datos y otros servicios bajo una carga de trabajo representativa; un límite más bajo puede detener un worker que necesite más memoria.

### Actualizar servicios existentes

Tras actualizar a la versión 1.2.6, regenera los servicios escritos por una versión anterior para que se incorporen al slice y reciban los límites aplicables:

```sh
mpn bg sync -all -apply
```

Sin `-apply`, el comando solo muestra el plan y no cambia nada. Los servicios con un límite de memoria explícito conservan ese ajuste y también quedan sujetos al límite compartido.

A partir de la versión 1.2.7, las instancias de Redis y Memcached de cada sitio también pertenecen a este grupo. Su memoria cuenta para el mismo límite combinado; PostgreSQL, igual que MariaDB/MySQL y PHP-FPM, queda fuera de él.
