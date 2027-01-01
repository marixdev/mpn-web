---
title: Instalación
description: "Instala Mini Panel en un VPS con Debian, Ubuntu, AlmaLinux o Rocky Linux con un solo comando y luego actualízalo en el mismo lugar."
---

:::note
Alpine 3.25: instale curl con `apk add curl` si falta. Los sitios son públicos por defecto en IPv4 e IPv6 (80/443); permita esos puertos en el cortafuegos del proveedor. El panel usa el puerto fijo 2610. Haga copias antes de actualizar; restaurar el binario no restaura todos los datos. Alpine permite desinstalar Mini Panel desde la página de actualización o con `mpn uninstall`, con copia previa opcional de los sitios. Exporte por separado el correo y DNS antes de desinstalar.
:::

## Soporte y límites de 1.5.0

- RAM mínima 256 MiB; 512 MiB recomendados. Con 256 MiB: sitios estáticos, proxy inverso, PHP y CLI SQLite; se ocultan la gestión de bases, servicios pesados y aplicaciones en segundo plano. 128 MiB sin soporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC y paquetes musl nativos. Panel HTTPS fijo en 2610; publicación web (80/443) activa por defecto y SSH/SFTP independiente. MySQL no está disponible en Alpine; MariaDB, PostgreSQL y Valkey (protocolo Redis) sí en el perfil completo.
- Se corrige la detección de RAM en systemd: los límites por proceso ya no ocultan funciones incorrectamente.
- Nginx 1.30.9 en todas las familias. PageSpeed en Debian/Ubuntu, EL y Alpine amd64/arm64 con el perfil de memoria completo (512 MiB nominales o más); ModSecurity con OWASP CRS está disponible en las tres familias y se instala automáticamente al activarlo en Alpine con el perfil completo. Mantener SELinux enforcing.

## Requisitos

- Un VPS con Debian 12/13, Ubuntu 22.04/24.04/26.04, o AlmaLinux, Rocky Linux, CentOS Stream 9/10; arquitectura x86_64 o arm64 (aarch64). Alpine Linux 3.25 (OpenRC, amd64/arm64).
- Al menos 256 MiB de RAM.
- Acceso root (o `sudo`).
- Una dirección IP pública; el nombre de dominio es opcional y se puede añadir más tarde.

## Instalación

Conéctate por SSH al VPS como root y ejecuta:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

El instalador:

