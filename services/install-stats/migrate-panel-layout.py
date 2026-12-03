#!/usr/bin/env python3
"""Root-only, reversible migration of the existing installation counter.

Keep credentials private, move the PHP entry point into htdocs, and copy the
database through the supported panel CLI. Never edit the panel's SQLite store.
"""
import datetime
import grp
import json
import os
from pathlib import Path
import pwd
import re
import shutil
import subprocess
import sys

SITE = 'mpanel-biz'
HOME = Path('/home/mpanelweb')
CONFIG = HOME / '.install-stats/config.json'
OLD_API = HOME / '.install-stats/api.php'
API = HOME / 'htdocs/api/installations.php'
OLD_DB = 'mpn_install_stats'
NEW_DB = 'mpanel_biz_install_stats'
CRON = Path('/etc/cron.d/mpn-install-stats')
BEGIN = '# BEGIN MPN INSTALLATION STATISTICS'
END = '# END MPN INSTALLATION STATISTICS'


def run(args, data=None):
    # CLI database creation prints a password: capture it, never print it.
    return subprocess.run(args, input=data, stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE, check=True).stdout


def site_vhost(text):
    return run(['mpn', 'site', 'vhost', '-name', SITE, '-stdin', '-apply'], text.encode())


def replace_routes(text, paused=False):
    if text.count(BEGIN) != 1 or text.count(END) != 1:
        raise RuntimeError('Expected one statistics routes block; no changes made')
    before, rest = text.split(BEGIN, 1)
    _, after = rest.split(END, 1)
    blocks = [BEGIN, '    # PHP files may only execute through the two exact API routes.',
              r'    location ~* \.php(?:/|$) { return 404; }']
    for path in ['/api/installations', '/api/installations/count']:
        blocks.append('    location = ' + path + ' {')
        if paused:
            blocks += ['        add_header Retry-After 60 always;', '        return 503;']
        else:
            blocks += [
                '        access_log off;',
                '        error_log /var/log/mpn/sites/mpanel-biz/error.log crit;',
                '        client_max_body_size 512;',
                '        include fastcgi_params;',
                '        fastcgi_param SCRIPT_FILENAME ' + str(API) + ';',
                '        fastcgi_param MPN_STATS_PEER $remote_addr;',
                '        fastcgi_param MPN_STATS_CF_IP $http_cf_connecting_ip;',
                '        fastcgi_param HTTP_PROXY "";',
                '        fastcgi_pass unix:/run/php/mpanel-biz.sock;',
                '        fastcgi_connect_timeout 1s;',
                '        fastcgi_read_timeout 5s;',
                '        fastcgi_send_timeout 5s;',
            ]
        blocks.append('    }')
    return before + '\n'.join(blocks) + '\n    ' + END + after


def public_api(source):
    old = "__DIR__.'/config.json'"
    new = "'/home/mpanelweb/.install-stats/config.json'"
    if source.count(old) == 1:
        return source.replace(old, new)
    if new in source:
        return source
    raise RuntimeError('Unexpected API configuration path; refusing to guess')


