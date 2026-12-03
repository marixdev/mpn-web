<?php
declare(strict_types=1);

// No framework, cookies, sessions, outbound requests or request logging.
// This endpoint counts accepted reports, not verified people or VPS owners.
final class StatsLimited extends RuntimeException {}

function stats_ip(string $value): string {
    $packed = @inet_pton($value);
    if ($packed === false) { throw new InvalidArgumentException('Invalid address'); }
    if (strlen($packed) === 16 && substr($packed, 0, 12) === str_repeat("\0", 10)."\xff\xff") { $packed = substr($packed, 12); }
    return (string)inet_ntop($packed);
}

function stats_in_network(string $ip, string $cidr): bool {
    [$base, $bits] = explode('/', $cidr);
    $ipBytes = inet_pton($ip); $baseBytes = inet_pton($base);
    if ($ipBytes === false || $baseBytes === false || strlen($ipBytes) !== strlen($baseBytes)) { return false; }
    $bytes = intdiv((int)$bits, 8); $extra = (int)$bits % 8;
    if (substr($ipBytes, 0, $bytes) !== substr($baseBytes, 0, $bytes)) { return false; }
    return $extra === 0 || ((ord($ipBytes[$bytes]) ^ ord($baseBytes[$bytes])) & (255 << (8 - $extra))) === 0;
}

function stats_source_ip(array $server): string {
    // FastCGI params set by nginx, NOT user-supplied HTTP X-Forwarded-For.
    $peer = stats_ip((string)($server['MPN_STATS_PEER'] ?? ''));
    // Official origin-proxy ranges checked 2026-12-03. Review periodically:
    // https://www.cloudflare.com/ips-v4/ and https://www.cloudflare.com/ips-v6/
    $ranges = explode(' ', '173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 162.158.0.0/15 104.16.0.0/13 104.24.0.0/14 172.64.0.0/13 131.0.72.0/22 2400:cb00::/32 2606:4700::/32 2803:f800::/32 2405:b500::/32 2405:8100::/32 2a06:98c0::/29 2c0f:f248::/32');
    foreach ($ranges as $range) {
        if (stats_in_network($peer, $range)) { return stats_ip((string)($server['MPN_STATS_CF_IP'] ?? '')); }
    }
    return $peer;
}

function stats_ip_key(string $ip, string $secret, DateTimeImmutable $now): string {
    $packed = inet_pton(stats_ip($ip));
    if (strlen($packed) === 16) { $packed = substr($packed, 0, 8).str_repeat("\0", 8); }
    // Rotate the derived identifier daily; retain only short-lived rate buckets.
    return hash_hmac('sha256', $now->format('Y-m-d').'|'.bin2hex($packed), $secret);
}

function stats_validate(string $raw): array {
    if (strlen($raw) > 512) { throw new InvalidArgumentException('Invalid report'); }
    $data = json_decode($raw, true, 8, JSON_THROW_ON_ERROR);
    if (!is_array($data)) { throw new InvalidArgumentException('Invalid report'); }
    // Pre-provider installers remain compatible without inventing a vendor.
    if (!array_key_exists('provider', $data)) { $data['provider'] = 'unknown'; }
    $keys = array_keys($data); sort($keys);
    if ($keys !== ['identity_kind', 'installation_id', 'provider', 'version']) { throw new InvalidArgumentException('Invalid fields'); }
    if (!is_string($data['installation_id']) || !preg_match('/\A[0-9a-f]{64}\z/D', $data['installation_id']) || $data['installation_id'] === str_repeat('0', 64)) { throw new InvalidArgumentException('Invalid identifier'); }
    if (!in_array($data['identity_kind'], ['hardware', 'machine', 'random'], true)) { throw new InvalidArgumentException('Invalid kind'); }
    if (!in_array($data['provider'], ['unknown','aws','azure','google-cloud','digitalocean','vultr','hetzner','linode','ovh','scaleway','upcloud','oracle-cloud','alibaba-cloud','tencent-cloud','exoscale','ibm-cloud','cloudsigma','contabo','netcup','hostinger','ionos','leaseweb','kamatera','racknerd','buyvm','datapacket'], true)) { throw new InvalidArgumentException('Invalid provider'); }
    if (!is_string($data['version']) || strlen($data['version']) > 32 || !preg_match('/\A[0-9]+\.[0-9]+\.[0-9]+(?:[-.][0-9A-Za-z.-]+)?\z/D', $data['version'])) { throw new InvalidArgumentException('Invalid version'); }
    return $data;
}

function stats_db(array $config): PDO {
    $db = new PDO($config['dsn'], $config['username'], $config['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_TIMEOUT => 2,
    ]);
    $db->exec('SET SESSION innodb_lock_wait_timeout=1');
    return $db;
}

function stats_exists(PDO $db, string $id): bool {
    $q = $db->prepare('SELECT 1 FROM installations WHERE installation_id=?'); $q->execute([$id]);
    return $q->fetchColumn() !== false;
}

