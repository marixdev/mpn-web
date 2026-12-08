---
title: Servicios
description: Inicia, detén, recarga e instala los componentes que gestiona Mini Panel.
---

![La página de Servicios](../../../../assets/screenshots/en/services.png)

La página **Servicios** muestra lo que Mini Panel gestiona en el servidor. Los componentes instalados se pueden iniciar, detener o recargar desde aquí mismo. Los componentes que no están instalados se pueden instalar con un solo botón.

## Grupos de servicios

- **Servicios en segundo plano**: el servidor web, los programas de seguridad y los del servidor de correo. La suite de correo y fail2ban se instalan desde sus propias páginas.
- **Servidores de bases de datos**: MariaDB o MySQL (uno de los dos), con PostgreSQL opcional junto a ellos. Elige la versión antes de instalar.
- **Versiones de PHP**: instala más cuando un sitio web las necesite. Una versión solo se ejecuta cuando un sitio web la usa, por lo que una versión recién instalada aparece como detenida.
- **Versiones de Node.js**: se instalan en `/opt/node`. Un sitio web de Node elige su versión al crearse o en su configuración.
- **Herramientas**: phpMyAdmin, que se abre desde el botón de la pestaña [Bases de datos](/es/websites/databases/) de cada sitio web. Desde la versión 1.2.0, instalar MariaDB o MySQL también instala phpMyAdmin.

## Estados y acciones

Estados: **No instalado**, **Instalado**, **En ejecución**, **Detenido**, **Con error**.

- **Recargar**: vuelve a leer la configuración sin cortar las conexiones existentes.
- **Reiniciar**: detiene y vuelve a iniciar.
- **Detener**: los sitios web que usan el servicio no funcionarán correctamente hasta que se vuelva a iniciar. El panel pide confirmación.
- **Instalar**: puede tardar unos minutos, así que no cierres la página.
- **Eliminar**: consulta más abajo.

El panel, SSH y el cortafuegos no aparecen en esta lista, porque detenerlos cortaría tu acceso.

## PostgreSQL y caché (1.2.7)

Instala PostgreSQL 17 o 18 desde los repositorios PGDG junto a MariaDB o MySQL. Adminer se instala con PostgreSQL; phpMyAdmin se instala con MariaDB/MySQL. Abre cualquiera de los dos desde la pestaña [Bases de datos](/es/websites/databases/) del sitio web.

Instala Redis o Memcached aquí y después habilita una instancia independiente para cada sitio web en su pestaña [Resumen](/es/websites/overview-tab/). Los paquetes por sí solos no activan la caché para todos los sitios web.

### PHP antiguo con MySQL 8

Al instalar PHP 7.3 o anterior, se habilita el plugin de contraseñas heredado de MySQL en `99-mpn_legacy.cnf` y se reinicia MySQL. Si el arranque falla, el panel elimina ese archivo y vuelve a iniciar MySQL. Los usuarios de bases de datos existentes conservan su autenticación más robusta hasta que se restablezca su contraseña desde la pestaña Bases de datos o con `mpn db passwd`; ese restablecimiento los pasa al plugin heredado. Usa esta vía de compatibilidad solo para las aplicaciones que la necesiten.

## Eliminar servicios

Las versiones de PHP y Node.js, fail2ban, Redis, Memcached y PostgreSQL se pueden eliminar desde esta página cuando no se usan. Escribe el nombre para confirmar. Antes de eliminar el componente correspondiente, migra los sitios web que usen un entorno de ejecución, desactiva sus instancias de caché o elimina sus bases de datos PostgreSQL.

phpMyAdmin y Adminer no tienen un botón Eliminar independiente; pertenecen a su servidor de bases de datos. MariaDB, MySQL y los servicios de correo no se pueden eliminar aquí. Eliminar el panel completo es una operación aparte: consulta [Desinstalación](/install/#uninstalling). Las eliminaciones se registran en el [registro de actividad](/es/activity/).
