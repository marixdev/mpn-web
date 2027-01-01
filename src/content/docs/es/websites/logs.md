---
title: Registros
description: Consulta y busca en los registros de acceso, de errores y de aplicación de un sitio web.
---

:::note
Los servicios en segundo plano de systemd, vHosts sin procesar e instrucciones de registros systemd se aplican a Debian/Ubuntu y EL, no Alpine. Use los registros disponibles del sitio en Alpine. Solo administradores globales pueden editar vHosts sin procesar.
:::

La pestaña **Registros** muestra las últimas líneas de los registros del sitio web, con las más recientes al final. Es de solo lectura: aquí no se puede editar ni eliminar nada.

## Tipos de registro

Elige uno en la parte superior derecha:

- **Acceso**: todas las solicitudes enviadas al sitio web.
- **Error**: errores de Nginx.
- **Aplicación**: solo para sitios web Node.js y Python, se lee del servicio systemd del sitio web.

## Búsqueda y número de líneas

- **Buscar** filtra las líneas que contienen el texto que introduzcas (hasta 100 caracteres).
- **Líneas** define cuántas de las últimas líneas se muestran.
- Haz clic en **Mostrar** para aplicar.

Encima del cuadro de registro ves la ruta del archivo, su tamaño, el número de líneas coincidentes y una insignia **Truncado** cuando el resultado es demasiado largo. Si el archivo aún no existe, el panel muestra la ruta que buscó.

## Rotación de registros

Los registros antiguos se rotan diariamente y se conservan 14 copias.

:::tip
Cuando un sitio web devuelve un error 500 o 502, abre primero el registro de **Error** y después el de **Aplicación** (para Node.js y Python) para encontrar la causa.
:::
