---
title: Resumen de sitios web
description: Consulta tus sitios web y descubre qué tipos de sitio admite Mini Panel.
---

## Soporte y límites de 1.5.0

- RAM mínima 256 MiB; 512 MiB recomendados. Con 256 MiB: sitios estáticos, proxy inverso, PHP y CLI SQLite; se ocultan la gestión de bases, servicios pesados y aplicaciones en segundo plano. 128 MiB sin soporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC y paquetes musl nativos. Panel HTTPS fijo en 2610; publicación web (80/443) activa por defecto y SSH/SFTP independiente. MySQL y PageSpeed no están disponibles en Alpine; MariaDB, PostgreSQL y Valkey (protocolo Redis) sí en el perfil completo.
- PHP 5.6, 7.0–7.4, 8.0–8.5 y Node.js 18/20/22/24/26; versiones antiguas solo por compatibilidad. Resumen del sitio → extensiones PHP permite activar por sitio; ionCube se prepara cuando es compatible y permanece desactivado hasta activarlo. Los módulos integrados o no disponibles no se pueden cambiar.

La página **Sitios web** es la página principal del panel: muestra todos los sitios web que se están ejecutando actualmente en el servidor.

![Página de lista de sitios web con un sitio PHP en ejecución, demo-com](../../../../assets/screenshots/es/websites.png)

## Información que se muestra de cada sitio web

- **Nombre**: el nombre de sistema del sitio web (se usa como nombre de la cuenta SSH/SFTP y del directorio personal).
- **Tipo**: PHP, Node.js, Python, Go / binario Linux, Estático o Proxy inverso.
- **Dominio**: el dominio principal; los dominios adicionales se agrupan como "+N dominios más".
- **Detalles**: la versión del entorno de ejecución (PHP 8.4, Node 22...) o la dirección upstream (en el caso del proxy inverso).
- **SSL**: indica si hay un certificado TLS instalado.

## Tipos de sitio web

| Tipo | Uso | Raíz de documentos predeterminada |
|---|---|---|
| **PHP** | WordPress, Laravel, código PHP personalizado | `htdocs` (o `public` cuando se usa un framework de PHP) |
| **Node.js** | Aplicaciones Node de larga duración (Express, Next.js...) | el directorio elegido al crearlo |
| **Python** | Flask, Django, FastAPI, ejecutados en su propio virtualenv | el directorio elegido al crearlo |
| **Go / binario Linux** | Ejecuta una aplicación HTTP compilada para Linux, en Go u otro lenguaje, como servicio del sitio. | el directorio elegido al crearlo |
| **Estático** | HTML/CSS/JS simples, sin procesamiento en el servidor | `htdocs` |
| **Proxy inverso** | Reenvía las solicitudes a otra dirección (una aplicación que se ejecuta en otro host o puerto) | no aplica |

Cada tipo tiene pestañas de ajustes distintas al abrir la página de detalle de un sitio web. Consulta [Añadir un sitio web](/websites/add/) y [Pestaña Resumen](/websites/overview-tab/).

## Qué puedes hacer desde aquí

- [Añadir un sitio web nuevo](/websites/add/)
- Haz clic en el nombre de un sitio web para abrir su página de detalle, con pestañas: Resumen, Bases de datos, Copias de seguridad y más. Los ajustes de SSH/SFTP están en Resumen.
- **Aplicar**: recarga la configuración de Nginx del sitio web (útil después de una edición manual, o si la configuración en ejecución parece no coincidir con los ajustes guardados).
- **Eliminar**: borra el sitio web del servidor (con un paso de confirmación antes de hacerlo).

## Gestionar procesos de Node.js existentes con PM2

En un sitio web Node.js, abre **PM2**. Introduce la ruta absoluta al ejecutable de PM2 y, si usas un directorio personalizado, el `PM2_HOME` del usuario de Linux del sitio web. Haz clic en **Listar procesos**. El panel muestra los procesos cuyos directorios de trabajo están dentro del sitio y te permite iniciar, detener o reiniciar cada uno.

Conserva el upstream de Nginx existente al adoptar una aplicación. Si systemd ya inicia la aplicación, planifica el traspaso para que solo un gestor de procesos la inicie.

## Desplegar un sitio web estático desde CI

En Debian o Ubuntu, abre **Despliegue** en un sitio estático con HTTPS público y una configuración de Nginx generada por el panel. Activa los despliegues y copia la URL y el token de un solo uso que se muestran en la configuración de tu CI como `DEPLOY_URL` y `DEPLOY_TOKEN`. Guarda el token como secreto.

Después de la compilación, comprime en ZIP el contenido del directorio de salida con `index.html` en la raíz. Los límites son 64 MiB comprimido y 256 MiB descomprimido.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Usa la misma pestaña para volver a la compilación anterior o rotar el token.

## Herramientas del sitio web

- En Cloudflare DNS, conecta un token con Zone Read y DNS Edit para las zonas que quieras gestionar.
- Website Speed Test mide la respuesta HTTP desde el servidor del panel. Elige dominio y dispositivo. CheckHost añade ubicaciones y PageSpeed Insights añade Lighthouse con una clave API de Google. Exporta el informe como CSV o HTML.
