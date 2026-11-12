---
title: First-run setup
description: Create the first administrator account for the panel.
---

After [installing](/en/install/), open the panel address (`https://<vps-ip>:2610`). Since no account exists yet, the panel automatically redirects you to `/setup`.

![First-run setup page with the form to create the administrator username and password](../../../assets/screenshots/en/setup.png)

## Creating the account

Fill in the form:

- **Username**: lowercase letters, numbers and hyphens/underscores only, starting with a letter.
- **Password**: at least 12 characters. A passphrase works well, e.g. `purple-horse-jumps-the-fence`.
- **Confirm password**: must match the password above.

Click **Create account and sign in**. The panel saves the account to `/var/lib/mpn-web/account.json` (managed directly by the panel without the root helper) and takes you straight to the main page.

:::caution[Only one account]
Mini Panel supports one administrator account and has no per-user roles. Protect the account with [two-factor authentication](/en/account-settings/).
:::

## After creating the account

- The `/setup` page no longer appears; from now on you sign in through the regular [login page](/en/login/).
- You should enable [two-factor authentication (2FA)](/en/account-settings/) right away, especially if the panel is exposed on a public IP without firewall restrictions on who can reach it.
