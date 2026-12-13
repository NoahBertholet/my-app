#!/bin/sh
# Déploiement sur la VM : récupère la dernière version et relance les conteneurs
set -e
cd "$(dirname "$0")"
git pull
docker compose up --build -d