function stats_record(PDO $db, array $data, string $ipHash, DateTimeImmutable $now): bool {
    if (stats_exists($db, $data['installation_id'])) { return false; }
    $db->exec('SET TRANSACTION ISOLATION LEVEL READ COMMITTED');
    $db->beginTransaction();
    try {
        $buckets = [
            ['day:'.$now->format('Y-m-d'), 3000],
            ['ip:'.$now->format('Y-m-d\TH').':'.$ipHash, 60],
        ];
        // Lock in the same order for every report; quota and insert commit together.
        $insert = $db->prepare('INSERT INTO installation_limits (bucket,hits,expires_at) VALUES (?,0,?) ON DUPLICATE KEY UPDATE bucket=bucket');
        $select = $db->prepare('SELECT hits FROM installation_limits WHERE bucket=? FOR UPDATE');
        foreach ($buckets as [$key, $limit]) {
            $insert->execute([$key, $now->modify('+48 hours')->format('Y-m-d H:i:s')]);
            $select->execute([$key]);
            if ((int)$select->fetchColumn() >= $limit) { throw new StatsLimited('Rate limited'); }
        }
        // Another request for this ID may have committed while we waited.
        if (stats_exists($db, $data['installation_id'])) { $db->rollBack(); return false; }
        $q = $db->prepare('INSERT INTO installations (installation_id,identity_kind,version,provider,created_at) VALUES (?,?,?,?,?)');
        $q->execute([$data['installation_id'], $data['identity_kind'], $data['version'], $data['provider'], $now->format('Y-m-d H:i:s')]);
        $q = $db->prepare('UPDATE installation_limits SET hits=hits+1 WHERE bucket=?');
        foreach ($buckets as [$key]) { $q->execute([$key]); }
        $db->exec('UPDATE installation_totals SET total=total+1 WHERE id=1');
        $db->commit();
        return true;
    } catch (Throwable $e) {
        if ($db->inTransaction()) { $db->rollBack(); }
        throw $e;
    }
}

function stats_handle(PDO $db, array $config, array $server, string $raw): array {
    $headers = ['Content-Type'=>'application/json; charset=utf-8', 'X-Content-Type-Options'=>'nosniff', 'Cache-Control'=>'no-store'];
    $path = parse_url((string)($server['REQUEST_URI'] ?? ''), PHP_URL_PATH);
    $method = $server['REQUEST_METHOD'] ?? '';
    if ($path === '/api/installations/count') {
        if ($method !== 'GET' && $method !== 'HEAD') { return [405, $headers + ['Allow'=>'GET, HEAD'], ['error'=>'method not allowed']]; }
        $total = $db->query('SELECT total FROM installation_totals WHERE id=1')->fetchColumn();
        if ($total === false) { throw new RuntimeException('Missing counter'); }
        $headers['Cache-Control'] = 'public, max-age=300';
        return [200, $headers, $method === 'HEAD' ? null : ['count'=>(int)$total]];
    }
    if ($path !== '/api/installations') { return [404, $headers, ['error'=>'not found']]; }
    if ($method !== 'POST') { return [405, $headers + ['Allow'=>'POST'], ['error'=>'method not allowed']]; }
    if (($server['HTTP_ORIGIN'] ?? '') !== '' && $server['HTTP_ORIGIN'] !== 'https://mpanel.biz') { return [403, $headers, ['error'=>'forbidden']]; }
    if (strtolower(trim(explode(';', $server['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') { return [415, $headers, ['error'=>'application/json required']]; }
    try { $data = stats_validate($raw); $ip = stats_source_ip($server); }
    catch (InvalidArgumentException | JsonException $e) { return [400, $headers, ['error'=>'invalid report']]; }
    $now = new DateTimeImmutable('now', new DateTimeZone('UTC'));
    try { $added = stats_record($db, $data, stats_ip_key($ip, $config['secret'], $now), $now); }
    catch (StatsLimited $e) { return [429, $headers + ['Retry-After'=>'3600'], ['error'=>'rate limited']]; }
    return [$added ? 201 : 200, $headers, ['recorded'=>$added]];
}

if (!defined('MPN_STATS_TEST')) {
    ini_set('display_errors', '0'); ini_set('log_errors', '0');
    try {
        $config = json_decode((string)file_get_contents(__DIR__.'/config.json'), true, 8, JSON_THROW_ON_ERROR);
        if (!is_array($config) || strlen($config['secret'] ?? '') < 32) { throw new RuntimeException('Invalid configuration'); }
        $db = stats_db($config);
        if (PHP_SAPI === 'cli') {
            if (($argv[1] ?? '') !== '--cleanup') { exit(2); }
            $q = $db->prepare('DELETE FROM installation_limits WHERE expires_at < ?');
            $q->execute([gmdate('Y-m-d H:i:s')]); exit(0);
        }
        [$status, $headers, $body] = stats_handle($db, $config, $_SERVER, (string)file_get_contents('php://input', false, null, 0, 513));
    } catch (Throwable $e) {
        if (PHP_SAPI === 'cli') { fwrite(STDERR, "Statistics maintenance failed.\n"); exit(1); }
        $status = 503; $headers = ['Content-Type'=>'application/json; charset=utf-8', 'Cache-Control'=>'no-store']; $body = ['error'=>'temporarily unavailable'];
    }
    http_response_code($status);
    foreach ($headers as $name=>$value) { header($name.': '.$value); }
    if ($body !== null) { echo json_encode($body, JSON_THROW_ON_ERROR); }
}
