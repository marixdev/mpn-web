---
title: Logs
description: View and search a website's access, error and application logs.
---

:::note
Systemd background services, raw custom vhosts and the systemd log instructions apply to Debian/Ubuntu and EL, not Alpine. On Alpine, use the available website logs. Raw custom vhost editing on supported systems is restricted to global administrators.
:::

The **Logs** tab shows the last lines of the website's logs, newest at the bottom. It is read-only: nothing can be edited or deleted here.

## Log types

Pick one at the top right:

- **Access**: every request sent to the website.
- **Error**: Nginx errors.
- **Application**: only for Node.js and Python websites, read from the website's systemd service.

## Search and line count

- **Search** filters the lines containing the text you enter (up to 100 characters).
- **Lines** sets how many of the last lines to show.
- Click **Show** to apply.

Above the log box you see the file path, its size, the number of matching lines, and a **Truncated** badge when the result is too long. If the file does not exist yet, the panel shows the path it looked for.

## Log rotation

Old logs are rotated daily and 14 copies are kept.

:::tip
When a website returns a 500 or 502 error, open the **Error** log first, then **Application** (for Node.js and Python) to find the cause.
:::
