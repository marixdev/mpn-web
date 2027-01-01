---
title: Añadir un sitio web
description: Crea un nuevo sitio web, elige su tipo y la configuración básica.
---

## Soporte y límites de 1.5.0

- RAM mínima 256 MiB; 512 MiB recomendados. Con 256 MiB: sitios estáticos, proxy inverso, PHP y CLI SQLite; se ocultan la gestión de bases, servicios pesados y aplicaciones en segundo plano. 128 MiB sin soporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC y paquetes musl nativos. Panel HTTPS fijo en 2610; publicación web (80/443) activa por defecto y SSH/SFTP independiente. MySQL y PageSpeed no están disponibles en Alpine; MariaDB, PostgreSQL y Valkey (protocolo Redis) sí en el perfil completo.
- PHP 5.6, 7.0–7.4, 8.0–8.5 y Node.js 18/20/22/24/26; versiones antiguas solo por compatibilidad. Resumen del sitio → extensiones PHP permite activar por sitio; ionCube se prepara cuando es compatible y permanece desactivado hasta activarlo. Los módulos integrados o no disponibles no se pueden cambiar.

Desde la página de [Sitios web](/websites/), desplázate hasta el formulario **Añadir sitio web** al final de la página, o ve directamente a `/sites/new`.

![Añadir un sitio web — PHP, Node.js, Python, Go, Estático, Proxy inverso](../../../../assets/screenshots/es/sites-new.png)

## Campos que debes rellenar

- **Nombre**: letras minúsculas, números y guiones, hasta 31 caracteres. También se convierte en el nombre de la cuenta del sistema (SSH/SFTP) y en el nombre del directorio personal.
- **Tipo**: PHP, Node.js, Python, Go / binario Linux, Estático o Proxy inverso. Consulta los detalles de cada tipo en [Descripción general de los sitios web](/websites/).
- **Dominio**: un dominio, por ejemplo `example.com`. Configura `www` y los dominios adicionales después, en la pestaña Resumen.
- Campos específicos de cada tipo:
  - **PHP**: versión de PHP (solo aparecen las versiones ya instaladas desde [Servicios](/services/)).
  - **Node.js**: versión de Node.js y archivo de entrada (por ejemplo, `server.js`).
  - **Python**: versión de Python y archivo o módulo de entrada (`-m myapp`).
  - **Go / binario Linux**: Ruta del ejecutable relativa a la raíz, por ejemplo `app`. La aplicación debe escuchar en `127.0.0.1` en el puerto de la variable de entorno `PORT`; `HOST` también se establece en `127.0.0.1`.
  - **Proxy inverso**: dirección upstream (HTTP o HTTPS) a la que se reenviarán las solicitudes.

## Cuenta SSH/SFTP

Cada sitio web tiene su propia cuenta del sistema. Deja la contraseña en blanco para que el panel genere una aleatoria, o escribe la tuya (de 12 a 64 caracteres, sin espacios en blanco, comillas ni acentos graves).

:::caution
La contraseña se muestra **una sola vez**, en la página de resultados justo después de la creación. El panel no la guarda en ningún sitio: cópiala y guárdala de inmediato.
:::

## Después de la creación

Haz clic en **Crear y aplicar**. El panel hará lo siguiente:

1. Creará la cuenta del sistema (si aún no existe).
2. Creará el directorio personal y el directorio web (`htdocs`, o el directorio que hayas indicado).
3. Generará la configuración de Nginx y la aplicará de inmediato (`nginx -t` se ejecuta antes de recargar).
4. Para PHP: aprovisionará un pool de PHP-FPM dedicado para el sitio web.
5. Para Node.js/Python/Go: creará un servicio de systemd dedicado que se inicia automáticamente con el servidor.

Si algo falla (por ejemplo, el nombre ya está en uso o la versión de PHP no está instalada), el panel muestra el error en el propio formulario y no crea nada.

## Desplegar un ejecutable Go o Linux

Desde Mini Panel 1.3.8, elige este tipo para una aplicación HTTP compilada; el panel no compila el código fuente.

1. Compila el ejecutable para la arquitectura Linux del servidor (amd64 para x86-64, arm64 para ARM64). Súbelo a la raíz del sitio con el gestor de archivos y concede permiso de ejecución a la cuenta del sitio, por ejemplo `0700`.
2. Abre Resumen y pulsa Aplicar para iniciar el servicio. Si falla, consulta Registros → Aplicación. Apunta el dominio al servidor y emite un certificado en la pestaña SSL.

El panel ejecuta el binario con systemd como la cuenta del sitio, en la raíz y sin argumentos de línea de comandos. Nginx reenvía HTTP a un puerto TCP asignado automáticamente (no a un socket Unix).

## Siguientes pasos

- Abre el nuevo sitio web para ver su [pestaña Resumen](/websites/overview-tab/).
- En los sitios web PHP, puedes instalar WordPress o un framework de PHP directamente desde la pestaña Resumen. Consulta [WordPress](/websites/wordpress/).
- Añade [SSL](/websites/ssl/) cuando el DNS del dominio apunte a este servidor.
