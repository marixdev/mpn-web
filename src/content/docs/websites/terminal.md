---
title: Terminal
description: A command line in the browser, signed in as the website's own account.
---

The **Terminal** tab opens a command-line session in the browser, signed in as the website's own system account. The session has only that account's permissions and cannot touch other websites.


## Requirements

The terminal needs SSH/SFTP login enabled for the website, see [SSH/SFTP](/websites/ssh/). If it is off, the tab shows a notice with a link to the Overview where you can turn it on.

## Session states

- **Connecting…** then **Connected**.
- **Session ended**: you typed `exit` or the session was closed.
- **Could not connect**: usually the panel's key is broken. Open the SSH/SFTP card in Overview in Overview and click **Restore key**.

The terminal and the file manager connect over SSH to the server itself, on the port sshd listens on. A port other than 22, set by your provider or changed in [Firewall › Service ports](/firewall/#service-ports), is found automatically.

The number of terminals open at once is limited. If the panel reports too many terminals, close older sessions and try again.

## Saved commands and command history

Open **Saved commands**, choose **New saved command**, and enter a single-line command. Saved commands follow the panel account and website across browsers. Choose **Insert into Terminal**, review the line, and press Enter when ready.

Administrators can open **Command history** to see **Date and time** (UTC), **User**, and **Command** for up to 72 hours. The history captures lines submitted at the Bash prompt. Input collected by a running program, such as a separate password prompt, falls outside this history.
