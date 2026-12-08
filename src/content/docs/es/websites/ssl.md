---
title: SSL
description: Emite Let's Encrypt, instala tu propio certificado, genera un CSR y activa la redirección a HTTPS.
---

La pestaña **SSL** de un sitio web muestra el estado del certificado y te permite emitirlo, reemplazarlo o eliminarlo.

## Estado actual

Cuando el sitio web ya tiene HTTPS, la parte superior de la pestaña muestra:

- **Origen**: Let's Encrypt o un certificado personalizado.
- **Emisor** y **Nombres** (los dominios que cubre el certificado).
- **Fecha de caducidad** y días restantes. Si quedan menos de 30 días, aparece una insignia "Caduca pronto".
- Una advertencia si el certificado **no cubre** el dominio principal, o si la cadena del certificado **no es de confianza para los navegadores**.

Los certificados de Let's Encrypt se renuevan automáticamente. Los certificados personalizados no, así que pega uno nuevo antes de que caduque el anterior.

## Obtener un certificado de Let's Encrypt

1. Apunta el registro **A** del dominio a la dirección IP del servidor (la pestaña muestra el dominio y la IP que debes usar).
2. Haz clic en **Emitir Let's Encrypt**.

El panel comprueba primero el DNS. Si el registro es incorrecto, informa del problema en lugar de enviar una solicitud que sería rechazada (lo que evita alcanzar los límites de reintentos de Let's Encrypt).

## Pegar tu propio certificado

Úsalo cuando hayas comprado un certificado en otro lugar. Rellena tres campos:

- **Certificado**: empieza por `-----BEGIN CERTIFICATE-----`.
- **Clave privada**: empieza por `-----BEGIN PRIVATE KEY-----`. Déjala en blanco si el certificado se firmó a partir de un CSR generado por el panel.
- **Cadena intermedia** (opcional).

El panel rechaza el certificado si la clave no coincide o si la cadena no es de confianza. Para un certificado de origen de Cloudflare o una CA privada, marca **Instalar aunque los navegadores no confíen en la cadena**.

## Generar un CSR para comprar un certificado

Abre **¿Aún no tienes certificado? Genera una solicitud (CSR) para comprarlo**, elige el algoritmo (ECDSA o RSA) y genera. El panel crea la clave privada y la conserva en el servidor, por lo que la clave nunca sale de él. Entrega el CSR al vendedor del certificado. Cuando tengas el certificado, pégalo en el campo **Certificado** y deja **Clave privada** en blanco.

## Redirigir HTTP a HTTPS

Una vez instalado un certificado, la sección **Redirección** puede enviar a los visitantes de `http://` a `https://`. Es lo recomendable. Si está desactivada, el sitio web sigue abriéndose por `http://`.

## Eliminar SSL

**Eliminar SSL** devuelve el sitio web a HTTP y borra del servidor el certificado y la clave privada. Un certificado personalizado que hayas pegado tendrás que pegarlo de nuevo si quieres reutilizarlo.

:::note
Si el sitio web usa un [vHost personalizado](/es/websites/vhost/), el panel se niega a activar o eliminar SSL hasta que restablezcas el vHost al predeterminado.
:::
