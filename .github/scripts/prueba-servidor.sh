#!/usr/bin/env bash
# Prueba de seguridad del servidor local (server/server.js): archivos privados ocultos,
# recorrido de carpetas bloqueado, API con validación y límite de tamaño.
set -u
PORT=8765 node server/server.js > /tmp/servidor.log 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null' EXIT
for i in $(seq 1 20); do curl -s -o /dev/null "http://127.0.0.1:8765/" && break; sleep 0.5; done
B=http://127.0.0.1:8765
fallas=0
esperar() { # esperar <código> <ruta> [opciones de curl...]
  local want=$1 ruta=$2; shift 2
  local got; got=$(curl -s -o /dev/null -w '%{http_code}' --path-as-is "$@" "$B$ruta")
  if [ "$got" != "$want" ]; then echo "::error title=Servidor::$ruta respondió $got (se esperaba $want)"; fallas=$((fallas+1)); else echo "ok  $want  $ruta"; fi
}
esperar 200 /
esperar 200 /js/app.js
esperar 200 /api/live
esperar 404 /.git/config
esperar 404 /server/server.js
esperar 404 /scripts/update-data.js
esperar 404 /package.json
esperar 404 /.github/workflows/publicar.yml
esperar 404 "/js/../server/server.js"
esperar 404 "/%2e%2e/server/server.js"
esperar 404 "/js/%2e%2e/%2e%2e/etc/passwd"
esperar 400 "/%E0%A4%A"
esperar 400 "/api/products?category=no-existe"
esperar 400 /api/subscriptions -X POST -H 'Content-Type: application/json' -d '{"email":"no-es-correo"}'
esperar 400 /api/subscriptions -X POST -H 'Content-Type: application/json' -d '{"email":"a@b.co"}'
esperar 415 /api/subscriptions -X POST -d 'x=1'
esperar 413 /api/subscriptions -X POST -H 'Content-Type: application/json' --data-binary "$(head -c 20000 /dev/zero | tr '\0' a)"
esperar 405 /index.html -X PUT
curl -sI "$B/" | grep -qi '^content-security-policy:' || { echo "::error title=Servidor::Falta la cabecera Content-Security-Policy"; fallas=$((fallas+1)); }
rm -f server/subscriptions.json
[ $fallas -eq 0 ] && echo "Servidor: todas las pruebas pasaron" || { echo "Servidor: $fallas prueba(s) fallaron"; exit 1; }
