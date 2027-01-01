---
title: Local DNS
description: Serve authoritative DNS zones from Mini Panel and pair a secondary DNS Agent.
---

## 1.5.0 support and limits

- Backups include consistent WAL-aware SQLite snapshots; restore is verified and does not replace an existing SQLite ID. On Alpine, the DNS Agent is a separate OpenRC service; authoritative DNS requires TCP and UDP 53.

Local DNS is available from Mini Panel **1.4.0** and starts disabled. Open **DNS → Local DNS** as an administrator to run authoritative BIND9 from your VPS. To manage zones that remain hosted by Cloudflare, use [DNS → Cloudflare](/tools/cloudflare-dns/).

## Configure the primary

**System requirements (v1.4.1 and later):** The primary DNS server supports Debian and Ubuntu (APT) as well as AlmaLinux, Rocky Linux, CentOS Stream and RHEL (DNF). Mini Panel installs the native BIND9 packages and configures the service with SELinux labels on RPM systems. In v1.4.0, RPM systems are supported only as secondary DNS Agents; upgrade before using one as the primary.

![Mini Panel 1.4.0 · Local DNS](../../../assets/screenshots/en/local-dns.webp)

1. Select **Start Local DNS**. Mini Panel installs BIND9 on the supported APT and DNF systems when needed. If another service already uses port 53, migrate it before enabling Local DNS.
2. Choose **Create zone → Primary zone**, enter the domain and nameserver, then open **Manage** to add records. Use `@` for the domain itself or a name such as `www` for a subdomain.
3. Allow inbound UDP and TCP port 53 in both the server and provider firewalls.

## Set up a separate secondary VPS

![Mini Panel 1.4.0 · Local DNS](../../../assets/screenshots/en/local-dns-agents.webp)

1. On the primary, open **DNS → Local DNS → Secondary servers**. Enter the secondary VPS IP and its root SSH account and password, then select **Install and connect**.
2. Compare the SSH fingerprint displayed by Mini Panel with the one you obtain independently from the secondary VPS console. Confirm only when they match. Keep the page open to follow the installation and pairing progress.
3. The primary must reach the secondary on TCP port 22. The target must already accept password login for your root SSH account. If the primary's outbound SSH IP is unsuitable for DNS transfers, expand **Primary server IP** and enter the address the secondary can reach.
4. Once the agent is running, return to the primary zone, expand **Nameservers and zone transfer**, set the secondary nameserver and select the saved secondary IP. Save and select **Check secondary sync**. Matching SOA serials show the secondary is serving the same zone revision.

The secondary runs the standalone DNS Agent on Debian, Ubuntu or an Enterprise Linux system with DNF. It does not need the Mini Panel web interface. The **Create secondary zone** option applies to the machine currently running Mini Panel. Use **Secondary servers** to install the agent on a different VPS.

If you use SSH keys or your VPS disallows root password login, expand **Manual setup**. Download the signed agent from the [1.4.1 release](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1), verify its checksum against the signed manifest and follow the [manual enrollment guide](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## Delegate the domain

Check both nameservers directly over UDP and TCP before changing the nameservers at your registrar. Create glue records at the registrar when the nameservers are inside the domain being delegated. Changes saved in Local DNS apply to the local servers immediately, while public DNS uses the nameservers already delegated at the registrar.
