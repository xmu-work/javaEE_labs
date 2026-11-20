CREATE TABLE IF NOT EXISTS app_log (
    id CHAR(26) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    trace_id VARCHAR(64) NULL,
    level VARCHAR(10) NOT NULL,
    source VARCHAR(128) NOT NULL,
    message VARCHAR(4096) NOT NULL,
    client_ip VARCHAR(45) NULL,
    created_at DATETIME(6) NOT NULL,
    PRIMARY KEY (id),
    KEY idx_app_log_created_at (created_at),
    KEY idx_app_log_level_created_at (level, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