def main():
    if os.geteuid() != 0:
        raise RuntimeError('Run as root')
    os.umask(0o077)
    mysql = shutil.which('mysql') or shutil.which('mariadb')
    dump = shutil.which('mysqldump') or shutil.which('mariadb-dump')
    if not mysql or not dump:
        raise RuntimeError('MySQL client and dump command are required')
    original_config = CONFIG.read_bytes()
    config = json.loads(original_config)
    if config.get('username') != 'mpn_stats':
        raise RuntimeError('Unexpected API database account')
    match = re.search(r'(?:^|;)dbname=([^;]+)', config['dsn'])
    current = match.group(1) if match else None
    if current not in [OLD_DB, NEW_DB]:
        raise RuntimeError('Unexpected source database')
    original_vhost = json.loads(run(['mpn', 'site', 'vhost', '-name', SITE]))
    if not original_vhost.get('tls'):
        raise RuntimeError('Issue SSL through the panel first')
    old_text = original_vhost['text']
    paused = replace_routes(old_text, paused=True)
    final = replace_routes(old_text)
    source = public_api((API if API.exists() else OLD_API).read_text())
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
    backup = Path('/var/backups/mpn-install-stats') / ('panel-layout-' + stamp)
    backup.mkdir(parents=True, mode=0o700)
    (backup / 'vhost.conf').write_text(old_text)
    (backup / 'config.json').write_bytes(original_config)
    old_cron = CRON.read_bytes() if CRON.exists() else None
    if old_cron is not None:
        (backup / 'cron').write_bytes(old_cron)
    old_public = API.read_bytes() if API.exists() else None
    if old_public is not None:
        (backup / 'public-api.php').write_bytes(old_public)

    def query(sql):
        return run([mysql, '--batch', '--skip-column-names', '-e', sql]).decode().strip()

    changed = False
    try:
        # The validated reload drains old workers before copying: no accepted
        # reports may be left behind in the source database during migration.
        changed = True
        site_vhost(paused)
        records = json.loads(run(['mpn', 'db', 'list', '-site', SITE, '-json']))
        registered = any(d.get('name', d.get('Name')) == NEW_DB for d in records)
        if not registered:
            exists = query("SELECT COUNT(*) FROM information_schema.schemata WHERE schema_name='" + NEW_DB + "'")
            if exists != '0':
                raise RuntimeError('Target database already exists outside the panel; refusing to overwrite it')
            output = run(['mpn', 'db', 'add', '-site', SITE, '-name', NEW_DB, '-apply'])
            (backup / 'panel-database-credentials.txt').write_bytes(output)
        if current == OLD_DB:
            tables = query("SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='" + NEW_DB + "'")
            if tables != '0':
                raise RuntimeError('Target database is not empty; source remains intact')
            snapshot = backup / (OLD_DB + '.sql')
            with snapshot.open('wb') as out:
                subprocess.run([dump, '--single-transaction', '--no-tablespaces', OLD_DB],
                               stdout=out, stderr=subprocess.PIPE, check=True)
            with snapshot.open('rb') as inp:
                subprocess.run([mysql, NEW_DB], stdin=inp, stdout=subprocess.PIPE,
                               stderr=subprocess.PIPE, check=True)
            for table in ['installations', 'installation_totals', 'installation_limits']:
                old_n = query('SELECT COUNT(*) FROM ' + OLD_DB + '.' + table)
                new_n = query('SELECT COUNT(*) FROM ' + NEW_DB + '.' + table)
                if old_n != new_n:
                    raise RuntimeError('Database copy verification failed')
            if query('SELECT total FROM ' + OLD_DB + '.installation_totals WHERE id=1') != query('SELECT total FROM ' + NEW_DB + '.installation_totals WHERE id=1'):
                raise RuntimeError('Counter copy verification failed')
        # Keep the application's existing restricted account and its password.
        query("GRANT SELECT, INSERT ON " + NEW_DB + ".installations TO 'mpn_stats'@'localhost'; "
              "GRANT SELECT, UPDATE ON " + NEW_DB + ".installation_totals TO 'mpn_stats'@'localhost'; "
              "GRANT SELECT, INSERT, UPDATE, DELETE ON " + NEW_DB + ".installation_limits TO 'mpn_stats'@'localhost';")
        user = pwd.getpwnam('mpanelweb').pw_uid
        group = grp.getgrnam('mpanelweb').gr_gid
        API.parent.mkdir(mode=0o755, exist_ok=True)
        os.chown(API.parent, user, group)
        API.parent.chmod(0o755)
        API.write_text(source)
        os.chown(API, user, group)
        API.chmod(0o640)
        run(['php8.5', '-l', str(API)])
        config['dsn'] = re.sub(r'(?<=dbname=)' + re.escape(current) + r'(?=;|$)', NEW_DB, config['dsn'], count=1)
        CONFIG.write_text(json.dumps(config))
        os.chown(CONFIG, 0, group)
        CONFIG.chmod(0o640)
        CRON.write_text('17 * * * * mpanelweb /usr/bin/php8.5 ' + str(API) + ' --cleanup >/dev/null 2>&1\n')
        CRON.chmod(0o644)
        run(['runuser', '-u', 'mpanelweb', '--', 'php8.5', str(API), '--cleanup'])
        site_vhost(final)
        data = json.loads(run(['curl', '-fsS', '--resolve', 'mpanel.biz:443:127.0.0.1',
                              '--max-time', '5', 'https://mpanel.biz/api/installations/count']))
        if type(data.get('count')) is not int or data['count'] < 0:
            raise RuntimeError('Public API verification failed')
        code = run(['curl', '-sS', '-o', '/dev/null', '-w', '%{http_code}',
                    '--resolve', 'mpanel.biz:443:127.0.0.1', '--max-time', '5',
                    'https://mpanel.biz/api/installations.php']).decode()
        if code != '404':
            raise RuntimeError('Direct PHP file protection failed')
        print('API: ' + str(API))
        print('Panel database: ' + NEW_DB)
        print('Verified count: ' + str(data['count']))
        print('Backup: ' + str(backup))
        print('Original database retained: ' + OLD_DB)
    except Exception:
        if changed:
            CONFIG.write_bytes(original_config)
            if old_cron is not None:
                CRON.write_bytes(old_cron)
            if old_public is not None:
                API.write_bytes(old_public)
            try:
                site_vhost(old_text)
            except Exception:
                print('Could not restore vHost automatically. Backup: ' + str(backup), file=sys.stderr)
        raise


if __name__ == '__main__':
    try:
        main()
    except subprocess.CalledProcessError:
        print('A server command failed; credentials have not been printed. Original configuration restoration was attempted.', file=sys.stderr)
        sys.exit(1)
    except Exception as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
