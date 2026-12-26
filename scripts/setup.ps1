$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot
Set-Location ..

if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
}

Set-Location backend
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
}
composer install
php artisan key:generate

Set-Location ../frontend
npm install
