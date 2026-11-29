#!/usr/bin/env bash
# Run on the server, from the cloned repo: ./deploy.sh
# Pulls the latest main, rebuilds the image and restarts the container on 127.0.0.1:3000.
set -euo pipefail

cd "$(dirname "$0")"

echo "→ Pulling latest code"
git pull --ff-only

echo "→ Building and starting container"
docker compose up -d --build

echo "→ Removing old images"
docker image prune -f >/dev/null

echo "Deployed $(git rev-parse --short HEAD)"
docker compose ps
