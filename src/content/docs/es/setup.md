---
title: Configuración inicial
description: Crea la primera cuenta de administrador del panel.
---

Después de [instalar](/es/install/), abre el **enlace de configuración** que mostró el instalador, con el formato `https://<vps-ip>:2610/setup?t=…`. El enlace incluye una clave de un solo uso. Si se abre sin la clave, `/setup` indica que está bloqueado, de modo que alguien que conozca la dirección del panel no pueda crear la cuenta.

Si perdiste el enlace, inicia sesión en el servidor por SSH y ejecuta el siguiente comando para mostrarlo de nuevo. El mensaje de inicio de sesión por SSH también lo muestra hasta que exista la cuenta.

```bash
mpn web setup-link
```

![Página de configuración inicial con el formulario para crear el nombre de usuario y la contraseña del administrador](../../../assets/screenshots/en/setup.png)

## Crear la cuenta

Rellena el formulario:

- **Nombre de usuario**: solo letras minúsculas, números y guiones o guiones bajos, y debe empezar por una letra.
- **Contraseña**: al menos 12 caracteres. Una frase de contraseña funciona bien, por ejemplo `purple-horse-jumps-the-fence`.
- **Confirmar contraseña**: debe coincidir con la contraseña anterior.

Haz clic en **Create account and sign in**. El panel guarda la cuenta en `/var/lib/mpn-web/account.json` (gestionado directamente por el panel, sin el helper de root) y te lleva directamente a la página principal.

:::caution[Solo una cuenta]
Mini Panel admite una sola cuenta de administrador y no tiene roles por usuario. Protege la cuenta con [autenticación de dos factores](/es/account-settings/).
:::

## Después de crear la cuenta

- La clave de configuración se elimina y `/setup` deja de abrirse; a partir de ahora inicias sesión desde la [página de inicio de sesión](/es/login/) habitual.
- Conviene activar de inmediato la [autenticación de dos factores (2FA)](/es/account-settings/), sobre todo si el panel está expuesto en una IP pública sin restricciones de firewall sobre quién puede acceder.
