#!/usr/bin/env bash
# Prüft, ob Frontend und Backend zusammen erreichbar sind.
set -euo pipefail

curl --fail --silent http://localhost:8080/ > /dev/null
curl --fail --silent http://localhost:8080/api/health
curl --fail --silent -H 'Authorization: Bearer alice-demo-token' http://localhost:8080/api/invoices/1001
