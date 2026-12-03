# Installation statistics

Small PHP 8.1+ / PDO MySQL endpoint for mpanel.biz. Astro still generates the
landing page and docs; Nginx serves those files directly. Only two exact API
routes execute PHP. No framework, Composer dependency or additional daemon.

## Data and limits

- Installer posts only after a fresh install finishes and prints its setup URL.
  Updates exit before reporting; existing/partial installations are conservatively
  excluded. Hardware UUID (when valid) is preferred, then an application-scoped
  one-way hash of machine-id, then a random ID. Raw source identifiers stay on the VPS.
- MySQL primary key makes the identifier idempotent. Source IP is NOT a unique
  installation/owner key. Reassigned and shared IPs may produce multiple records.
- POST body: exactly `installation_id` (64 hex), `identity_kind`
  (`hardware|machine|random`), `version`, `provider`; at most 512 bytes. No setup tokens,
  passwords, hostname, domains, system profile or website data.
- IP used only for abuse budgets. nginx overwrites dedicated FastCGI params.
  The CF visitor header is trusted only for official CF peer ranges listed in
  api.php. Review those ranges periodically, especially if proxy routing changes.
  IPv4-mapped IPv6 is normalized; IPv6 /64 shares one budget. A server-secret
  HMAC rotates daily. Buckets expire after 48 hours and an hourly cron cleans them.
- 60 new IDs/source network/hour, 3,000 new IDs/UTC day globally. Duplicate IDs
  do not consume quota. An unauthenticated report does NOT prove a real install:
  distributed spoofing remains possible. No embedded API secret pretends to fix it.
- SQL transaction locks the global bucket before per-IP bucket. Record, budgets
  and aggregate total commit together; rejected or failed transactions don't count.
  Public count is an O(1) aggregate query; HTTP max-age is 300 seconds.
- Installer request uses verified HTTPS, max 3 seconds, no redirects, retries or
  recurring reporting. Local marker is written only after HTTP 200/201. Errors
  never fail setup. The public count stays hidden on API failure, not a fake zero.
- Public total starts at zero; no historical counts are invented.

## VPS deployment

1. Back up the existing website and vHost. Recreate `mpanel.biz` as PHP 8.5 using
   account `mpanelweb` (new site ID normally `mpanel-biz`), restore the static output and reissue TLS. Install MySQL
   through the panel Services tab first. Do not change the rest of the VPS services.
2. Upload a reviewed deployment bundle OUTSIDE htdocs, e.g.
   `/home/mpanelweb/install-stats-deploy/`. It contains api.php, schema.sql,
   nginx-fastcgi.conf, nginx-location.conf, vhost.conf, website.zip, setup-server.sh,
   migrate-panel-layout.py and SHA256SUMS.
3. Run `MPN_STATS_SITE=mpanel-biz sh setup-server.sh` as root from that directory. The script checks its
   bundle hashes, creates a dedicated MySQL database/user with per-table grants,
   generates passwords and HMAC key locally (never in argv/logs), installs
   private files at `/home/mpanelweb/.install-stats/`, configures the PHP site through
   `mpn site set` and the custom vHost through `mpn site vhost`. No manual edits
   to the panel's SQLite database. The password is not rotated on subsequent runs.
4. The custom vHost's HTTP block must redirect to HTTPS; its TLS block must keep
   the `/.well-known/acme-challenge/` exception and use `/home/mpanelweb/htdocs`.
   The script saves the old vHost in `/var/backups/mpn-install-stats/`, applies
   the reviewed vhost.conf using the new account/root and certificate directory,
   and lets `mpn` test/reload nginx with rollback on failure.
5. The script verifies `/api/installations/count` returns HTTP 200 JSON before
   publishing website.zip (the updated installer, three-language docs and landing page).
   Do not POST fake production events just to see the number move. Use a disposable
   MySQL test database and tests.php for functional checks instead.
6. Ensure a new `SHA256SUMS` covers any later change to the bundle. Hashes detect
   corruption; they do not authenticate an untrusted bundle. Inspect the code and
   obtain it through the authenticated project repository/file manager.

