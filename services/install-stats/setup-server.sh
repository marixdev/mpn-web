#!/bin/sh
# Run as root from the reviewed deployment bundle on mpanel.biz.
# Requires PHP-FPM 8.5 and MySQL/MariaDB, installed via the panel Services tab.
set -eu
umask 077
site_name=${MPN_STATS_SITE:-mpanel-biz}
case "$site_name" in ''|*[!A-Za-z0-9_-]*) echo 'Invalid site name' >&2; exit 1 ;; esac
[ "$(id -u)" = 0 ] || { echo 'Run as root.' >&2; exit 1; }
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
for cmd in python3 openssl curl systemctl mpn php8.5 php-fpm8.5; do command -v "$cmd" >/dev/null || { echo "Missing: $cmd" >&2; exit 1; }; done
php8.5 -r 'exit(extension_loaded("pdo_mysql") ? 0 : 1);' || { echo 'Install PHP MySQL/PDO support first.' >&2; exit 1; }
client=$(command -v mysql || command -v mariadb || true)
[ -n "$client" ] || { echo 'Install MySQL in the panel Services tab first.' >&2; exit 1; }
"$client" --batch --skip-column-names -e 'SELECT 1' >/dev/null
# Reuse only the previous certificate for this exact hostname, after checking
# its name and expiry. Import through mpn so the new site's SSL state is correct.
if ! mpn site vhost -name "$site_name" | python3 -c 'import json,sys;sys.exit(0 if json.load(sys.stdin)["tls"] else 1)'; then
 old_cert=/etc/mpn/certs/mpanel/fullchain.pem
 old_key=/etc/mpn/certs/mpanel/privkey.pem
 [ -r "$old_cert" ] && [ -r "$old_key" ] || { echo 'Issue SSL for the new site in the panel before continuing.' >&2; exit 1; }
 openssl x509 -in "$old_cert" -noout -checkhost mpanel.biz >/dev/null
 openssl x509 -in "$old_cert" -noout -checkend 86400 >/dev/null
 python3 - "$old_cert" "$old_key" <<'PYSSL' | mpn site ssl-custom -name "$site_name" -apply
import json,pathlib,sys
print(json.dumps({'cert':pathlib.Path(sys.argv[1]).read_text(),'key':pathlib.Path(sys.argv[2]).read_text(),'chain':'','allow_untrusted':False}))
PYSSL
fi
# Ask for a newly managed LE certificate after HTTPS works. A previously stored
# Cloudflare token, if present, stays local and goes only to the panel on stdin.
if [ -s /etc/mpn/certs/mpanel/cloudflare.token ]; then
 mpn site ssl -name "$site_name" -cf -apply < /etc/mpn/certs/mpanel/cloudflare.token || echo 'LE reissue failed; the imported valid certificate remains active.'
else
 mpn site ssl -name "$site_name" -apply || echo 'LE reissue failed; the imported valid certificate remains active. Configure DNS validation in SSL before it expires.'
fi
install -d -m 0750 -o root -g mpanelweb /home/mpanelweb/.install-stats
install -m 0640 -o root -g mpanelweb api.php /home/mpanelweb/.install-stats/api.php
"$client" --batch -e 'CREATE DATABASE IF NOT EXISTS mpn_install_stats CHARACTER SET ascii COLLATE ascii_bin'
"$client" --batch mpn_install_stats < schema.sql
socket=$("$client" --batch --skip-column-names -e 'SELECT @@socket')
export MPN_STATS_DB_SOCKET="$socket"
python3 - <<'PY'
import json,os,pathlib,re,secrets
p=pathlib.Path('/home/mpanelweb/.install-stats/config.json')
if not p.exists():
 socket=os.environ['MPN_STATS_DB_SOCKET']
 if not re.fullmatch(r'/[A-Za-z0-9_./-]+',socket):raise SystemExit('Unsupported database socket path')
 p.write_text(json.dumps({'dsn':f'mysql:unix_socket={socket};dbname=mpn_install_stats;charset=ascii','username':'mpn_stats','password':secrets.token_hex(32),'secret':secrets.token_hex(32)}))
 p.chmod(0o600)
