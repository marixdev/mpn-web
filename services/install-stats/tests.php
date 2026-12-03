<?php
declare(strict_types=1);
define('MPN_STATS_TEST', true);
require __DIR__.'/api.php';
function check(bool $ok, string $message): void { if (!$ok) { throw new RuntimeException($message); } }
function event(int $id): string { return json_encode(['installation_id'=>sprintf('%064x', $id),'identity_kind'=>'hardware','version'=>'1.2.6','provider'=>'digitalocean'], JSON_THROW_ON_ERROR); }
$now = new DateTimeImmutable('2026-12-03T12:00:00Z'); $secret = str_repeat('s', 64);
check(stats_source_ip(['MPN_STATS_PEER'=>'192.0.2.1','MPN_STATS_CF_IP'=>'198.51.100.1']) === '192.0.2.1', 'Spoofed Cloudflare header trusted');
check(stats_source_ip(['MPN_STATS_PEER'=>'173.245.48.1','MPN_STATS_CF_IP'=>'198.51.100.1']) === '198.51.100.1', 'Cloudflare visitor not recognized');
check(stats_ip('::ffff:192.0.2.1') === '192.0.2.1', 'Mapped IPv4 not normalized');
check(stats_ip_key('2001:db8::1',$secret,$now) === stats_ip_key('2001:db8::2',$secret,$now), 'IPv6 /64 not grouped');
check(stats_ip_key('192.0.2.1',$secret,$now) !== stats_ip_key('192.0.2.1',$secret,$now->modify('+1 day')), 'IP key did not rotate');
foreach (['{}',event(0),event(1).'{}',str_replace('hardware','unknown',event(1)),str_replace('1.2.6','bad',event(1)),substr(event(1),0,-1).',"hostname":"private"}',str_replace('digitalocean','forged-provider',event(1)),str_repeat('x',1024)] as $bad) {
    try { stats_validate($bad); throw new RuntimeException('Invalid payload accepted'); } catch (InvalidArgumentException | JsonException $e) {}
}
check(stats_validate(event(1))['identity_kind'] === 'hardware', 'Valid report rejected');
check(stats_validate(str_replace(',"provider":"digitalocean"','',event(1)))['provider']==='unknown', 'Legacy event needs unknown provider');
echo "Identifier, provider, validation, trusted-proxy and IP privacy tests passed\n";

$dsn = getenv('MPN_STATS_TEST_DSN');
if (!$dsn) { echo "MySQL integration tests skipped: set MPN_STATS_TEST_DSN to a disposable mpn_stats_test database\n"; exit(0); }
$config = ['dsn'=>$dsn,'username'=>getenv('MPN_STATS_TEST_USER') ?: 'root','password'=>getenv('MPN_STATS_TEST_PASSWORD') ?: '', 'secret'=>$secret];
$db = stats_db($config);
check(str_starts_with((string)$db->query('SELECT DATABASE()')->fetchColumn(),'mpn_stats_test'), 'Refusing to run destructive fixture tests outside mpn_stats_test');
if (($argv[1] ?? '') === '--worker') {
    stats_record($db, stats_validate(event(1000)), hash('sha256','test-network'), $now); exit(0);
}
$db->exec('DROP TABLE IF EXISTS installation_limits, installation_totals, installations');
$db->exec((string)file_get_contents(__DIR__.'/schema.sql'));
$server = ['REQUEST_METHOD'=>'POST','REQUEST_URI'=>'/api/installations','CONTENT_TYPE'=>'application/json','MPN_STATS_PEER'=>'192.0.2.1'];
foreach ([[1,'192.0.2.1',201],[1,'192.0.2.1',200],[1,'192.0.2.2',200],[2,'192.0.2.1',201]] as [$id,$ip,$expected]) {
    $s=$server; $s['MPN_STATS_PEER']=$ip; [$status]=stats_handle($db,$config,$s,event($id)); check($status===$expected,'Deduplication or reassigned-IP handling failed');
}
check((int)$db->query('SELECT total FROM installation_totals WHERE id=1')->fetchColumn()===2,'Incorrect total');
check((int)$db->query('SELECT COUNT(*) FROM installations')->fetchColumn()===2,'Incorrect stored IDs');
// Real simultaneous PHP processes share the database, exercising transaction locks.
$children=[];
for($i=0;$i<12;$i++) { $proc=proc_open([PHP_BINARY,__FILE__,'--worker'],[0=>['file','/dev/null','r'],1=>['file','/dev/null','w'],2=>['file','/dev/null','w']],$pipes);check(is_resource($proc),'Worker start failed');$children[]=$proc; }
foreach($children as $proc) { check(proc_close($proc)===0,'Concurrent report failed'); }
check((int)$db->query('SELECT COUNT(*) FROM installations WHERE installation_id="'.sprintf('%064x',1000).'"')->fetchColumn()===1,'Concurrent duplicate inserted');
check((int)$db->query('SELECT total FROM installation_totals WHERE id=1')->fetchColumn()===3,'Concurrent duplicate changed total');
for($i=3;$i<=60;$i++) { [$status]=stats_handle($db,$config,$server,event($i));check($status===201,'Early rate limit'); }
[$status]=stats_handle($db,$config,$server,event(61));check($status===429,'Per-network budget bypassed');
[$status]=stats_handle($db,$config,$server,event(1));check($status===200,'Known ID should remain idempotent when rate limited');
$db->exec('UPDATE installation_limits SET hits=3000 WHERE bucket LIKE "day:%"');
$s=$server;$s['MPN_STATS_PEER']='198.51.100.1';[$status]=stats_handle($db,$config,$s,event(62));check($status===429,'Global budget bypassed');
check((int)$db->query('SELECT COUNT(*) FROM installations')->fetchColumn() === (int)$db->query('SELECT total FROM installation_totals WHERE id=1')->fetchColumn(),'Counter and rows diverged after rejected reports');
$s=$server;$s['HTTP_ORIGIN']='https://untrusted.example';[$status]=stats_handle($db,$config,$s,event(63));check($status===403,'Cross-origin browser report accepted');
$s=$server;$s['REQUEST_METHOD']='GET';[$status]=stats_handle($db,$config,$s,'');check($status===405,'Wrong method accepted');
$s=$server;$s['REQUEST_METHOD']='GET';$s['REQUEST_URI']='/api/installations/count';[$status,$headers,$body]=stats_handle($db,$config,$s,'');check($status===200&&is_int($body['count'])&&$headers['Cache-Control']==='public, max-age=300','Public count response invalid');
$cols=$db->query('SHOW COLUMNS FROM installations')->fetchAll(PDO::FETCH_COLUMN);check($cols===['installation_id','identity_kind','version','provider','created_at'],'Unexpected data retained');
check((int)$db->query("SELECT COUNT(*) FROM installations WHERE provider='digitalocean'")->fetchColumn()===(int)$db->query('SELECT COUNT(*) FROM installations')->fetchColumn(),'Provider report lost accepted records');
echo "MySQL integration: deduplication, concurrent inserts, shared/reassigned IPs, budgets and counter consistency passed\n";
