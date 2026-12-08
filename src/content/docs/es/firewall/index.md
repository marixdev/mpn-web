---
title: Cortafuegos
description: Controla el tráfico entrante y bloquea direcciones IP individuales o redes.
---

![The Firewall page](../../../../assets/screenshots/es/firewall.png)

La página **Cortafuegos** bloquea todas las conexiones al servidor excepto las que usted permita. El panel utiliza nftables.

## Siempre abiertos

El puerto **SSH** y el puerto del **panel** (con phpMyAdmin) están siempre abiertos y no se pueden eliminar, por lo que no puede quedarse sin acceso. Se leen de sshd y nginx cada vez que se cargan las reglas, así que un puerto SSH distinto del 22 establecido por su proveedor está abierto desde el principio.

## Puertos de servicio

La tarjeta **Puertos de servicio** mueve SSH, el panel, phpMyAdmin o el webmail a otro puerto. Introduzca el nuevo puerto junto al servicio y haga clic en **Cambiar**. Las reglas del cortafuegos y las jaulas de fail2ban siguen el cambio.

SSH y el panel cambian en dos pasos, de modo que un puerto incorrecto nunca le deja sin acceso:

1. El nuevo puerto se abre junto al antiguo. Ambos funcionan.
2. Compruebe el nuevo puerto. Para SSH, abra una nueva sesión SSH en él; las sesiones que están abiertas siguen abiertas. Para el panel, haga clic en **Abrir el panel en el puerto …**.
3. Cierre el puerto antiguo: **Funciona, cerrar …** para SSH, **Cerrar puerto …** en la página del panel abierta en el nuevo puerto. **Cancelar, mantener el puerto antiguo** vuelve atrás.

Si no se hace nada durante 10 minutos, se restaura únicamente el puerto antiguo.

phpMyAdmin y el webmail cambian en un solo paso. Mover el panel conserva sus puertos. Un puerto de webmail establecido mientras el webmail está desactivado se utiliza cuando se activa. A través del dominio del panel (`/pma/`, `/webmail/`) el puerto no importa.

| Servicio | Puertos permitidos |
|---|---|
| SSH | 1 a 65535 |
| Panel, phpMyAdmin, webmail | 1024 a 65535 |

Se rechazan los puertos utilizados por sitios web (80, 443), correo, MySQL, PHP-FPM, otro servicio, un sitio Node.js o Python, o cualquier otro programa.

:::caution
Si su proveedor tiene un cortafuegos propio (grupo de seguridad, cortafuegos en la nube), abra allí el nuevo puerto antes de cambiarlo. El panel no puede modificar ese cortafuegos.
:::

Lo mismo funciona desde SSH, útil si no se puede acceder al panel:

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # or: mpn port cancel -service ssh -apply
```

El puerto SSH se cambia en `/etc/ssh/sshd_config.d/00-mpn-port.conf`. Las líneas `Port` de otros archivos se comentan y los archivos originales se conservan en `/var/backups/mpn-ssh-port`. Si `sshd -t` rechaza el resultado, todos los archivos se restauran. No se cambia una configuración cuyo `ListenAddress` nombra su propio puerto; cámbiela manualmente.

## Activación

Haga clic en **Activar cortafuegos**. La primera vez, el panel instala nftables si falta y abre los puertos 80 y 443 (sitios web) además de los puertos SSH y del panel. El servidor sigue pudiendo acceder a Internet con normalidad.

**Desactivar cortafuegos** conserva las reglas y solo deja de aplicarlas. Si la máquina ejecuta ufw, desactívelo primero: dos cortafuegos a la vez hacen que las reglas sean impredecibles. En AlmaLinux, Rocky Linux y CentOS Stream el instalador ya ha desactivado firewalld.

## Añadir una regla

| Campo | Significado |
|---|---|
| **Acción** | Permitir o Bloquear |
| **Protocolo** | TCP, UDP o ambos |
| **Puerto** | Un puerto (`443`), un rango (`8000-8100`), o en blanco para todos los puertos |
| **Dirección de origen** | Una IP (`203.0.113.7`) o una red (`203.0.113.0/24`); en blanco para todas las direcciones |
| **Nota** | Opcional |

Existe un número máximo de reglas, que se muestra junto al botón de añadir.

## Bloquear una dirección

La sección **Bloquear una dirección** bloquea una IP o una red de todo el servidor, por ejemplo una dirección que intenta adivinar contraseñas.

:::note
La página muestra su dirección IP actual. Se rechaza una regla que bloquee esta dirección desde SSH o el panel.
:::
