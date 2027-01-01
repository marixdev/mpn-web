---
title: Aplicaciones WordPress y PHP
description: Instala WordPress o un framework PHP, y gestiona plugins, temas y actualizaciones.
---

:::note
El perfil completo de Alpine (512 MiB nominales o más) admite el gestor WordPress y aplicaciones PHP con un clic con Nginx o Apache híbrido y PHP nativo o compilado, según el mínimo de cada aplicación (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.1; phpBB ≥7.2). PHP 8.1/8.2 usan intl verificado cuando es necesario. Se recomienda 1 GiB para Composer. PHP antiguo solo se ofrece por compatibilidad; no se omiten las comprobaciones de seguridad. SSH/SFTP se habilita por sitio.
:::

## Instalar una aplicación

Para un sitio web PHP, ya sea al crearlo ([Adding a website](/websites/add/)) o más tarde desde la pestaña Overview, puedes elegir una aplicación para que el panel la descargue y la configure:

| Código | Raíz de documentos | Notas |
|---|---|---|
| **WordPress** | `htdocs` | Añade una pestaña **WordPress** para su gestión |
| **Laravel** | `public` | Crea `.env` y una base de datos |
| **CodeIgniter 4** | `public` | Crea `.env` y una base de datos |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Se ejecuta en modo de producción |
| **phpBB** | `htdocs` | Foro. Crea una base de datos; terminas la instalación en el instalador de phpBB (ver más abajo) |

Cada una requiere una versión mínima de PHP. Si el sitio web usa una versión más antigua de PHP, el panel lo indica y puedes cambiar la versión en la pestaña Overview.

- El directorio web debe estar **vacío**. El panel nunca sobrescribe tus archivos.
- El código se descarga de su fuente oficial y se verifica mediante suma de comprobación.
- Para WordPress, introduce el título, el nombre del administrador, el correo electrónico y el idioma. La contraseña del administrador se genera de forma aleatoria y se muestra **una sola vez** en la página de resultados. La instalación tarda entre uno y varios minutos.
- Si la instalación falla, el panel elimina lo que había descargado, el sitio web se conserva y puedes reintentarlo desde la pestaña Overview.

Elige "Empty, I'll upload my own code" para subir el código tú mismo por SFTP o desde la pestaña Files.

## phpBB

El panel descarga phpBB 3.3.19 desde phpbb.com, comprueba su SHA-256, crea una base de datos y escribe una configuración de nginx pensada para phpBB: URL amigables a través de `app.php`, PATH_INFO, y las carpetas `config`, `cache`, `files`, `includes`, `store` y `vendor` bloqueadas para los visitantes.

phpBB se configura con su propio instalador, así que el panel se detiene un paso antes que con WordPress:

1. La página de resultados muestra el nombre de la base de datos, el usuario y la contraseña. Guárdalos.
2. Abre `http://your-domain/install/`. En el paso de la base de datos elige **MySQL with MySQLi**, servidor `localhost`, puerto vacío, y el nombre, usuario y contraseña de la página de resultados.
3. Termina el instalador y crea el administrador.

Un minuto después de crear el administrador, el panel elimina la ubicación `/install/` de nginx y borra la carpeta `install`. Hasta entonces, la pestaña Overview muestra un enlace al instalador.

## Pestaña WordPress

Disponible solo para sitios web en los que el panel instaló WordPress. El panel ejecuta WP-CLI con la cuenta propia del sitio web, por lo que los archivos siempre conservan el propietario correcto. [Haz una copia de seguridad](/websites/backups/) antes de actualizar.

- **Versión**, dirección y un enlace **Open wp-admin**. Cuando existe una versión más reciente, aparece un botón **Update to x.y.z**.
- **Instalar un plugin o tema**: busca en wordpress.org y haz clic en **Install**, o introduce el nombre de un paquete (slug) como `contact-form-7`. Solo instala desde wordpress.org.
- **Plugins** y **Temas** instalados: consulta la versión y el estado, y usa **Activate / Deactivate / Update / Delete**. Al eliminar también se borran los archivos del elemento.
