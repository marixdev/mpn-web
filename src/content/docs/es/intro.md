---
title: Introducción
description: "Qué es Mini Panel: un panel de control ligero para VPS en un único binario de Go, para sitios web, bases de datos, correo electrónico, SSL y copias de seguridad."
---

## Soporte y límites de 1.5.0

- RAM mínima 256 MiB; 512 MiB recomendados. Con 256 MiB: sitios estáticos, proxy inverso, PHP y CLI SQLite; se ocultan la gestión de bases, servicios pesados y aplicaciones en segundo plano. 128 MiB sin soporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC y paquetes musl nativos. Panel HTTPS fijo en 2610; publicación web (80/443) activa por defecto y SSH/SFTP independiente. MySQL y PageSpeed no están disponibles en Alpine; MariaDB, PostgreSQL y Valkey (protocolo Redis) sí en el perfil completo.

Mini Panel (`mpn`) es un panel de administración de servidores web escrito en Go y distribuido como un único binario. Está pensado para máquinas VPS de bajas especificaciones (a partir de 256 MiB de RAM), sin necesidad de contenedores ni de un entorno de ejecución de Go independiente.

## Qué gestiona Mini Panel

- **Sitios web**: PHP, Node.js, Python, Go / binario Linux, estáticos y proxy inverso. Cada tipo tiene su propia pestaña de ajustes.
- **Bases de datos**: MariaDB, MySQL o PostgreSQL, con una cuenta dedicada para cada base de datos y acceso desde el navegador mediante phpMyAdmin o Adminer.
- **Redis / Memcached**: Redis y Memcached con sockets privados, usuarios de sitio independientes y límites de memoria configurables.
- **Correo electrónico**: Postfix + Dovecot + OpenDKIM, con webmail por dominio.
- **SSL**: Let's Encrypt con renovación automática, o su propio certificado.
- **Copias de seguridad**: copias automáticas cada noche, se conservan las últimas 7 y se copian fuera del servidor a Google Drive, S3, Backblaze B2, SFTP, WebDAV o FTP.
- **Cortafuegos**: usa nftables y mantiene abiertos los puertos de SSH y del panel en sus reglas predeterminadas.
- **Seguridad**: ModSecurity y fail2ban, además de análisis YARA opcionales que informan de PHP y JavaScript sospechosos sin eliminar archivos.
- **Monitorización**: CPU, memoria, disco y red en tiempo real.

## Para qué sirve Mini Panel

Mini Panel es para quienes administran por su cuenta uno o varios VPS pequeños y quieren alojar en ellos sitios web, bases de datos y correo electrónico sin escribir comandos para cada tarea. El panel se encarga del trabajo cotidiano: crear sitios web, emitir certificados SSL, hacer copias de seguridad, abrir puertos del cortafuegos y consultar registros.

Mini Panel está diseñado para consumir poca memoria. El panel en sí no necesita ni MySQL ni PHP. La instalación requiere un VPS con al menos 256 MiB de RAM. Las necesidades reales de memoria dependen de los sitios web y los servicios que ejecute.

## Visión general de la arquitectura

El panel se divide en dos partes independientes:

1. **`mpn-web`**: se ejecuta sin privilegios de root y solo sirve la interfaz HTTP(S).
2. **`mpn-root`** (ayudante): se ejecuta como root y ejecuta los comandos reales del sistema (crear sitios web, instalar servicios...).

Para las operaciones privilegiadas del sistema, la interfaz web envía un `ctl.Request` al ayudante root. Separar los privilegios reduce la superficie de ataque del proceso web.

## Siguientes pasos

- [Instale](/install/) en su VPS.
- [Configuración inicial](/setup/) para crear la cuenta de administrador.
