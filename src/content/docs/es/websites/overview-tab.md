---
title: Pestaña Resumen
description: Estado, ajustes de PHP/Node.js/Python/Go y opciones de un sitio web.
---

Abre un sitio web desde la página [Sitios web](/websites/) para acceder a la pestaña **Resumen**, la pestaña predeterminada de la página de detalles del sitio web.

## Cambiar el tipo de sitio

Desde Mini Panel 1.3.9, los administradores pueden cambiar entre PHP, Node.js, Python, Go, sitio estático y proxy inverso desde **Resumen → Cambiar tipo de sitio**. Elige el tipo, pulsa **Configurar**, completa los campos y confirma el cambio.

Instala el entorno y prepara los archivos de la aplicación antes del cambio. Guarda una copia de la configuración personalizada de Nginx y restablécela antes de continuar. Se conservan el dominio, TLS, la cuenta, los archivos, las bases de datos y las copias de seguridad. Si ocurre un error, el panel intenta restaurar la configuración anterior. Al salir del tipo estático se pausa el despliegue automático.

## Información de estado

- **Estado**: En ejecución / Detenido (para Node.js, Python y Go. Los sitios PHP y estáticos siempre están "en ejecución" porque los sirve el nginx/PHP-FPM compartido).
- **Uso de disco**: tamaño total del directorio personal del sitio web. En directorios muy grandes, el panel muestra "demasiado grande para medirlo rápidamente" para que la página no se bloquee.
- **Certificado SSL**: días restantes, o "Sin certificado".
- **Última copia de seguridad**: hora de la última copia de seguridad correcta más reciente.

## Ajustes según el tipo de sitio web

### PHP

- **Versión de PHP**: cambia rápidamente entre las versiones instaladas.
- **Ajustes comunes**: `memory_limit`, `max_execution_time`, `upload_max_filesize` y similares. El panel limita cada sitio web a los ajustes de PHP compatibles.
- **Otros ajustes**: opciones menos comunes de php.ini, ocultas de forma predeterminada.

### Node.js

- **Versión de Node.js**
- **Archivo de entrada**: ruta relativa a la raíz de documentos, por ejemplo `server.js` o `dist/index.js`.
- **Puerto de la aplicación**: déjalo vacío y la aplicación escucha en el socket Unix `/run/mpn-app/<website>/app.sock`, al que solo Nginx puede acceder (el valor predeterminado para los nuevos sitios web desde la versión 1.2.0). La ruta está en la variable de entorno `SOCKET`, y `PORT` contiene la misma ruta, de modo que `server.listen(process.env.PORT)` de Node.js sigue funcionando. Introduce un número de puerto y la aplicación escucha en `127.0.0.1` en `PORT`. En AlmaLinux, Rocky Linux y CentOS Stream las aplicaciones usan siempre un puerto.
- **RAM máxima**: una aplicación que supere este límite se detiene y se reinicia automáticamente.

### Python

- **Versión de Python**
- **Archivo de entrada**: una ruta, o `-m module_name`. La aplicación se ejecuta en el virtualenv propio del sitio web (`~/venv`).
- **Puerto de la aplicación**: igual que para Node.js; vacío significa un socket Unix. Una aplicación Python lee la ruta desde `SOCKET`, por ejemplo `gunicorn --bind unix:$SOCKET app:app`.

### Go / binario Linux

- Ruta del ejecutable relativa a la raíz, por ejemplo `app`. La aplicación debe escuchar en `127.0.0.1` en el puerto de la variable de entorno `PORT`; `HOST` también se establece en `127.0.0.1`.
- El panel ejecuta el binario con systemd como la cuenta del sitio, en la raíz y sin argumentos de línea de comandos. Nginx reenvía HTTP a un puerto TCP asignado automáticamente (no a un socket Unix).
- El puerto actual aparece en Resumen. Puedes cambiar la ruta del ejecutable y la RAM máxima; asegúrate de que la cuenta del sitio pueda ejecutar el archivo nuevo.

### Proxy inverso

- **Dirección upstream**: la dirección HTTP/HTTPS a la que Nginx reenvía las solicitudes.

## Raíz de documentos

Por defecto es `htdocs`. Puedes cambiar a un subdirectorio, por ejemplo `public` para Laravel. El panel crea el directorio si no existe.

## Aplicar los cambios

Haz clic en **Guardar ajustes**. El panel reconstruye la configuración y la valida antes de cargarla. Si la validación falla (por ejemplo, `nginx -t` informa de un error), el panel **mantiene la configuración en ejecución** y muestra el error detallado, de modo que el sitio web no se interrumpe.

## Eliminar un sitio web

La sección **Eliminar sitio web** está en la parte inferior de la pestaña y requiere escribir el nombre del sitio web para confirmar. De forma predeterminada solo elimina la configuración y da de baja el sitio en el panel. Marca "Eliminar también la cuenta del sistema, el directorio personal y todos los archivos" para eliminarlo todo.

## Redis y Memcached por sitio web

Desde la versión 1.2.7, primero instala **Redis** o **Memcached** en la página **Servicios**. Después abre la pestaña **Resumen** de un sitio web y activa la caché que necesite. Elige un valor de memoria entre **16 y 2048 MB**; el formulario usa **64 MB** de forma predeterminada. El panel muestra la ruta del socket que debe usar la aplicación. Tu aplicación o plugin debe estar configurado para conectarse a ese socket; activar una caché no configura automáticamente el almacenamiento en caché de la aplicación.

Cada sitio web ejecuta su propia instancia con su propia cuenta del sistema, en un socket Unix privado. Son instancias independientes, no una caché compartida expuesta en un puerto TCP público.

Los procesos de caché pertenecen al mismo `mpn-bg.slice` que los procesos en segundo plano del sitio web. Por tanto, su memoria cuenta dentro del presupuesto combinado de servicios en segundo plano (el 40 % de la RAM del servidor de forma predeterminada), en lugar de aportar una asignación adicional. MariaDB/MySQL, PostgreSQL y PHP-FPM quedan fuera de ese conjunto. Consulta [Servicios en segundo plano](/websites/background/) antes de dimensionar las cachés en un VPS pequeño.

Desactiva una caché desde la misma pestaña Resumen cuando el sitio web ya no la necesite.

## WHOIS y vencimiento del dominio

Abre WHOIS junto al botón para abrir el sitio. Si el registro publica el vencimiento, Mini Panel muestra los días restantes y fija un aviso desde los 30 días. Activa las alertas de sitios web en Telegram para recibir avisos a los 30, 7 y 1 días y al vencer.

## Compatibilidad de ionCube (1.5.0)

Mini Panel 1.5.0 muestra la disponibilidad al elegir PHP y en las extensiones PHP de la vista general del sitio. Solo permite activar tras verificar la compatibilidad. La tabla describe la validación del candidato, no una garantía del proveedor. Mantenga SELinux enforcing; Alpine sigue siendo experimental.

PHP sigue disponible sin ionCube. Seleccione una versión compatible si su aplicación lo requiere. Falta el cargador compatible o no superó la comprobación de ejecución.

| Sistema operativo | Arquitectura | Verificado (PHP) | Condicional / pendiente (PHP) | No disponible (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- No se incluye un cargador compatible con PHP 8.0.
- No se incluye un cargador compatible con Alpine ARM64 (musl).
- No se incluye un cargador Alpine compatible con PHP 5.6 o 7.0.
- El cargador ARM64 antiguo es incompatible con SELinux enforcing en EL9/10.

