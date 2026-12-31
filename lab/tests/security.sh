#!/usr/bin/env bash
# Greift die App an: Alice fragt die Rechnung von Bob ab.
set -euo pipefail

status=$(curl --silent --output /dev/null --write-out '%{http_code}' \
  -H 'Authorization: Bearer alice-demo-token' http://localhost:8080/api/invoices/1002)

if [ "$status" != "404" ]; then
  echo "LÜCKE OFFEN: Alice erhält Status $status für Bobs Rechnung (erwartet: 404)"
  exit 1
fi
echo "Lücke geschlossen: Status 404"
