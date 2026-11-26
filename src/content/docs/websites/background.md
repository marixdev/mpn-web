---
title: Background services
description: Keep a website's long-running program, such as a queue worker or scheduler, running under systemd as the website's own account.
---

![The Background tab](../../../assets/screenshots/en/site-background.png)

The **Background** tab adds programs that systemd keeps running for the website, such as a queue worker (`php artisan queue:work`), a scheduler or a small Node.js server. Use [Cron](/websites/cron/) for jobs that run on a schedule and then stop.

The program runs as the website's own account, never as root. If it stops, systemd starts it again.

## Adding a service

1. Enter a **Name** for the service.
2. Set the **Memory limit**: `0` for no limit, or between 32 and 4096 MB.
3. Enter the **Arguments**. The first argument is the script, relative to the website's folder. The panel adds the runtime in front: PHP, Node.js or the website's python. For example, on a Laravel site `artisan queue:work --tries=3` runs `php artisan queue:work --tries=3`.
4. Leave **Start it now and keep it running** ticked to start it at once.
5. Click **Add**.

Put quotes around an argument that contains spaces. Shell characters such as `` ; | & $ ` ( ) { } < > `` are not allowed, because the arguments go straight to the program without a shell.

Users with the **Manage** or **Full** role on the website can add and change its background services. See [Users](/users/).
