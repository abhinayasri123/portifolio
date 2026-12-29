# Builds the frontend (if dist is missing) and launches the full-stack FastAPI server
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

if (-not (Test-Path "$Root\frontend\dist\index.html")) {
    Write-Host "Building React frontend..." -ForegroundColor Cyan
    Push-Location "$Root\frontend"
    npm run build
    Pop-Location
}

Write-Host "Starting FastAPI backend + frontend on http://127.0.0.1:8000 ..." -ForegroundColor Green
Push-Location "$Root\backend"
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
Pop-Location
