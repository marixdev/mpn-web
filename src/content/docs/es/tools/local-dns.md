---
title: DNS local
description: Gestiona zonas DNS autoritativas con BIND9 y enlaza un VPS secundario.
---

## Soporte y límites de 1.5.0

- Copias con instantáneas SQLite coherentes con WAL; restauración sin sobrescribir un ID existente. En Alpine, el agente DNS usa OpenRC por separado; DNS autoritativo necesita TCP y UDP 53.

DNS local está disponible desde Mini Panel **1.4.0** y viene desactivado. Como administrador, abre **DNS → Local DNS** para servir DNS autoritativo con BIND9 desde tu VPS. Para zonas que sigan alojadas en Cloudflare, usa **DNS → Cloudflare**. [Cloudflare DNS](/es/tools/cloudflare-dns/).

## Configurar el servidor primario

**Requisitos del sistema (desde v1.4.1):** el servidor DNS primario es compatible con Debian y Ubuntu (APT), así como con AlmaLinux, Rocky Linux, CentOS Stream y RHEL (DNF). Mini Panel instala los paquetes nativos de BIND9 y configura el servicio con etiquetas SELinux en sistemas RPM. En v1.4.0, los sistemas RPM solo son compatibles como DNS Agent secundarios; actualiza antes de usar uno como primario.

![DNS local](../../../../assets/screenshots/es/local-dns.webp)

1. Pulsa **Iniciar DNS local**. Mini Panel instala BIND9 en los sistemas APT y DNF compatibles si es necesario. Si otro servicio ocupa el puerto 53, trasládalo antes de activar DNS local.
2. Elige **Crear zona → Zona primaria**, introduce el dominio y el servidor de nombres y abre **Gestionar** para añadir registros. Usa `@` para el propio dominio o un nombre como `www` para un subdominio.
3. Permite el puerto 53 entrante tanto por UDP como por TCP en el cortafuegos del servidor y del proveedor.

## Instalar el agente DNS en un VPS secundario

![DNS local — DNS Agent](../../../../assets/screenshots/es/local-dns-agents.webp)

1. En el primario, abre **DNS → Local DNS → Servidores secundarios**. Introduce la IP, la cuenta SSH root y la contraseña del VPS secundario y pulsa **Install and connect** (Instalar y conectar).
2. Compara la huella SSH mostrada con la obtenida de forma independiente en la consola del VPS secundario. Confirma solo si coinciden y mantén abierta la página para seguir el progreso.
3. El primario debe poder alcanzar el puerto TCP 22 del secundario. La cuenta root de SSH debe permitir el inicio de sesión con contraseña. Si la IP de salida SSH del primario no sirve para transferir zonas, abre **IP del servidor primario** e indica la dirección accesible desde el secundario.
4. Cuando el agente esté activo, abre la zona primaria y **Servidores de nombres y transferencia de zona**. Indica el servidor de nombres secundario, selecciona su IP guardada, guarda y pulsa **Comprobar sincronización**. Los números de serie SOA iguales indican la misma revisión de zona.

El VPS secundario solo necesita el agente DNS independiente, no la interfaz web de Mini Panel. Es compatible con Debian, Ubuntu y sistemas Enterprise Linux con DNF. **Crear zona → Zona secundaria** configura la máquina donde se ejecuta Mini Panel para recibir una zona; para otro VPS usa **Servidores secundarios**.

Si usas claves SSH o no se permite el acceso root con contraseña, abre **Manual setup** (Configuración manual). Descarga el agente de la [versión 1.4.1](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1), verifica su suma de comprobación con el manifiesto firmado y sigue la [guía de registro manual](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## Delegar el dominio

Comprueba directamente ambos servidores de nombres por UDP y TCP antes de cambiar la delegación en el registrador. Si están dentro del propio dominio delegado, crea registros glue en el registrador. Los registros guardados en Mini Panel actualizan DNS local, mientras que el DNS público sigue usando los servidores delegados.
