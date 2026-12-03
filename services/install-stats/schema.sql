CREATE TABLE IF NOT EXISTS installations (
 installation_id CHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 identity_kind ENUM('hardware','machine','random') NOT NULL,
 version VARCHAR(32) CHARACTER SET ascii NOT NULL,
 provider VARCHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL DEFAULT 'unknown',
 created_at DATETIME NOT NULL,
 INDEX (provider)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS installation_totals (
 id TINYINT UNSIGNED PRIMARY KEY,
 total BIGINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB;
INSERT INTO installation_totals (id,total)
SELECT 1,COUNT(*) FROM installations
ON DUPLICATE KEY UPDATE id=id;

-- Short-lived HMAC(IP) abuse buckets, not a list of raw IP addresses.
CREATE TABLE IF NOT EXISTS installation_limits (
 bucket VARCHAR(96) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 hits INT UNSIGNED NOT NULL DEFAULT 0,
 expires_at DATETIME NOT NULL,
 INDEX (expires_at)
) ENGINE=InnoDB;
