---
title: Seguridad
description: El certificado SSL del propio panel, el firewall de aplicaciones web ModSecurity con las reglas OWASP, fail2ban y las direcciones de los visitantes detrás de Cloudflare.
---

![La página Seguridad](../../../../assets/screenshots/es/security.png)

La página **Seguridad** abarca: el certificado SSL del propio panel, el bloqueo de ataques a los sitios web (ModSecurity con las reglas OWASP), el bloqueo automático de las direcciones que intentan adivinar contraseñas (fail2ban) y, de forma opcional, el análisis de malware con YARA.

## Certificado SSL del panel

La primera tarjeta muestra qué certificado usa el panel. Una instalación nueva usa un certificado **autofirmado**, por lo que los navegadores advierten de que la conexión no es segura cuando abres el panel por dirección IP. Emite un certificado para un dominio para eliminar la advertencia.

El panel (puerto 2610) y phpMyAdmin (puerto 2611) comparten un mismo certificado, de modo que emitirlo una sola vez elimina la advertencia en ambos puertos.

| Origen | Significado |
|---|---|
| **Autofirmado** | El valor predeterminado. Los navegadores muestran una advertencia; úsalo solo hasta que tengas un dominio |
| **Let's Encrypt** | Gratuito, se renueva automáticamente 30 días antes de caducar (con el mismo temporizador que los certificados de los sitios web) |
| **Certificado personalizado** | Un certificado que compraste u obtuviste en otro lugar. No se renueva automáticamente |

Una vez instalado un certificado, la tarjeta muestra el dominio, el origen y las direcciones de acceso. Aparece una advertencia si el certificado **no cubre** el dominio en uso.

### Emitir con Let's Encrypt

1. Elige un dominio independiente para el panel, por ejemplo `panel.example.com`. No uses el nombre de un sitio web, el panel lo rechaza.
2. Apunta el registro **A** del dominio a la dirección IP del servidor. La tarjeta muestra la IP que debes usar.
3. Abre el puerto 80 a Internet, incluido el firewall de tu proveedor de VPS.
4. Introduce el dominio y haz clic en **Emitir certificado**.

El panel comprueba primero el DNS. Si el dominio todavía no apunta al servidor, informa del problema en lugar de enviar una solicitud que sería rechazada. Para la verificación, el panel abre un bloque de servidor de Nginx en el puerto 80 solo para el dominio del panel. Este responde al desafío de Let's Encrypt y envía el resto de las solicitudes al puerto del panel. Este flujo del panel emite certificados únicamente para nombres de dominio.

### Pegar un certificado personalizado

Introduce el dominio y después los campos **Certificado**, **Clave privada** y **Cadena intermedia** (opcional), igual que en la [pestaña SSL de un sitio web](/websites/ssl/). El certificado debe cubrir el dominio indicado. Para un certificado de origen de Cloudflare o una CA privada, marca la opción para instalarlo aunque los navegadores no confíen en la cadena.

:::caution
Un certificado personalizado no se renueva automáticamente. Pega uno nuevo antes de que caduque.
:::

### Direcciones de acceso

Cuando un certificado coincide con el dominio, la tarjeta muestra las direcciones que funcionan:

- Panel: `https://domain:2610`, phpMyAdmin: `https://domain:2611`.
- Con un certificado de Let's Encrypt o personalizado que coincida con el nombre, Nginx también sirve el dominio en el puerto 443: el panel en `https://domain` y phpMyAdmin en `https://domain/pma/`. Abrir el panel por IP sigue usando los dos puertos anteriores.

:::note
Una sesión iniciada está vinculada a la dirección con la que se creó. Después de cambiar el certificado, abre el panel con el nuevo dominio e inicia sesión de nuevo.
:::

### Volver a autofirmado

Abre **Volver al certificado autofirmado** y haz clic en **Usar certificado autofirmado**. El panel deja de responder en ese dominio y solo es accesible por dirección IP con el certificado autofirmado.

## Firewall de aplicaciones web