PY
# Password goes on stdin, not argv, shell traces, repository or output.
sql=$(mktemp)
err=$(mktemp)
trap 'rm -f "$sql" "$err"' EXIT INT TERM
python3 - > "$sql" <<'PY'
import json,re
c=json.load(open('/home/mpanelweb/.install-stats/config.json'))
pw=c['password']
if not re.fullmatch(r'[0-9a-f]{64}',pw):raise SystemExit('Invalid database configuration')
print("CREATE USER IF NOT EXISTS 'mpn_stats'@'localhost' IDENTIFIED BY '"+pw+"';")
print("GRANT SELECT, INSERT ON mpn_install_stats.installations TO 'mpn_stats'@'localhost';")
print("GRANT SELECT, INSERT, UPDATE, DELETE ON mpn_install_stats.installation_limits TO 'mpn_stats'@'localhost';")
print("GRANT SELECT, UPDATE ON mpn_install_stats.installation_totals TO 'mpn_stats'@'localhost';")
PY
if ! "$client" --batch < "$sql" 2> "$err"; then echo 'Could not provision statistics database account; inspect locally as root.' >&2; exit 1; fi
chown root:mpanelweb /home/mpanelweb/.install-stats/config.json
chmod 0640 /home/mpanelweb/.install-stats/config.json
install -d -m 0755 /etc/nginx/snippets
sed "s|/run/php/mpanel.sock|/run/php/$site_name.sock|" nginx-fastcgi.conf > /etc/nginx/snippets/mpn-install-stats-fastcgi.conf
chmod 0644 /etc/nginx/snippets/mpn-install-stats-fastcgi.conf
# The recreated PHP website owns its pool. Use the panel's supported settings.
mpn site set -name "$site_name" -ini memory_limit=32M -ini max_execution_time=5 -ini display_errors=Off -apply
echo '17 * * * * mpanelweb /usr/bin/php8.5 /home/mpanelweb/.install-stats/api.php --cleanup >/dev/null 2>&1' > /etc/cron.d/mpn-install-stats
chmod 0644 /etc/cron.d/mpn-install-stats
backup="/var/backups/mpn-install-stats/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$backup"
mpn site vhost -name "$site_name" > "$backup/vhost.json"
python3 - "$backup/vhost.json" > "$backup/vhost.conf" <<'PY'
import json,sys
print(json.load(open(sys.argv[1]))['text'],end='')
PY
# The template uses the recreated site's own root and certificate directory.
cp vhost.conf "$backup/vhost.new.conf"
# Use the panel's validated custom-vHost path; do not patch its SQLite store.
mpn site vhost -name "$site_name" -stdin -apply < "$backup/vhost.new.conf"
echo "Statistics endpoint configured. vHost backup: $backup/vhost.conf"
# A GET never invents an installation. Validate API before publishing telemetry.
curl -fsS --resolve mpanel.biz:443:127.0.0.1 --max-time 5 https://mpanel.biz/api/installations/count | python3 -c 'import json,sys;d=json.load(sys.stdin);assert isinstance(d.get("count"),int) and d["count"]>=0;print("Installation statistics API verified")'
# Stage as the website account, outside the served tree, then keep a rollback copy.
stamp=$(date -u +%Y%m%dT%H%M%SZ)
staging="/home/mpanelweb/.htdocs-stats-$stamp"
install -d -m 0755 -o mpanelweb -g mpanelweb "$staging"
runuser -u mpanelweb -- python3 - website.zip "$staging" <<'PYWEB'
import pathlib,sys,zipfile
with zipfile.ZipFile(sys.argv[1]) as z:
 for n in z.namelist():
  p=pathlib.PurePosixPath(n)
  if p.is_absolute() or '..' in p.parts:raise SystemExit('Unsafe website archive')
 z.extractall(sys.argv[2])
PYWEB
mv /home/mpanelweb/htdocs "/home/mpanelweb/.htdocs-before-stats-$stamp"
mv "$staging" /home/mpanelweb/htdocs
echo 'Website, installer and three-language disclosures published.'
echo 'The server-side counter starts with recorded reports; no historic installs were added.'
echo 'Turn off the website SSH/SFTP access in the panel after verification.' 
