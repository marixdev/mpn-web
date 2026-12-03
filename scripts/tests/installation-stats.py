#!/usr/bin/env python3
"""Fixture tests: never install the panel, contact production or touch host IDs."""
import json, os, pathlib, subprocess, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
HELPER = ROOT / 'scripts/installation-stats.sh'
installer = (ROOT / 'public/install.sh').read_text()
embedded = installer.split('# BEGIN INSTALLATION STATISTICS\n', 1)[1].split('# END INSTALLATION STATISTICS', 1)[0]
assert embedded == HELPER.read_text()
assert installer.index('mpn_stats_report / "$SIGNED_VERSION"') > installer.index('Mini Panel is installed.')
assert installer.index('MPN_STATS_EXISTING=0') < installer.index('Installing nginx, its modules')
assert installer.index('exit 0\nfi\n\nsay "Installing nginx') < installer.index('mpn_stats_report / "$SIGNED_VERSION"')

with tempfile.TemporaryDirectory() as tmp:
    base = pathlib.Path(tmp)
    bin_dir = base / 'bin'; bin_dir.mkdir()
    curl = bin_dir / 'curl'
    curl.write_text('''#!/usr/bin/env python3
import json,os,sys
with open(os.environ['STATS_REQUESTS'],'a') as f:f.write(json.dumps(sys.argv[1:])+'\\n')
sys.stdout.write(os.environ.get('STATS_STATUS','201'))
sys.exit(int(os.environ.get('STATS_EXIT','0')))
'''); curl.chmod(0o755)
    requests = base / 'requests'
    env = os.environ | {'PATH': str(bin_dir)+':'+os.environ['PATH'], 'STATS_REQUESTS':str(requests)}
    def run(fn, root, *args, **extra):
        return subprocess.run(['sh','-c','. "$1"; shift; "$@"','sh',str(HELPER),fn,str(root),*args],env=env|extra,text=True,capture_output=True)
    def machine(name, uuid=None, mid='1234567890abcdef1234567890abcdef'):
        root=base/name; (root/'etc').mkdir(parents=True)
        if mid is not None:(root/'etc/machine-id').write_text(mid+'\n')
        if uuid is not None:
            p=root/'sys/class/dmi/id/product_uuid'; p.parent.mkdir(parents=True); p.write_text(uuid+'\n')
        return root
    uuid='12345678-1234-4321-9876-123456789abc'
    a=machine('a',uuid); b=machine('b',uuid,mid='f'*32)
    aid=run('mpn_stats_identity',a).stdout.strip()
    assert aid.startswith('hardware ') and aid==run('mpn_stats_identity',b).stdout.strip(), 'reimage changed stable hardware identity'
    assert uuid.replace('-','') not in aid
    assert run('mpn_stats_identity',machine('invalid','00000000-0000-0000-0000-000000000000')).stdout.startswith('machine ')
    assert run('mpn_stats_identity',machine('arm')).stdout.startswith('machine ')
    assert run('mpn_stats_identity',machine('none',mid=None)).stdout.startswith('random ')
    assert run('mpn_stats_report',a,'1.2.6','1').returncode==0 and not requests.exists(), 'upgrade reported'
    assert run('mpn_stats_report',a,'1.2.6','0').returncode==0
    args=json.loads(requests.read_text().splitlines()[0]); body=json.loads(args[args.index('--data')+1])
    assert sorted(body)==['identity_kind','installation_id','provider','version']
    assert body['provider']=='unknown'
    assert args[args.index('--max-time')+1]=='3'
    assert run('mpn_stats_report',a,'1.2.6','0').returncode==0
    assert len(requests.read_text().splitlines())==1, 'local retry reported twice'
    fail=machine('failure'); assert run('mpn_stats_report',fail,'1.2.6','0',STATS_EXIT='28').returncode!=0
    assert not (fail/'var/lib/mpn/install-statistics/recorded').exists()
    denied=machine('denied');assert run('mpn_stats_report',denied,'1.2.6','0',STATS_STATUS='429').returncode!=0
    assert not (denied/'var/lib/mpn/install-statistics/recorded').exists()
    def provider_fixture(name,cloud=None,vendor=None,product=None):
        r=machine(name)
        if cloud is not None:
            p=r/'run/cloud-init/cloud-id';p.parent.mkdir(parents=True);p.write_text(cloud+'\n')
        for filename,value in [('sys_vendor',vendor),('product_name',product)]:
            if value is not None:
                p=r/'sys/class/dmi/id'/filename;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(value+'\n')
        return r
    for name,cloud,vendor,product,want in [
        ('do','digitalocean','QEMU','Standard PC','digitalocean'),
        ('aws',None,'Amazon EC2','t3.micro','aws'),
        ('gce',None,'Google','Google Compute Engine','google-cloud'),
        ('hyperv',None,'Microsoft Corporation','Virtual Machine','unknown'),
        ('ec2-compatible','ec2','QEMU','Standard PC','unknown'),
        ('generic','nocloud','QEMU','KVM','unknown'),
        ('vultr',None,'Vultr','VM','vultr'),
        ('priority','hetzner','QEMU','VM','hetzner'),
        ('bad-hint','some-untrusted-provider','QEMU','VM','unknown'),
        ('missing',None,None,None,'unknown')]:
        r=provider_fixture(name,cloud,vendor,product)
        assert run('mpn_stats_provider',r).stdout.strip()==want, name
    assert (a/'var/lib/mpn/install-statistics/identity').stat().st_mode & 0o777==0o600
print('Installer identity, reimage, update, privacy and failure tests passed')