The FastCGI directives are inlined in both routes because Mini Panel forbids custom
include paths in hand-written vHosts. Only the standard `include fastcgi_params;`
is used. Nginx disables access logging and restricts error logging to critical
errors in the site's own log directory on these two routes. PHP disables error
output and request error logging and returns generic errors. Existing CDN/global
infrastructure logs are outside this service's retention policy. Do not enable
database general-query logging for these tables. Back up the statistics database
and its private config. The final migration creates `mpanel_biz_install_stats`
through `mpn db add`, so the active database appears in this site's Databases
tab and participates in the panel's site database backups. The original
`mpn_install_stats` is retained as a rollback copy; it is not the active database
after migration and is not registered with the panel.

The site PHP pool is `ondemand` as generated by Mini Panel. PHP request memory is
set to 32 MB via the panel. Static pages do not start a PHP worker.

### API files and panel database ownership

After deployment the editable entry point is
`/home/mpanelweb/htdocs/api/installations.php`. Only the two exact routes
`/api/installations` and `/api/installations/count` execute it. Direct requests
to PHP file paths return 404, avoiding accidental static PHP source serving.
The file is owned by the website account with mode 0640; the PHP worker can
read it. Credentials remain outside the document root at
`/home/mpanelweb/.install-stats/config.json`, mode 0640 root:mpanelweb.

For an existing deployment, run `python3 migrate-panel-layout.py` as root.
The migration pauses the API routes while copying (the static website stays
available), uses the supported panel CLI to create the correctly prefixed
database, and verifies row counts and the aggregate total before switching.
Existing credentials and the restricted application account are retained;
the separate panel-created database owner enables phpMyAdmin management.
The migration refuses to overwrite a nonempty target or adopt an unregistered
target. It never modifies the panel's SQLite store or drops the original DB.
Private backups go under `/var/backups/mpn-install-stats/panel-layout-*/`.
Failure triggers restoration of the previous config, vHost and cron; the new
database remains registered for inspection. Re-running after success is safe.

## Tests

```
sh -n public/install.sh
python3 scripts/tests/installation-stats.py
php -l services/install-stats/api.php
php services/install-stats/tests.php
```

For real transaction/concurrency tests set `MPN_STATS_TEST_DSN`,
`MPN_STATS_TEST_USER`, `MPN_STATS_TEST_PASSWORD`. The database name MUST begin
with `mpn_stats_test` and be disposable: the test resets its fixture tables.
The GitHub Actions workflow provides an isolated MySQL 8.4 service and runs the
integration suite plus the Astro build. No production secrets are needed.

## Rollback

Use the backup's vhost.conf with `mpn site vhost -name mpanel-biz -stdin -apply`,
restore the previous static build/install.sh and remove the statistics cron.
Keep the statistics database/private config until deciding whether to retire
the feature. No installer update is necessary on users' machines.

During the actual migration the old account was retained and the replacement
PHP site uses account `mpanelweb`, site ID `mpanel-biz`. The original files remain
in `/home/mpanel/htdocs` and the full backup is
`/var/backups/mpn/mpanel/20261203-122313`. The first attempt at LE validation
failed behind the Cloudflare proxy while the new site had no trusted origin TLS.
Provision SSL through the panel's SSL tab before running setup-server.sh. The
script checks SSL is enabled and does not import private keys, change certificates
or contact a CA. After temporarily disabling the CF proxy, allow resolver caches
to expire before retrying the panel's HTTP validation.

## Provider labels

`provider` is normalized using a bounded allowlist. The installer first reads the
local `/run/cloud-init/cloud-id`, then bounded DMI vendor/product hints. It never
queries metadata services, geolocates an IP or sends raw vendor strings. Generic
EC2-compatible, NoCloud, OpenStack, Hyper-V, QEMU and KVM hints remain unknown.
Missing provider in an older payload is normalized to unknown; unsupported labels
are rejected. The migration adds provider=unknown to existing rows without
inventing any vendor. A duplicate report does not overwrite its first provider.
`provider-report.sql` is an administrator-only aggregation of recorded rows, with
unknown retained. Detected platform may be an upstream hosting company rather
than the seller a customer pays. No synthetic production installations or vendors
are added; fixtures stay in the disposable test database.
