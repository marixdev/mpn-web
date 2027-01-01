---
title: Security
description: The panel's own SSL certificate, ModSecurity web application firewall with the OWASP rules, fail2ban, and visitor addresses behind Cloudflare.
---

![The Security page](../../../assets/screenshots/en/security.png)

The **Security** page covers: the SSL certificate of the panel itself, blocking attacks on websites (ModSecurity with the OWASP rules) automatically banning addresses that guess passwords (fail2ban), and optional YARA malware scanning.

## Panel SSL certificate

The first card shows which certificate the panel uses. A new install uses a **self-signed** certificate, so browsers warn that the connection is not secure when you open the panel by IP address. Issue a certificate for a domain to remove the warning.

The panel (port 2610) and phpMyAdmin (port 2611) share one certificate, so issuing it once removes the warning on both ports.

| Source | Meaning |
|---|---|
| **Self-signed** | The default. Browsers warn; use it only until you have a domain |
| **Let's Encrypt** | Free, renewed automatically 30 days before expiry (with the same timer as website certificates) |
| **Custom certificate** | A certificate you bought or got elsewhere. It does not renew automatically |

Once a certificate is installed, the card shows the domain, the source and the access addresses. A warning appears if the certificate **does not cover** the domain in use.

### Issue with Let's Encrypt

1. Pick a separate domain for the panel, for example `panel.example.com`. Do not use the name of a website, the panel refuses it.
2. Point the domain's **A** record to the server's IP address. The card shows the IP to use.
3. Open port 80 to the Internet, including in your VPS provider's firewall.
4. Enter the domain and click **Issue certificate**.

The panel checks DNS first. If the domain does not point to the server yet, it reports the problem instead of sending a request that would be rejected. For verification, the panel opens an Nginx server block on port 80 for the panel's domain only. It answers the Let's Encrypt challenge and sends other requests to the panel's port. This panel workflow issues certificates for domain names only.

### Paste a custom certificate

Enter the domain, then the **Certificate**, **Private key** and optional **Intermediate chain** fields, the same as on a [website's SSL tab](/websites/ssl/). The certificate must cover the domain above. For a Cloudflare origin certificate or a private CA, tick the option to install even though browsers do not trust the chain.

:::caution
A custom certificate does not renew automatically. Paste a new one before it expires.
:::

### Access addresses

Once a certificate matches the domain, the card lists the addresses that work:

- Panel: `https://domain:2610`, phpMyAdmin: `https://domain:2611`.
- With a Let's Encrypt or custom certificate that matches the name, Nginx also serves the domain on port 443: the panel at `https://domain` and phpMyAdmin at `https://domain/pma/`. Opening the panel by IP still uses the two ports above.

:::note
A sign-in session is tied to the address it was created on. After changing the certificate, open the panel using the new domain and sign in again.
:::

### Return to self-signed

Open **Return to self-signed certificate** and click **Use self-signed certificate**. The panel stops responding on that domain and is reachable only by IP address with the self-signed certificate.
### Cloudflare Tunnel or reverse proxy

In **Security**, add the public hostname under **Panel hostname behind a proxy**. This lets Mini Panel accept the hostname without issuing a certificate. Configure the reverse proxy to preserve the public Host header and use HTTPS to the panel origin.

For a Let's Encrypt certificate, enter a Cloudflare API token with **Zone:Read** and **DNS:Edit** for the relevant zone. The panel then uses DNS-01 for issuance and renewal, so HTTP-01 and a public port 80 are unnecessary. For a Cloudflare Origin CA certificate, use the custom certificate form and select the option to install a chain browsers do not trust.

Leave tunnel visitor IP restoration off unless the local proxy can be trusted to replace `CF-Connecting-IP`. The open-source panel validates the header's source in Nginx before using the address for login throttling.


## Web application firewall

It inspects every request sent to a website to block SQL injection, XSS, unauthorized file reads, remote command execution and scanners. It applies to every website. The panel and phpMyAdmin are exempt.

| Mode | Meaning |
|---|---|
| **Off** | No inspection, no package installed |
| **Detect only** | Logs requests the rules would block, but lets them through |
| **Block** | Blocks violating requests and returns 403 |

:::tip
Run **Detect only** for a few days before switching to **Block**, to see whether any plugin or custom code gets blocked by mistake.
:::

The first time, the panel installs `libnginx-mod-http-modsecurity` and `modsecurity-crs`. The rule set uses about 30 to 60 MB of RAM. Caught requests go to `/var/log/mpn/modsec_audit.log` (kept 7 days). Requests actually blocked are also written to `/var/log/mpn/sites/<website>/error.log`.

On Alpine 3.25 (AMD64/ARM64), ModSecurity with OWASP CRS is available on the full memory profile (nominal 512 MiB or more). Select Detection or Blocking on the Security page to install the verified native Nginx 1.30.9 module automatically. Off unloads the module; this feature is hidden at 256 MiB. Alpine audit log: `/var/log/mpn-modsec/audit.log`.

## Visitor addresses behind Cloudflare

When websites are proxied by Cloudflare, Nginx sees only Cloudflare's addresses. Turn on the **Visitor addresses behind Cloudflare** card so logs, fail2ban and the firewall see the visitor's real address. From a terminal: `mpn security cloudflare -on -apply`.

Nginx takes the address from the `CF-Connecting-IP` header only on connections that come from Cloudflare's published networks; the header sent by anybody else is ignored. Off by default.

## fail2ban

It bans an IP address after repeated wrong SSH or panel logins, and after many requests blocked by the OWASP rules. A ban lasts 1 hour.

- **Addresses never blocked**: one IP or network per line. Your current IP is always added when you turn it on.
- **Jails**: SSH, Panel login, Blocked by OWASP rules. The table shows failures, currently banned addresses and total banned.
- **Unban**: lifts the ban on an address immediately.

## Malware scanning with YARA

From 1.2.7, **Security → Malware scan** can scan website PHP and JavaScript for patterns associated with webshells, backdoors and Node.js miners. Turn it on to install YARA and enable nightly scans; **Scan now** runs a check immediately. The page shows findings per website, and a finding can be ignored after review.

The nightly job runs at low CPU and disk priority, limited to 25% of one CPU core. It normally reads only new or changed files, skips `node_modules` and `vendor`, and skips files larger than 2 MB. These exclusions mean it does not inspect every file. A finding needs investigation; a clean result does not prove a website is free of malware. The scanner only reports: it does not quarantine, delete or modify website files.

SSH commands (run as root):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

To ignore a reviewed finding, use `mpn scan ignore -site example-com -file path/to/file.php -apply`. The path is relative to that website's document root.
