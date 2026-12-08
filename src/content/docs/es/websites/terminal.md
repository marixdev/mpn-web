---
title: Terminal
description: Una línea de comandos en el navegador, con sesión iniciada como la propia cuenta del sitio web.
---

La pestaña **Terminal** abre una sesión de línea de comandos en el navegador, con sesión iniciada como la propia cuenta de sistema del sitio web. La sesión solo tiene los permisos de esa cuenta y no puede acceder a otros sitios web.

El panel no almacena nada de lo que escribes o ves en el terminal.

## Requisitos

El terminal necesita que el inicio de sesión SSH/SFTP esté habilitado para el sitio web, consulta [SSH/SFTP](/es/websites/ssh/). Si está desactivado, la pestaña muestra un aviso con un enlace a la Vista general, donde puedes activarlo.

## Estados de la sesión

- **Connecting…** y luego **Connected**.
- **Session ended**: escribiste `exit` o la sesión se cerró.
- **Could not connect**: normalmente la clave del panel está dañada. Abre la tarjeta SSH/SFTP en la Vista general en la Vista general y haz clic en **Restore key**.

El terminal y el administrador de archivos se conectan por SSH al propio servidor, en el puerto en el que escucha sshd. Un puerto distinto del 22, establecido por tu proveedor o modificado en [Firewall › Service ports](/firewall/#service-ports), se detecta automáticamente.

El número de terminales abiertos a la vez es limitado. Si el panel indica que hay demasiados terminales, cierra las sesiones más antiguas e inténtalo de nuevo.
