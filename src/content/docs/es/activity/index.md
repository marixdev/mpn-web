---
title: Registro de actividad
description: Consulta quién hizo qué en el panel, desde qué dirección IP y con qué resultado.
---

![The Activity page](../../../../assets/screenshots/en/activity.png)

La página **Actividad** registra lo que se hizo a través del panel: inicios de sesión, sitios web creados o eliminados, archivos modificados, bases de datos, SSL, copias de seguridad, cambios en el firewall y en la seguridad. Cada entrada muestra la hora, la dirección IP, el sitio web y si la acción se completó con éxito. Las entradas más recientes aparecen primero.

Cada sitio web también tiene una pestaña **Actividad** con solo las entradas de ese sitio.

## Filtros

- **Sitio web**, **Tipo** y **Dirección IP** acotan la lista.
- **Desde** y **Hasta** permiten elegir un rango de fechas.
- **Exportar CSV** descarga hasta las 1000 entradas más recientes que coincidan con el filtro.

Las entradas marcadas como **Importante** son cambios difíciles de deshacer, como eliminar un sitio web o una base de datos, cambiar una contraseña, desactivar el firewall o quitar un servicio. Si las [alertas de Telegram](/es/notify/) están activadas, estas entradas también se envían a Telegram.

## Qué se registra

- Las entradas se conservan durante **90 días**.
- Las contraseñas, las claves, los certificados, el contenido de los archivos y lo que se escribe en el terminal **nunca** se guardan. El terminal solo registra que se abrió una sesión.
- Solo el proceso root del panel escribe el registro, de modo que nadie puede modificar ni eliminar entradas a través del panel.
- El trabajo que el panel realiza por su cuenta, como la copia de seguridad nocturna, muestra **system** como dirección IP.
