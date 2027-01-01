---
title: Configuración de la cuenta
description: Cambia la contraseña de administrador y activa la autenticación de dos factores (2FA).
---

## Soporte y límites de 1.5.0

- Ajustes de cuenta: TOTP solo para acceso o acciones sensibles elegidas, modificables. Los roles delegados no se reutilizan tras recrear un sitio. Configuración nginx sin procesar solo para administradores globales. Los tickets del navegador de BD son limitados y caducan.

![The account settings page](../../../assets/screenshots/es/settings.png)

Abre el menú **Account** en la parte superior y elige **Settings**. Esta página gestiona la contraseña de la cuenta de administrador y la autenticación de dos factores.

## Cambiar la contraseña

Introduce la **Current password**, luego la **New password** dos veces y haz clic en **Change password**. La nueva contraseña debe ser distinta de la actual y tener entre la longitud mínima que se muestra en la página y 256 caracteres. Tras el cambio, se cierra la sesión de los demás navegadores que hubieran iniciado sesión con la contraseña anterior.

## Autenticación de dos factores (2FA)

Además de la contraseña, para iniciar sesión también se necesita un código de 6 dígitos de una aplicación de autenticación en tu teléfono, como Google Authenticator, Microsoft Authenticator o Authy.

### Activar la 2FA

1. Haz clic en **Enable 2FA**.
2. Escanea el código QR con la aplicación de autenticación, o introduce la **Manual key** en la aplicación.
3. Introduce el código de 6 dígitos que se muestra ahora y haz clic en **Confirm and enable**.

La próxima vez que inicies sesión, introduce tu contraseña seguida del código de seis dígitos. Después de demasiados intentos fallidos, deberás iniciar sesión de nuevo desde el principio.

### Desactivar la 2FA

Esto requiere tanto la contraseña como el código actual, de modo que quien se haga con tu sesión no pueda desactivarla.

### Recuperar el acceso sin tu aplicación de autenticación

Inicia sesión en el servidor por SSH y ejecuta el comando que aparece en la página Settings para desactivar la 2FA; después, inicia sesión solo con la contraseña.

## Actualizar el panel

La actualización tiene su propia página: haz clic en **Update** en el menú principal. Muestra la versión en ejecución. Haz clic en **Check for updates**; cuando haya una nueva versión disponible, haz clic en **Update**. Consulta [Instalación › Actualización](/install/#updating) para saber cómo el panel comprueba la firma y vuelve al programa anterior.
