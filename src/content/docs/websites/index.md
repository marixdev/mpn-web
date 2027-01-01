---
title: Websites overview
description: View your websites and learn which site types Mini Panel supports.
---

## 1.5.0 support and limits

- Minimum 256 MiB RAM; 512 MiB recommended. At 256 MiB, static/reverse proxy/PHP and the SQLite CLI are available; database management, heavy services and background applications are hidden. 128 MiB is best effort, unsupported.
- Alpine Linux 3.25 (amd64/arm64) uses OpenRC and native musl packages. HTTPS Panel port 2610 is fixed; public website access (80/443) is opt-in, and SSH/SFTP is separate. MySQL and PageSpeed are not available on Alpine; MariaDB, PostgreSQL and Valkey (Redis protocol) are available on the full profile.
- PHP 5.6, 7.0–7.4, 8.0–8.5 and Node.js 18/20/22/24/26; old versions are for compatibility only. Website Overview → PHP Extensions offers site-specific switches; ionCube is staged where compatible and is off until enabled. Unavailable and compiled-in modules cannot be toggled.

The **Websites** page is the panel's main page — it lists every website currently running on the server.

![Websites list page with one running PHP website, demo-com](../../../assets/screenshots/en/websites.png)

## Information shown for each website

- **Name**: the website's system name (used as the SSH/SFTP account name and home directory name).
- **Type**: PHP, Node.js, Python, Go / Linux binary, Static or Reverse proxy.
- **Domain**: the primary domain; extra domains collapse into "+N other domains".
- **Details**: the runtime version (PHP 8.4, Node 22...) or the upstream address (for reverse proxy).
- **SSL**: whether a TLS certificate is installed.

## Website types

| Type | Used for | Default document root |
|---|---|---|
| **PHP** | WordPress, Laravel, custom PHP code | `htdocs` (or `public` when using a PHP framework) |
| **Node.js** | Long-running Node apps (Express, Next.js...) | the directory chosen at creation |
| **Python** | Flask, Django, FastAPI, running in their own virtualenv | the directory chosen at creation |
| **Go / Linux binary** | Run a compiled Go or other Linux HTTP application as a website service. | the directory chosen at creation |
| **Static** | Plain HTML/CSS/JS, no server-side processing | `htdocs` |
| **Reverse proxy** | Forwards requests to another address (an app running on a different host/port) | not applicable |

Each type has different settings tabs once you open a website's detail page — see [Adding a website](/websites/add/) and [Overview tab](/websites/overview-tab/).

## What you can do from here

- [Add a new website](/websites/add/)
- Click a website's name to open its detail page, with tabs: Overview, Databases, Backups, and more. The SSH/SFTP settings are in Overview.
- **Apply**: reload the website's Nginx configuration (useful after a manual edit, or if the running configuration seems out of sync with saved settings).
- **Remove**: delete the website from the server (with a confirmation step before it happens).

## Manage existing Node.js processes with PM2

On a Node.js website, open **PM2**. Enter the absolute path to the PM2 executable and, if you use a custom directory, the `PM2_HOME` of the website’s Linux user. Click **List processes**. The panel shows processes whose working directories are inside the site and lets you start, stop, or restart each one.

Keep the existing Nginx upstream when adopting an app. If systemd already starts the app, plan the handoff so only one process manager starts it.

## Deploy a static website from CI

On Debian or Ubuntu, open **Deployment** on a static site with public HTTPS and a panel-generated Nginx configuration. Enable deployments, then copy the displayed URL and one-time token to your CI configuration as `DEPLOY_URL` and `DEPLOY_TOKEN`. Store the token as a secret.

After building, ZIP the contents of the output directory with `index.html` at the root. The limits are 64 MiB compressed and 256 MiB extracted.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Use the same tab to roll back to the previous build or rotate the token.

## Website tools

- **Cloudflare DNS** in the main menu lets an administrator manage a zone’s DNS records. Create a token with **Zone Read** and **DNS Edit** on the relevant zones, then connect it using the guide on the page.
- **Website Speed Test** in the main menu measures HTTP response from the panel server. Select a domain and device. Enable **CheckHost** for regional results and **PageSpeed Insights** for Lighthouse scores. An administrator can save a shared Google Cloud API key to enable the Google test. Export the report as CSV or HTML.
- Open [Quick search](/quick-search/) from the header or with **Ctrl+K** (**⌘K** on macOS).
