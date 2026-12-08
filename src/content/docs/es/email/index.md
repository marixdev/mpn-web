---
title: Correo electrónico
description: Su propio servidor de correo con Postfix, Dovecot y OpenDKIM; dominios, buzones y alias.
---

![La página de correo electrónico del panel](../../../../assets/screenshots/en/email.png)

La página **Email** gestiona el servidor de correo de todo el servidor: recibe y envía correo para los dominios de sus sitios web, y los buzones se leen mediante IMAP. El servidor de correo solo se instala cuando lo activa.

## Activar el servidor de correo

Al activarlo, el panel instala Postfix (recepción y envío), Dovecot (buzones, IMAP) y OpenDKIM (firma). Estos tres servicios usan entre 40 y 80 MB de RAM. Al desactivarlo, se detienen los servicios y se conservan los buzones y las claves DKIM.

1. Introduzca el **Nombre del servidor de correo**, por ejemplo `mail.example.com`.
2. Apunte su registro **A** a la IP del servidor y configure el **PTR** (DNS inverso) de la IP con el mismo nombre en su proveedor de alojamiento.
3. Haga clic en **Activar servidor de correo**.

El panel abre los puertos de correo en el cortafuegos si el cortafuegos del panel está activado. Muchos proveedores de VPS bloquean el puerto 25 de salida. Pídales que lo abran si el correo no sale.

Si Exim, Sendmail u OpenSMTPD ocupan el puerto 25 en la máquina, elimínelos primero.

## Certificado TLS

El certificado inicial es autofirmado, por lo que las aplicaciones de correo mostrarán advertencias. Haga clic en **Obtener certificado de Let's Encrypt** para el nombre del servidor de correo antes del uso real. Requiere que el registro A sea correcto y que Nginx esté en ejecución en el puerto 80. El panel lo renueva automáticamente.

## Dominios de correo

Añada un dominio en **Dominios de correo**. El panel crea una clave DKIM y muestra los registros DNS que debe añadir (MX, SPF, DKIM, DMARC). DMARC empieza en modo de supervisión (`p=none`).

Si el dominio usa Cloudflare, consulte [Añadir DNS mediante Cloudflare](/es/email/cloudflare/).

## Buzones y alias

También puede gestionar buzones y alias en la pestaña **Email** de cada sitio web.

- **Buzones**: nombre, una contraseña de 10 a 128 caracteres (el panel solo almacena un hash) y un tamaño máximo opcional.
- **Alias**: el correo enviado a un alias se reenvía a un máximo de 20 direcciones de destino, incluidas direcciones de otros dominios.
- Al eliminar un dominio, se eliminan del panel todos sus buzones y alias. Marque la casilla adicional para eliminar también el correo almacenado en el disco.

### Crear buzones desde un archivo

En la pestaña **Email** del sitio web, el formulario de nuevo buzón comienza con una contraseña aleatoria editable. Para la creación masiva, suba un único archivo CSV en UTF-8, Excel `.xlsx` o TXT en UTF-8 con hasta 50 buzones y un tamaño máximo de 256 KiB. Use `address,password,quota_mb` en el CSV o en la primera hoja de Excel, o una dirección por línea en el TXT. Use nombres locales o direcciones completas del dominio de correo del sitio web. Deje las contraseñas en blanco para generarlas y copie las contraseñas generadas de los resultados antes de salir de la página.

## Configuración del cliente de correo

- **Entrada (IMAP)**: el nombre de su servidor de correo, puerto 993 (SSL/TLS).
- **Salida (SMTP)**: puerto 465 (SSL/TLS) o 587 (STARTTLS).
- El nombre de usuario es la dirección de correo completa.

Siguiente: [Webmail](/es/email/webmail/).