Inspecciona cada solicitud enviada a un sitio web para bloquear inyección SQL, XSS, lecturas de archivos no autorizadas, ejecución remota de comandos y escáneres. Se aplica a todos los sitios web. El panel y phpMyAdmin están exentos.

| Modo | Significado |
|---|---|
| **Desactivado** | Sin inspección, sin paquete instalado |
| **Solo detectar** | Registra las solicitudes que las reglas bloquearían, pero las deja pasar |
| **Bloquear** | Bloquea las solicitudes que infringen las reglas y devuelve 403 |

:::tip
Usa **Solo detectar** durante unos días antes de cambiar a **Bloquear**, para ver si algún complemento o código personalizado se bloquea por error.
:::

La primera vez, el panel instala `libnginx-mod-http-modsecurity` y `modsecurity-crs`. El conjunto de reglas usa entre 30 y 60 MB de RAM. Las solicitudes detectadas se guardan en `/var/log/mpn/modsec_audit.log` (se conservan 7 días). Las solicitudes realmente bloqueadas también se escriben en `/var/log/mpn/sites/<website>/error.log`.

En Alpine 3.25 (AMD64/ARM64), ModSecurity con OWASP CRS está disponible con el perfil completo (512 MiB nominales o más). Seleccionar detección o bloqueo en Seguridad instala automáticamente el módulo nativo verificado de Nginx 1.30.9. Desactivar descarga el módulo; se oculta a 256 MiB. Registro de auditoría de Alpine: `/var/log/mpn-modsec/audit.log`.

## Direcciones de visitantes detrás de Cloudflare

Cuando los sitios web pasan por el proxy de Cloudflare, Nginx solo ve las direcciones de Cloudflare. Activa la tarjeta **Direcciones de visitantes detrás de Cloudflare** para que los registros, fail2ban y el firewall vean la dirección real del visitante. Desde un terminal: `mpn security cloudflare -on -apply`.

Nginx toma la dirección de la cabecera `CF-Connecting-IP` solo en las conexiones que proceden de las redes publicadas de Cloudflare; la cabecera enviada por cualquier otro origen se ignora. Desactivado de forma predeterminada.

## fail2ban

Bloquea una dirección IP tras varios inicios de sesión incorrectos por SSH o en el panel, y tras muchas solicitudes bloqueadas por las reglas OWASP. Un bloqueo dura 1 hora.

- **Direcciones que nunca se bloquean**: una IP o red por línea. Tu IP actual siempre se añade cuando lo activas.
- **Jails**: SSH, Inicio de sesión del panel, Bloqueadas por reglas OWASP. La tabla muestra los fallos, las direcciones bloqueadas actualmente y el total de bloqueadas.
- **Desbloquear**: levanta el bloqueo de una dirección de inmediato.

## Análisis de malware con YARA

Desde la versión 1.2.7, **Seguridad → Análisis de malware** puede analizar el PHP y el JavaScript de los sitios web en busca de patrones asociados con webshells, puertas traseras y mineros de Node.js. Actívalo para instalar YARA y habilitar análisis nocturnos; **Analizar ahora** ejecuta una comprobación de inmediato. La página muestra los hallazgos por sitio web, y un hallazgo puede ignorarse después de revisarlo.

La tarea nocturna se ejecuta con baja prioridad de CPU y de disco, limitada al 25 % de un núcleo de CPU. Normalmente lee solo los archivos nuevos o modificados, omite `node_modules` y `vendor`, y omite los archivos de más de 2 MB. Estas exclusiones implican que no inspecciona todos los archivos. Un hallazgo requiere investigación; un resultado limpio no demuestra que un sitio web esté libre de malware. El analizador solo informa: no pone en cuarentena, elimina ni modifica archivos del sitio web.

Comandos SSH (ejecutar como root):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

Para ignorar un hallazgo revisado, usa `mpn scan ignore -site example-com -file path/to/file.php -apply`. La ruta es relativa a la raíz de documentos de ese sitio web.
