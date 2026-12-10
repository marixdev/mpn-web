---
title: Archivos
description: Gestiona los archivos de un sitio web desde el navegador, incluyendo subir, editar, comprimir, permisos, cortar, copiar y pegar.
---

La pestaña **Archivos** es el administrador de archivos del sitio web. Cada acción se ejecuta como la cuenta de sistema del sitio web a través de SFTP, por lo que solo puede acceder a los archivos de ese sitio y tiene exactamente los permisos de esa cuenta.

![La pestaña Archivos mostrando el directorio htdocs](../../../../assets/screenshots/es/site-files.png)

## Requisitos

La pestaña Archivos necesita que el inicio de sesión SSH/SFTP esté habilitado para el sitio web, consulta [SSH/SFTP](/websites/ssh/). Si el panel indica que no puede iniciar sesión como la cuenta del sitio web, abre la tarjeta SSH/SFTP y comprueba la clave del panel.

## Navegar

- La barra de ruta en la parte superior muestra el directorio abierto. Haz clic en una parte de la ruta para volver a ella, o haz clic en **Subir un nivel**.
- Haz clic en el nombre de un directorio para abrirlo. Haz clic en el nombre de un archivo de texto para editarlo.
- **Filtrar por nombre** oculta las entradas que no coinciden con lo que escribes.
- Haz clic en el encabezado de columna **Nombre**, **Tamaño** o **Modificado** para ordenar.

Cada directorio muestra hasta 5.000 entradas. Si hay más, el panel lo indica; usa el [Terminal](/websites/terminal/) o SFTP para verlas todas.

## Crear y subir

- **Nuevo archivo** y **Nuevo directorio** crean una entrada en el directorio abierto.
- **Subir** abre un selector de archivos. También puedes arrastrar archivos a la página. Una barra de progreso se muestra durante la subida. Marca **Sobrescribir archivos existentes** para reemplazar los archivos con el mismo nombre.

Cada subida puede ser de hasta 1 GB.

## Seleccionar varias entradas

Marca la casilla a la izquierda de cada fila, o la casilla del encabezado de la tabla para seleccionar todo. Cuando hay entradas seleccionadas, aparece una barra de herramientas con **Cortar**, **Copiar**, **Comprimir selección**, **Cambiar permisos** y **Eliminar**. Haz clic en **Borrar selección** para cancelar.

## Menú contextual

Haz clic derecho en una entrada para abrir su menú. El menú depende de la entrada: los archivos tienen **Descargar** (los archivos de texto también tienen **Editar**, los archivos ZIP también tienen **Extraer**), los directorios tienen **Abrir**. Haz clic derecho en un área vacía para **Subir**, **Nuevo archivo**, **Nuevo directorio**, **Actualizar** y **Pegar**.

![Menú contextual en index.html](../../../../assets/screenshots/en/site-files-menu.png)

## Cortar, copiar y pegar

1. Selecciona una o más entradas y elige **Cortar** o **Copiar** (desde la barra de herramientas, el menú contextual o un atajo).
2. Abre el directorio de destino. Una barra sobre la tabla muestra cuántas entradas están esperando ser pegadas.
3. Haz clic en **Pegar N entradas aquí**, o haz clic derecho en un directorio y elige **Pegar** para pegar dentro de él.

![La barra de pegado y el menú contextual en un directorio](../../../../assets/screenshots/en/site-files-paste.png)

**Cortar** mueve las entradas, **Copiar** crea copias. Haz clic en **Cancelar** en la barra de pegado para descartarlas. La lista de espera existe solo en la pestaña abierta del navegador y funciona solo dentro del mismo sitio web.

Un directorio no se puede pegar dentro de sí mismo ni dentro de uno de sus subdirectorios. Si ocurre un error a mitad del proceso, el panel indica cuántos archivos y directorios procesó antes del error.

## Editar archivos

Elige **Editar** para abrir el archivo en un editor con resaltado de sintaxis. Pulsa **Ctrl+S** para guardar. El panel solo abre archivos de texto de menos de 2 MB.

Si el archivo se modificó en otro lugar después de abrirlo, el panel no lo sobrescribe de inmediato y te lo avisa. Tus cambios permanecen en la página; guarda de nuevo para sobrescribir.

## Comprimir y extraer

- **Comprimir** (o **Comprimir selección**) crea un archivo ZIP en el directorio abierto. Tú eliges su nombre.
- **Extraer** descomprime un archivo ZIP en el directorio abierto. Marca **Sobrescribir al extraer** para reemplazar los archivos existentes.

El panel omite los enlaces y los archivos especiales dentro de un ZIP, y rechaza los archivos ZIP que escribirían fuera del directorio de destino.

## Cambiar permisos

Selecciona uno o varios archivos o carpetas y pulsa **F8** para abrir **Cambiar permisos** (chmod). Revisa la selección y confirma en el cuadro de diálogo.

**Cambiar permisos** abre un diálogo con nueve casillas (permisos de lectura, escritura y ejecución para el propietario, el grupo y otros) o un campo octal como `644`. Para los directorios puedes aplicar el cambio a su contenido de forma recursiva, eligiendo solo archivos, solo directorios o ambos. Valores habituales: archivos `644`, directorios `755`.

Si la cuenta del sitio web no pertenece al grupo de un directorio, el sistema puede quitar su bit setgid al cambiar los permisos. El panel te avisa cuando esto ocurre.

## Atajos de teclado

Los atajos funcionan solo cuando no estás escribiendo en un campo.

| Tecla | Acción |
|---|---|
| **F2** | Renombrar la entrada seleccionada |
| **F8** | Abrir el cuadro de permisos (chmod) de los elementos seleccionados |
| **Delete** | Eliminar las entradas seleccionadas |
| **Ctrl+X** | Cortar |
| **Ctrl+C** | Copiar (cuando no hay texto seleccionado en la página) |
| **Ctrl+V** | Pegar en el directorio abierto |
| **Esc** | Cerrar el menú, borrar la selección |

:::caution
Eliminar no se puede deshacer. Un directorio eliminado desaparece con todo su contenido. Haz una [copia de seguridad](/websites/backups/) antes de eliminar algo importante.
:::
