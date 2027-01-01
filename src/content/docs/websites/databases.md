---
title: Databases
description: Create and delete databases, change database passwords, and open phpMyAdmin or Adminer.
---

## 1.5.0 support and limits

- SQLite is optional and has no daemon. Install SQLite in Services; on the full profile, Websites → Databases can create, delete and manage site-owned files outside the public web root. The native manager edits rows and tables, imports/exports JSON, CSV and literal INSERT SQL (100 rows / 64 KiB per import; paginated export). SQL cannot run arbitrary commands or restore a complete dump. Use signed backups for full database recovery.
- Backups include consistent WAL-aware SQLite snapshots; restore is verified and does not replace an existing SQLite ID. On Alpine, the DNS Agent is a separate OpenRC service; authoritative DNS requires TCP and UDP 53.

The **Databases** tab manages a website's databases. Each database has its own user, which can access only that database.

## List

The table lists each **Database and user** (they share one name) with the actions **phpMyAdmin / Adminer**, **Change password** and **Delete**.

## Adding a database

The **Name (optional)** field:

- Blank: uses the website name, with `-` changed to `_`.
- A suffix such as `shop`: becomes `<website-name>_shop`.
- Only lowercase a-z, digits and underscores. The name is at most 32 characters, including the website prefix.

Click **Add database**. The password is shown **once**, right after creation. The system does not store it, so save it.

## Changing the password

The current password stops working immediately. The website's config file (`wp-config.php`, `.env`...) must be updated with the new one. The new password is also shown only once.

## Deleting

This deletes the database with all its data and its user, and **cannot be undone**. [Back up](/websites/backups/) first if the data matters.

## phpMyAdmin

Click **phpMyAdmin** to open an admin session in a new tab. The sign-in uses a temporary account with rights on that database only, which expires after 30 minutes or when you log out of phpMyAdmin. The database's real password is untouched and stored nowhere.

## PostgreSQL and browser management

From 1.2.7, install **PostgreSQL 17 or 18** from **Services**. It comes from the PGDG repositories and can coexist with MariaDB or MySQL. PostgreSQL listens only on loopback addresses and uses SCRAM password authentication.

When adding a database, choose its server. The choice is stored with that database and cannot be changed later; moving between engines requires a separate data migration. The Databases tab shows the server for each database.

- **MariaDB / MySQL:** open **phpMyAdmin**.
- **PostgreSQL:** open **Adminer**, installed with PostgreSQL. Adminer's standalone login form is disabled.

Both buttons open a new tab using a temporary account restricted to the selected database. It expires after 30 minutes or at sign-out. Use the website's normal database credentials in your application, not this temporary browser account.

phpMyAdmin's new **Harbor** theme and Adminer's matching panel styling provide light/dark modes. On an existing server, run `sudo mpn panel migrate -apply` to install or refresh the phpMyAdmin theme.

PostgreSQL backups use `pg_dump`; restores use `psql`. See [Backups](/websites/backups/).
