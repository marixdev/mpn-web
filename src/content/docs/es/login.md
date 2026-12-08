---
title: Iniciar sesión
description: Inicia sesión en el panel, incluso con autenticación de dos factores.
---

Una vez que tengas una [cuenta](/es/setup/), abre `https://<vps-ip>:2610/login`.

![Página de inicio de sesión con campos de nombre de usuario y contraseña](../../../assets/screenshots/en/login.png)

## Inicio de sesión normal

Introduce tu nombre de usuario y contraseña y luego haz clic en **Sign in**.

Después de demasiados intentos fallidos, el panel bloquea temporalmente los intentos de inicio de sesión desde tu dirección IP durante unas decenas de segundos: una protección integrada contra la adivinación de contraseñas, sin necesidad de una jaula de fail2ban independiente para la propia página de inicio de sesión (fail2ban se sigue usando en la [página de Seguridad](/es/security/) para SSH).

## Inicio de sesión con autenticación de dos factores (2FA)

Si has activado la 2FA en [Configuración de la cuenta](/es/account-settings/), después de introducir la contraseña correcta el panel muestra un paso adicional que solicita el código de 6 dígitos de tu aplicación de autenticación (Google Authenticator, Authy...).

Este paso tiene un límite de tiempo: si esperas demasiado o introduces el código incorrecto demasiadas veces, la sesión de inicio de sesión caduca y tendrás que volver a introducir tu contraseña desde el principio.

## Contraseña olvidada

Mini Panel no tiene un flujo de correo electrónico de «contraseña olvidada», ya que el panel no requiere un servidor de correo. Para restablecer tu contraseña si te has quedado sin acceso, conéctate por SSH al VPS como root y ejecuta:

```bash
mpn web passwd
```

Esto solicita un nombre de usuario y una nueva contraseña directamente en el terminal, sobrescribiendo la cuenta existente.
