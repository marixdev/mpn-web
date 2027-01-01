---
title: Copias de seguridad
description: Copias de seguridad nocturnas y manuales, cuántas copias se conservan, cómo restaurarlas y cómo copiarlas fuera del servidor a Google Drive, S3, B2, SFTP y otros 50 proveedores de almacenamiento.
---

## Soporte y límites de 1.5.0

- Copias con instantáneas SQLite coherentes con WAL; restauración sin sobrescribir un ID existente. En Alpine, el agente DNS usa OpenRC por separado; DNS autoritativo necesita TCP y UDP 53.

La pestaña **Backups** gestiona las copias de seguridad de los archivos y las bases de datos de un sitio web.

## Copias automáticas

Cada noche, hacia las 03:30, se hace una copia de seguridad de cada sitio web. Las copias se guardan en este servidor (`/var/backups/mpn`), por lo que **no te protegen si se pierde el servidor**. Activa la [copia externa](#off-site-backup) que se describe más abajo.

## Copias que se conservan

La tarjeta **Backups to keep** define cuántas de las copias más recientes del sitio web se conservan, de 1 a 365. El valor es 7 hasta que lo cambies.

- La copia nocturna, una copia hecha con **Back up** y la copia al almacenamiento externo conservan ese mismo número.
- Un número menor elimina de inmediato las copias más antiguas del sitio web.
- Cada sitio web tiene su propio número.

Por SSH: `mpn backup keep -site NAME -n 3 -apply` (sin `-n`, muestra el número actual).

## Conservadas en este servidor

Cuando la [copia externa](#off-site-backup) está activada para un sitio web, la tarjeta también muestra **Kept on this server**, de 0 hasta el número indicado arriba. Las copias que superen ese número se eliminan del servidor, pero solo después de comprobar por completo la copia de cada una en el almacenamiento; una copia que no se puede comprobar se queda. El almacenamiento sigue conservando el número completo.

- Al guardar el número se inicia una copia de inmediato, de modo que las copias antiguas desaparecen en pocos minutos y no la noche siguiente. La página no se actualiza sola: recárgala.
- 0 no conserva ninguna en el servidor durante más tiempo del que dura una copia. Una copia cuya transferencia falló se queda en el servidor.
- Si ya hay una copia en curso, el número se guarda y las copias antiguas se eliminan después de la siguiente copia.

Por SSH: `mpn backup local -site NAME -n 2 -apply` (sin `-n`, muestra el número actual). Solo funciona para un sitio web con la copia externa activada.

## Lista de copias

Cada fila muestra **Time**, **State** (Complete / Incomplete / Unreadable), **Content** (Files, DB) y **Size**.

## Copia ahora

Haz clic en **Back up** en la sección **Back up now** para crear una copia manual, por ejemplo antes de actualizar WordPress.

## Restauración

Haz clic en **Restore** en la copia que quieras y elige archivos, base de datos o ambos.

:::caution
Al restaurar, los archivos y las tablas de la base de datos que coinciden en el servidor se reemplazan por las versiones de la copia. Los archivos y las tablas creados después de la copia se mantienen. Si el estado actual es importante, haz antes una copia nueva.
:::

## Copia externa

Después de cada copia nocturna, la copia nueva se envía al almacenamiento que elijas, de modo que las copias sobrevivan a un fallo del servidor. La conexión es común a todos los sitios web; cada sitio web activa o desactiva la copia por separado.

### Proveedores de almacenamiento

La lista **Choose the storage** tiene un cuadro de búsqueda. Ofrece:

| Almacenamiento | Qué necesitas |
|---|---|
| **Google Drive** | Un Client ID y un Client secret de Google Cloud Console. Consulta [Google Drive](#google-drive). |
| **Google Drive (rclone token)** | Un token de `rclone authorize "drive"` en tu ordenador. Consulta [Obtener un token](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, otros S3) | Access key ID, secret access key, bucket; el endpoint y la región dependen del proveedor. Para Cloudflare R2 el endpoint es `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID y application key, preferiblemente limitadas a un bucket. El bucket debe existir. |
| **SFTP** | Host, puerto, usuario, una contraseña o una clave privada sin frase de contraseña, y la **clave del host** como `ssh-ed25519 AAAA…` (obtenla con `ssh-keyscan -t ed25519 <host>` en una máquina de confianza). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | La dirección WebDAV y una cuenta. Para Nextcloud la dirección es `https://<host>/remote.php/dav/files/<user>/`; usa una contraseña de aplicación. |
| **FTP** | Host, puerto, usuario, contraseña. TLS (FTPS) está activado por defecto; desactívalo solo cuando el servidor FTP no lo admita, porque entonces la contraseña y los datos viajan sin cifrar por la red. |

La lista incluye además el resto del almacenamiento que admite rclone. Sus campos son las opciones propias de rclone, en inglés.

- **Inicio de sesión mediante navegador** (consulta [Iniciar sesión en un almacenamiento](#signing-in-to-a-storage)): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Claves, cuenta o dirección**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (y Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (recurso compartido de Windows, NAS), Hadoop HDFS.

### Conectar

1. En la pestaña **Backups**, en la tarjeta **Off-site backup**, bajo **Choose the storage**, elige un tipo y rellena los campos. **Folder in the storage** es opcional; coloca las copias en una carpeta propia, como `server1`.
2. Haz clic en **Connect and test**. El panel escribe un archivo pequeño, lo lee y lo elimina; la conexión solo se guarda si las tres operaciones funcionan. En caso contrario, indica qué paso falló y no guarda nada.
3. Para cada sitio web, haz clic en **Enable copying**. También puedes hacer clic en **Copy now** para ejecutar una copia en segundo plano.

Las copias se guardan en `mpn-backups/<website>/<time>/`. El almacenamiento conserva tantas copias como indique [Backups to keep](#backups-to-keep) del sitio web y elimina las más antiguas. Una copia interrumpida continúa la próxima vez con lo que falta.

### Iniciar sesión en un almacenamiento

Para el almacenamiento en el que se inicia sesión mediante el navegador (Google Drive, OneDrive, Dropbox, Box, pCloud y los demás de la lista anterior), elígelo y haz clic en **Sign in to …**. No hace falta instalar nada en tu ordenador.

1. Haz clic en el enlace que muestra el panel y permite el acceso.
2. A continuación, el almacenamiento muestra un código, o el navegador muestra una página que no se puede alcanzar (`localhost:53682`). Es lo esperado. Copia el código, o la dirección completa de la barra de direcciones.
3. Pégalo en el panel y haz clic en **Connect**. El panel prueba el almacenamiento con un archivo pequeño.

El inicio de sesión se puede completar hasta la hora que muestra el panel, y se puede cancelar. **Use your own app** usa tu propio client ID y secret. Sin ello, el inicio de sesión usa la aplicación de rclone, que comparten todos los usuarios de rclone y que el proveedor puede ralentizar.

Si esto no funciona con un almacenamiento, crea un token en tu propio ordenador como se describe a continuación y pégalo.

### Obtener un token con rclone authorize

El inicio de sesión anterior basta para la mayoría de las personas. Usa un token si lo prefieres o si el inicio de sesión no funciona. El almacenamiento que inicia sesión mediante el navegador (Google Drive con token, OneDrive, Dropbox, Box, pCloud…) necesita un token creado en tu propio ordenador con [rclone](https://rclone.org/downloads/). No hace falta instalar nada en el servidor.

Los comandos siguientes usan `drive` (Google Drive). Para otro almacenamiento, pon su tipo en su lugar:

| Almacenamiento | Tipo |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. Descarga rclone para tu ordenador y descomprímelo.**

| Sistema | Descarga |
|---|---|
| Windows (64 bits) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows en ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64 bits) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64 bits) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Abre un terminal en la carpeta descomprimida y ejecuta rclone authorize.**

- **Windows**: abre la carpeta que contiene `rclone.exe`, haz clic en la barra de direcciones, escribe `cmd` y pulsa Intro. Se abre un símbolo del sistema en esa carpeta. Ejecuta:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: en Terminal, ve a la carpeta (escribe `cd `, arrastra la carpeta a la ventana y pulsa Intro). La primera vez, quita la cuarentena de la descarga y luego ejecuta rclone:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: en un terminal, en la carpeta descomprimida:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Con Homebrew (macOS) o un gestor de paquetes puedes instalar rclone en su lugar (`brew install rclone`, o `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) y ejecutar `rclone authorize "drive"` en cualquier lugar.

**3. Permite el acceso en el navegador.**

rclone abre tu navegador. Inicia sesión en la cuenta que guardará las copias y haz clic en **Allow**. El navegador muestra entonces *Success!* en una dirección `http://127.0.0.1:53682/`. Si el navegador no se abre, copia el enlace `http://127.0.0.1:53682/auth?state=…` del terminal en un navegador del mismo ordenador. Mantén el terminal abierto hasta que imprima el token.

**4. Copia el token.**

El terminal imprime:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Copia el JSON desde `{` hasta `}`. Copiar también las líneas con flechas funciona: el panel las elimina.

**5. Pégalo en el panel.**

En **Choose the storage**, abre **Google Drive (rclone token)**, pega el JSON en **OAuth Access Token as a JSON blob** (el campo `token`), deja vacíos los demás campos y haz clic en **Connect and test**.

:::note
- Si dejas vacíos **Google Application Client Id** y **Client Secret**, se usa la clave compartida de rclone. Funciona, pero Google limita la velocidad conjunta de todos los usuarios de rclone, así que las copias grandes pueden ser lentas. Para obtener la velocidad completa, [crea tu propio client ID](https://rclone.org/drive/#making-your-own-client-id) y ejecuta `rclone authorize "drive" "<client id>" "<client secret>"`; después escribe el mismo ID y secret en el panel.
- Un token de `rclone authorize "drive"` da acceso a todo el Drive. Si el panel solo debe ver sus propios archivos, usa [tu propio cliente OAuth](#google-drive).
- El token es la llave de la cuenta. No lo envíes a nadie; el panel lo guarda en un archivo que solo root puede leer.
:::

### Google Drive

Hay dos formas de conectar Google Drive:

- **Con un token** (arriba): la más rápida, no hay que configurar nada en Google.
- **Con tu propio cliente OAuth**: el panel solo pide el ámbito `drive.file`, por lo que solo ve los archivos que crea.

Para usar tu propio cliente OAuth:

1. En [Google Cloud Console](https://console.cloud.google.com/), crea un proyecto (o elige uno).
2. **APIs & Services → Library**: busca **Google Drive API** y haz clic en **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): elige **External**, rellena el nombre de la aplicación y tu correo electrónico, y en **Audience** añade tu cuenta de Google como **Test user** (o haz clic en **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, tipo **TVs and Limited Input devices**. Copia el **Client ID** y el **Client secret**.
5. En el panel, abre **Google Drive** (no el que dice "rclone token"), introduce ambos y haz clic en **Connect Google Drive**.
6. Abre la dirección que se muestra, inicia sesión en Google e introduce el código; luego vuelve y haz clic en **I have authorized access**.

:::note
Mientras la aplicación está en **Testing**, Google cierra la sesión a los 7 días y la copia se detiene con un mensaje para volver a conectar. Publica la aplicación (paso 3) para evitarlo; Google no necesita verificar una aplicación que solo usas tú.
:::

### Restaurar desde el almacenamiento externo

Haz clic en **View backups in the storage** para listar las copias del sitio web y luego en **Download to server** en la que necesites. La descarga se ejecuta en segundo plano. El panel comprueba cada archivo y solo acepta una copia firmada por esta máquina (consulta más abajo). Una vez descargada, restáurala desde la lista de la parte superior de la pestaña como cualquier otra copia.

### Firmas de las copias

Desde la versión 1.2.0, el MANIFEST de cada copia registra el SHA-256 de cada archivo y una firma HMAC hecha con la clave propia de la máquina, `/etc/mpn/backup.key` (legible solo por root). Quien pueda modificar el almacenamiento no podrá introducir en tu servidor una copia falsificada.

:::caution
Las copias hechas con 1.1.x o anteriores no están firmadas, por lo que no se pueden descargar desde el almacenamiento externo. Las copias que están en el servidor se restauran como antes. Al pasar a un servidor nuevo, copia también `/etc/mpn/backup.key` si quieres descargar allí las copias antiguas.
:::

:::note
Las copias contienen tanto la base de datos como los archivos, así que cópialas solo a un almacenamiento de confianza. Las credenciales del almacenamiento solo las puede leer root.
:::

**Disconnect** elimina del servidor las credenciales del almacenamiento (en Google Drive con tu propio cliente OAuth, también revoca el acceso en Google). Las copias que ya están en el almacenamiento permanecen allí. Esto se aplica a todos los sitios web.

## Bases de datos PostgreSQL

Desde la versión 1.2.7, las copias de los sitios web también vuelcan las bases de datos PostgreSQL con `pg_dump` y las restauran con `psql`. El motor registrado de la base de datos determina qué herramienta se usa. Restaura en un servidor que tenga instalado el motor de base de datos correspondiente; esto no convierte datos de PostgreSQL a MySQL ni al revés.
