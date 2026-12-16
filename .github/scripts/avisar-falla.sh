#!/usr/bin/env bash
# Abre (o comenta) un aviso en "Issues" cuando falla una actualización o publicación.
# GitHub además envía un correo al dueño del repositorio por cada ejecución fallida.
set -u
TITULO="$1"; DETALLE="$2"
REPO="$GITHUB_REPOSITORY"
CUERPO="$DETALLE

Detalle de la ejecución: $RUN_URL
Fecha (UTC): $(date -u '+%Y-%m-%d %H:%M')"
num=$(gh api "repos/$REPO/issues?state=open&labels=falla-automatica&per_page=50" --jq ".[] | select(.title==\"$TITULO\") | .number" 2>/dev/null | head -1)
if [ -n "$num" ]; then
  gh api "repos/$REPO/issues/$num/comments" -f body="$CUERPO" > /dev/null || true
else
  gh api "repos/$REPO/issues" -f title="$TITULO" -f body="$CUERPO" -f "labels[]=falla-automatica" > /dev/null || true
fi