1. Comprueba el sistema operativo y la arquitectura, y se detiene si no son compatibles.
2. Descarga el programa `mpn` desde la [última versión en GitHub](https://github.com/marixdev/mini-panel/releases/latest) y lo verifica. `SHA256SUMS` solo se considera de confianza después de verificar su firma minisign con la clave de la versión (con `openssl`, sin descargar nada adicional); después, el programa debe coincidir con su SHA-256. Si falta la firma, es incorrecta o hay una discrepancia, el instalador se detiene y no instala nada.
3. Nginx 1.30.9 en todas las familias. PageSpeed en Debian/Ubuntu, EL y Alpine amd64/arm64 con el perfil de memoria completo (512 MiB nominales o más); ModSecurity con OWASP CRS está disponible en las tres familias y se instala automáticamente al activarlo en Alpine con el perfil completo. Mantener SELinux enforcing.
4. Instala el panel como dos servicios, `mpn-web` (sin privilegios, escuchando solo en un socket Unix que únicamente Nginx puede abrir) y `mpn-root` (el ayudante con privilegios), con un certificado TLS autofirmado para que el panel sirva HTTPS desde el principio.
5. Muestra las instrucciones y el **enlace de configuración**, con el formato `https://<your-ip>:2610/setup?t=…`. El enlace incluye una clave de un solo uso para crear la cuenta de administrador.

La instalación tarda unos minutos, según la velocidad de la red.

El instalador verifica la firma minisign de SHA256SUMS y la suma del programa. PHP, Node.js y bases de datos son opcionales. PHP 5.6, 7.0–7.4, 8.0–8.5 y Node.js 18/20/22/24/26; versiones antiguas solo por compatibilidad. Resumen del sitio → extensiones PHP permite activar por sitio; ionCube se prepara cuando es compatible y permanece desactivado hasta activarlo. Los módulos integrados o no disponibles no se pueden cambiar.

<span id="installation-statistics"></span>

## Estadísticas de instalación

Después de una **instalación nueva correcta**, `install.sh` envía un informe HTTPS a `https://mpanel.biz/api/installations` para que la página de inicio pueda mostrar cuántas veces se ha instalado Mini Panel. El instalador muestra un aviso antes de enviarlo. Las actualizaciones, las reejecuciones y las instalaciones fallidas no se cuentan.

- **Se envía:** un identificador unidireccional, su origen (`hardware`, `machine` o `random`), la versión del panel y la plataforma de VPS detectada (o `unknown`).
- **No se envía:** el enlace de configuración, las credenciales, el nombre de host, los dominios, los archivos de los sitios web, el contenido de las bases de datos, el UUID de hardware sin procesar ni `/etc/machine-id`.
- **Se cuenta una sola vez:** el identificador se guarda en `/var/lib/mpn/install-statistics/` (solo root), de modo que un servidor se cuenta una vez aunque cambie su IP.
- **Privacidad:** las IP sin procesar no se almacenan ni se registran. Se conserva un hash con clave para limitar la frecuencia de solicitudes y se elimina después de 48 horas.
- **Sin efecto en la instalación:** la solicitud espera como máximo tres segundos. Si falla, la instalación se completa igualmente. No hay telemetría recurrente ni servicio en segundo plano.

El total es una estimación de las instalaciones registradas, no de usuarios o servidores únicos: reinstalar o clonar un sistema operativo puede cambiar o duplicar el identificador.

### Opciones

| Variable | Significado |
|---|---|
| `MPN_VERSION` | Instala una versión fija, por ejemplo `1.0.0`. El valor predeterminado es la última versión. |
| `MPN_PANEL_PORT` | Puerto HTTPS del panel. El valor predeterminado es `2610`. Alpine: 2610. |

Ejemplo:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

Para leer el instalador antes de ejecutarlo:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

El instalador no instala un programa que no pueda verificar. Para comprobar la firma tú mismo, descarga `SHA256SUMS` y `SHA256SUMS.minisig` de la versión y ejecuta [minisign](https://jedisct1.github.io/minisign/) con la clave de la versión:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

El comentario de confianza de una firma válida dice `mpn <version>`. Esta clave es la misma que usa `mpn update`.

## AlmaLinux, Rocky Linux y CentOS Stream

En estos sistemas, Mini Panel hace algunas cosas de forma distinta a Debian y Ubuntu:

- Nginx 1.30.9 proviene del repositorio de nginx.org y se bloquea con `dnf versionlock`, por lo que `dnf upgrade` no lo modifica.
- PHP 7.4 y posteriores provienen del repositorio Remi (que requiere EPEL, el cual activa el instalador). PHP 7.0 a 7.3 y el módulo ModSecurity los compila el proyecto y se verifican con SHA-256.
- MariaDB proviene de rpm.mariadb.org y MySQL de repo.mysql.com. La versión 10 solo tiene MySQL 8.4, porque repo.mysql.com no publica MySQL 8.0 para ella.
- **SELinux permanece activado.** El panel etiqueta las carpetas de los sitios web, los registros, los sockets de PHP-FPM y sus propios puertos, por lo que no es necesario desactivar SELinux.
- **firewalld se desactiva.** El panel gestiona el cortafuegos con nftables en la página [Cortafuegos](/firewall/).
- PHP 7.0 a 7.3 en la versión 10 no tienen la extensión `intl`.

## Después de instalar

1. Abre el enlace de configuración que mostró el instalador y crea la cuenta de administrador. Consulta [Configuración inicial](/setup/).
2. Ve a la página [Servicios](/services/) para instalar PHP, Node.js y una base de datos según lo necesites.
3. [Añade un sitio web](/websites/add/), apunta su dominio a la IP del servidor y luego activa [SSL](/websites/ssl/).

Si tu proveedor de VPS tiene su propio cortafuegos, abre los puertos TCP 80 y 443 y el puerto del panel (2610 de forma predeterminada).

:::caution
El instalador **no** crea una cuenta de administrador. La página de configuración solo se abre con el enlace que incluye la clave, de modo que alguien que conozca la dirección del panel no puede crear la cuenta. Mantén el enlace en privado y crea la cuenta de inmediato. Si lo pierdes, inicia sesión por SSH y ejecuta `mpn web setup-link`.
:::

## Actualización

Desde la versión 1.2.0 se actualiza dentro del panel: haz clic en **Actualizar** en el menú principal, luego en **Buscar actualizaciones** y después en **Actualizar**. Desde un terminal, ejecuta:

```bash
mpn update -apply
```

El panel instala una versión solo si su firma coincide con la clave integrada en el programa, por lo que se rechaza un archivo alterado en el camino. El programa en ejecución se conserva como `/usr/local/bin/mpn.prev` y se restaura si el panel no responde después de la actualización. El panel se reinicia durante la actualización; recarga la página después de aproximadamente un minuto.

Un servidor con la versión 1.1.x o anterior aún no tiene este comando: ejecuta el comando de instalación una vez más. El instalador descarga la última versión, reemplaza los programas `mpn` y `mpn-cloud` y ejecuta `mpn panel migrate` para actualizar la configuración. Se conservan los sitios web, las bases de datos y la cuenta de administrador.

## Desinstalación

Desde la versión 1.2.7, abre la página **Actualizar** y elige **Desinstalar**. Selecciona un modo y escribe el nombre de host del servidor para confirmar:

- **Primero copia de seguridad:** hace una copia de seguridad de cada sitio web en `/root/mpn-backups-<time>`, junto con la clave de firma de copias de seguridad, antes de eliminar el panel y sus componentes administrados. Si la copia de seguridad falla, la desinstalación se detiene antes de eliminar nada.
- **Eliminar todo:** elimina el panel y sus componentes administrados sin crear estas copias de seguridad.

Es una eliminación de todo el servidor, no la eliminación de un solo sitio web o servicio. Copia las copias de seguridad importantes fuera del VPS de antemano. El panel deja de estar disponible durante la eliminación.

Para inspeccionar el plan por SSH sin cambiar nada:

```sh
sudo mpn uninstall -mode backup
```

Solo después de revisar el plan, ejecútalo añadiendo `-confirm YOUR_HOSTNAME -apply`, sustituyendo `YOUR_HOSTNAME` por el nombre de host real del servidor. El modo `all` omite el paso de copia de seguridad.
