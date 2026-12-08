---
title: Añadir DNS mediante Cloudflare
description: Deja que el panel añada por ti los registros DNS de un dominio de correo en Cloudflare.
---

Si el dominio de correo usa los servidores de nombres de Cloudflare, el panel puede añadir los registros DNS (MX, SPF, DKIM, DMARC) por ti, de modo que no tengas que copiarlos a mano. El botón **Add DNS through Cloudflare** aparece junto al dominio en la página [Email](/es/email/) o en la pestaña Email del sitio web.

## Crear un token de API

1. Abre la página de tokens de API de Cloudflare.
2. Elige **Create Token** y usa la plantilla **Edit zone DNS**.
3. En **Zone Resources**, selecciona la zona del dominio. Permisos necesarios: **Zone · DNS · Edit** y **Zone · Zone · Read**.
4. Crea el token, cópialo, pégalo en el campo **API token** del panel y haz clic en **Add records**.

El token se usa solo para esta ejecución y **no se guarda** en el servidor. Elimina el token en Cloudflare después.

## Resultado de cada registro

- **Added** (añadido)
- **Already exists** (ya existe): se deja tal cual.
- **Differs from the existing record** (difiere del registro existente): hay otro registro en esa posición, y el panel no lo sobrescribe ni lo elimina. Revísalo y edítalo en Cloudflare si quieres cambiarlo.
- **Error**

Si el nombre del servidor de correo no tiene un registro A y la máquina tiene una IP pública, el panel también añade un registro A **sin el proxy de Cloudflare**, ya que el correo no pasa por el proxy.

## Errores comunes

| Mensaje | Qué hacer |
|---|---|
| Cloudflare rejected the token | Comprueba que copiaste el token completo |
| Token lacks permission | Necesita Zone · DNS · Edit y Zone · Zone · Read |
| No zone found for this domain | Selecciona la zona correcta al crear el token |
| Cloudflare is rate limiting | Reintenta pasado un minuto |
