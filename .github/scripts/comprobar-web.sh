#!/usr/bin/env bash
# Comprueba la web publicada: página, scripts y datos responden, y los datos publicados
# son los mismos que están en el repositorio (no una versión vieja en caché).
set -u
URL="${1%/}"
[ -n "$URL" ] || { echo "::error::Falta la dirección de la web"; exit 1; }
esperado=$(node -p "require('./data/live-data.json').generatedAt")
for intento in 1 2 3 4 5 6; do
  ok=1
  for ruta in / /js/app.js /js/data/live-data.js /css/styles.css; do
    code=$(curl -s -o /dev/null -w '%{http_code}' "$URL$ruta")
    [ "$code" = 200 ] || { echo "Intento $intento: $ruta respondió $code"; ok=0; }
  done
  publicado=$(curl -s "$URL/data/live-data.json?t=$(date +%s)" | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{console.log(JSON.parse(s).generatedAt)}catch{console.log('')}})")
  [ "$publicado" = "$esperado" ] || { echo "Intento $intento: datos publicados '$publicado', esperados '$esperado'"; ok=0; }
  [ $ok = 1 ] && { echo "La web responde y muestra los datos del $esperado"; exit 0; }
  sleep 20
done
echo "::error title=Web::La web publicada no responde como se esperaba en $URL"
exit 1
