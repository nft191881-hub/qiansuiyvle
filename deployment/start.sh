#!/bin/bash
# Only a disposable demonstration DB. Never reinitialize a mounted production database.
set -euo pipefail
umask 077
dbdir=$(mktemp -d)
trap 'kill "${dbpid:-}" 2>/dev/null || true' EXIT
mariadb-install-db --no-defaults --datadir="$dbdir" --auth-root-authentication-method=normal --skip-test-db >/dev/null
mariadbd --no-defaults --datadir="$dbdir" --socket= --pid-file="$dbdir/db.pid" --bind-address=127.0.0.1 --port="$DB_PORT" --innodb-buffer-pool-size=32M --performance-schema=OFF --max-connections=12 --skip-name-resolve --local-infile=0 &
dbpid=$!
db() { mariadb --no-defaults --default-character-set=utf8mb4 --skip-ssl -h127.0.0.1 -P"$DB_PORT" -uroot "$@"; }
for i in {1..80}; do db -e 'SELECT 1' >/dev/null 2>&1 && break; sleep .25; done
db < server/database/schema.sql
for f in server/database/migrate_v{2..18}.sql; do db casino_platform < "$f"; done
db casino_platform < server/database/migrate_tickets.sql
DB_USER=root php deployment/catalog.php
export DB_USER=ht_read DB_PASS=$(php -r 'echo bin2hex(random_bytes(32));')
adminpw=$(php -r 'echo bin2hex(random_bytes(32));')
db <<SQL
CREATE USER 'ht_read'@'127.0.0.1' IDENTIFIED BY '$DB_PASS';
GRANT SELECT ON casino_platform.* TO 'ht_read'@'127.0.0.1';
ALTER USER 'root'@'127.0.0.1' IDENTIFIED BY '$adminpw';
ALTER USER 'root'@'localhost' IDENTIFIED BY '$adminpw';
SQL
unset adminpw
php -d display_errors=0 -d expose_php=0 -d allow_url_fopen=0 -d disable_functions=curl_exec,curl_multi_exec,fsockopen,pfsockopen,stream_socket_client,exec,shell_exec,system,passthru,proc_open,popen,mail -d memory_limit=96M -S "0.0.0.0:${PORT:-10000}" -t server/public "$PWD/deployment/guest.php" &
webpid=$!
trap 'kill "$webpid" "$dbpid" 2>/dev/null || true' TERM INT EXIT
wait -n "$dbpid" "$webpid"
