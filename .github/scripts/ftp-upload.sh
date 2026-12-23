#!/usr/bin/env bash
# Upload a build directory over FTP: hashed assets first, index.html last, so a
# visitor never gets a page that points to files which are not there yet.
set -euo pipefail

BUILD="${1:?usage: ftp-upload.sh <build dir>}"
: "${FTP_DIR:=/www/}"
FTP_DIR="${FTP_DIR%/}"

for v in FTP_SERVER FTP_USERNAME LFTP_PASSWORD; do
  if [[ -z "${!v:-}" ]]; then
    echo "::error::Missing secret for $v. Add FTP_SERVER, FTP_USERNAME and FTP_PASSWORD in Settings > Secrets and variables > Actions."
    exit 1
  fi
done
export LFTP_PASSWORD

BASE="set cmd:fail-exit yes; set net:timeout 25; set net:max-retries 2; set net:reconnect-interval-base 5; set mirror:parallel-transfer-count 3;"
TLS="set ftp:ssl-force yes; set ftp:ssl-protect-data yes;"
PLAIN="set ftp:ssl-allow no;"

session() {
  lftp --env-password -u "$FTP_USERNAME" -e "$BASE $1 $2; bye" "$FTP_SERVER"
}

MODE="$TLS"
if ! OUT=$(session "$TLS" "cls -1 ${FTP_DIR:-/}/" 2>&1); then
  MODE="$PLAIN"
  if ! OUT=$(session "$PLAIN" "cls -1 ${FTP_DIR:-/}/" 2>&1); then
    echo "$OUT"
    if grep -q "530" <<<"$OUT"; then
      echo "::error::Forpsi refused the login (530). Either the password in FTP_PASSWORD is wrong, or the FTP country restriction blocks GitHub (USA): Forpsi admin > Webhosting > domain > FTP."
    else
      echo "::error::Could not open $FTP_DIR on the FTP server."
    fi
    exit 1
  fi
  echo "::warning::The server did not accept verified TLS, so this upload uses plain FTP."
fi

echo "Uploading assets"
session "$MODE" "mirror -R --no-perms --verbose --exclude '^index\.html$' $BUILD/ $FTP_DIR/"
echo "Uploading index.html"
session "$MODE" "put -O $FTP_DIR/ $BUILD/index.html"

if curl -fsS --max-time 20 "https://www.antoninfigueroa.cz/?v=$RANDOM" | cmp -s - "$BUILD/index.html"; then
  echo "Live site serves the new build."
else
  echo "::warning::Upload finished, but the live site does not serve this index.html yet."
fi
