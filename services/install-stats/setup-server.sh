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
for cmd in python3 systemctl mpn php8.5 php-fpm8.5; do command -v "$cmd" >/dev/null || { echo "Missing: $cmd" >&2; exit 1; }; done
php8.5 -r 'exit(extension_loaded("pdo_mysql") ? 0 : 1);' || { echo 'Install PHP MySQL/PDO support first.' >&2; exit 1; }
client=$(command -v mysql || command -v mariadb || true)
[ -n "$client" ] || { echo 'Install MySQL in the panel Services tab first.' >&2; exit 1; }
"$client" --batch --skip-column-names -e 'SELECT 1' >/dev/null
install -d -m 0750 -o root -g mpanel /home/mpanel/.install-stats
install -m 0640 -o root -g mpanel api.php /home/mpanel/.install-stats/api.php
"$client" --batch -e 'CREATE DATABASE IF NOT EXISTS mpn_install_stats CHARACTER SET ascii COLLATE ascii_bin'
"$client" --batch mpn_install_stats < schema.sql
socket=$("$client" --batch --skip-column-names -e 'SELECT @@socket')
export MPN_STATS_DB_SOCKET="$socket"
python3 - <<'PY'
import json,os,pathlib,re,secrets
p=pathlib.Path('/home/mpanel/.install-stats/config.json')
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
c=json.load(open('/home/mpanel/.install-stats/config.json'))
pw=c['password']
if not re.fullmatch(r'[0-9a-f]{64}',pw):raise SystemExit('Invalid database configuration')
print("CREATE USER IF NOT EXISTS 'mpn_stats'@'localhost' IDENTIFIED BY '"+pw+"';")
print("GRANT SELECT, INSERT ON mpn_install_stats.installations TO 'mpn_stats'@'localhost';")
print("GRANT SELECT, INSERT, UPDATE, DELETE ON mpn_install_stats.installation_limits TO 'mpn_stats'@'localhost';")
print("GRANT SELECT, UPDATE ON mpn_install_stats.installation_totals TO 'mpn_stats'@'localhost';")
PY
if ! "$client" --batch < "$sql" 2> "$err"; then echo 'Could not provision statistics database account; inspect locally as root.' >&2; exit 1; fi
chown root:mpanel /home/mpanel/.install-stats/config.json
chmod 0640 /home/mpanel/.install-stats/config.json
install -d -m 0755 /etc/nginx/snippets
sed "s|/run/php/mpanel.sock|/run/php/$site_name.sock|" nginx-fastcgi.conf > /etc/nginx/snippets/mpn-install-stats-fastcgi.conf
chmod 0644 /etc/nginx/snippets/mpn-install-stats-fastcgi.conf
# The recreated PHP website owns its pool. Use the panel's supported settings.
mpn site set -name "$site_name" -ini memory_limit=32M -ini max_execution_time=5 -ini display_errors=Off -apply
echo '17 * * * * mpanel /usr/bin/php8.5 /home/mpanel/.install-stats/api.php --cleanup >/dev/null 2>&1' > /etc/cron.d/mpn-install-stats
chmod 0644 /etc/cron.d/mpn-install-stats
backup="/var/backups/mpn-install-stats/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$backup"
mpn site vhost -name "$site_name" > "$backup/vhost.json"
python3 - "$backup/vhost.json" > "$backup/vhost.conf" <<'PY'
import json,sys
print(json.load(open(sys.argv[1]))['text'],end='')
PY
python3 - "$backup/vhost.conf" > "$backup/vhost.new.conf" <<'PY'
import pathlib,re,sys
s=pathlib.Path(sys.argv[1]).read_text()
start='    # BEGIN MPN INSTALLATION STATISTICS'
end='    # END MPN INSTALLATION STATISTICS'
if start in s:s=re.sub(re.escape(start)+r'.*?'+re.escape(end)+r'\n?', '',s,flags=re.S)
anchor='    root /home/mpanel/htdocs;'
if s.count(anchor)!=1:raise SystemExit('Unexpected vHost: add nginx-location.conf manually in the TLS server block')
print(s.replace(anchor,pathlib.Path('nginx-location.conf').read_text()+'\n'+anchor),end='')
PY
# Use the panel's validated custom-vHost path; do not patch its SQLite store.
mpn site vhost -name "$site_name" -stdin -apply < "$backup/vhost.new.conf"
echo "Statistics endpoint configured. vHost backup: $backup/vhost.conf"
echo 'Verify https://mpanel.biz/api/installations/count before publishing install.sh.'
