---
title: Adding a website
description: Create a new website, choose its type and basic settings.
---

From the [Websites](/websites/) page, scroll to the **Add website** form at the bottom, or go directly to `/sites/new`.

![Adding a website — PHP, Node.js, Python, Go, Static, Reverse proxy](../../../assets/screenshots/en/sites-new.png)

## Fields to fill in

- **Name**: lowercase letters, numbers and hyphens, up to 31 characters. This also becomes the system account name (SSH/SFTP) and the home directory name.
- **Type**: PHP, Node.js, Python, Go / Linux binary, Static or Reverse proxy — see each type's details in [Websites overview](/websites/).
- **Domain**: one domain, e.g. `example.com`. Configure `www` and extra domains afterwards in the Overview tab.
- Type-specific fields:
  - **PHP**: PHP version (only versions already installed via [Services](/services/) are listed).
  - **Node.js**: Node.js version, entry file (e.g. `server.js`).
  - **Python**: Python version, entry file or module (`-m myapp`).
  - **Go / Linux binary**: Executable path relative to the document root, for example `app`. The application must listen on `127.0.0.1` at the port in the `PORT` environment variable; `HOST` is also set to `127.0.0.1`.
  - **Reverse proxy**: upstream address (HTTP or HTTPS) to forward requests to.

## SSH/SFTP account

Each website gets its own system account. Leave the password blank to let the panel generate one randomly, or type your own (12–64 characters, no whitespace, quotes or backticks).

:::caution
The password appears **only once**, on the result page right after creation. The panel never stores it anywhere — copy and save it immediately.
:::

## After creating

Click **Create and apply**. The panel will:

1. Create the system account (if it doesn't exist yet).
2. Create the home directory and web directory (`htdocs`, or the directory you specified).
3. Generate the Nginx configuration and apply it right away (`nginx -t` runs before reloading).
4. For PHP: provision a dedicated PHP-FPM pool for the website.
5. For Node.js/Python/Go: create a dedicated systemd service that starts automatically with the server.

If something's wrong (e.g. the name is already taken, or the PHP version isn't installed), the panel reports the error right on the form and creates nothing.

## Deploy a Go or Linux executable

Since Mini Panel 1.3.8, choose this type for a compiled HTTP application; the panel does not compile your source code.

1. Build the executable for the server’s Linux architecture (amd64 for x86-64, arm64 for ARM64). Upload the file to the document root with File Manager and give the website account execute permission, for example mode `0700`.
2. Open Overview and click Apply to start the service. Check Logs → App if it does not start. Point the domain to the server and issue SSL in the SSL tab.

The panel runs the executable under systemd as the website account, in the document root, without command-line arguments. Nginx proxies HTTP to an automatically allocated TCP port (not a Unix socket).

## Next steps

- Open the new website to see its [Overview tab](/websites/overview-tab/).
- For PHP websites, you can install WordPress or a PHP framework right from the Overview tab — see [WordPress](/websites/wordpress/).
- Add [SSL](/websites/ssl/) once the domain's DNS points to this server.
