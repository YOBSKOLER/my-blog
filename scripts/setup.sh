#!/usr/bin/env sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT_DIR"

test -f .env || cp .env.example .env

cd backend
test -f .env || cp .env.example .env
composer install
php artisan key:generate

cd ../frontend
npm install
