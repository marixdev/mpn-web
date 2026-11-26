---
title: Users
description: Create panel accounts for other people and choose which websites each one may view, manage or fully control.
---

![The Users page](../../../assets/screenshots/en/users.png)

The **Users** page creates accounts that other people use to sign in to the panel. A user sees only the websites given to them, and on each website does only what their role allows. The administrator account you created at [first-run setup](/setup/) is not on this list and always has full access.

## Roles

Each website given to a user has one of three roles. Each role includes everything the role before it can do.

| Role | What the user can do on that website |
|---|---|
| **View** | Sees the website's pages, files, backups, logs and activity. Changes nothing. |
| **Manage** | Also changes files, databases, cron jobs, [background services](/websites/background/), WordPress and email. |
| **Full** | Also changes SSL, the vHost and SSH, opens the terminal and restores backups. |

Server-wide pages, such as Firewall, Services, Security, Users and Update, stay with the administrator.

## Adding a user

1. Open **Add a user**.
2. Enter a **User name**: lower-case letters, numbers, `-` and `_`, starting with a letter.
3. Enter the **Password** twice. It must be at least 12 characters.
4. Click **Add user**.

The badge at the top right shows how many users exist and the maximum allowed.

## Changing a user

Click **Settings** on the user's row.

- **Websites and roles**: pick **No access**, **View**, **Manage** or **Full** for each website, then click **Save websites**.
- **Sign-in**: **Set new password** gives the user a new password.
- **Access**: **Disable** stops the user from signing in without removing the account. **Allow database browser** lets the user open the database browser for their websites. Turning it off ends the user's panel sessions. A database browser window that is already open keeps working until its temporary database login expires, 30 minutes after it was opened.
- **Remove user**: type the user name to confirm, then click **Remove user**.

What each user does is recorded in the [activity log](/activity/) under their name.
